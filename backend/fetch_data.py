import pandas as pd
import requests
from database import SessionLocal, Crime
from datetime import datetime
import json

def fetch_and_store_data():
    # NYPD Complaint Data Current (Year To Date)
    # Limitation à 5000 enregistrements pour une performance optimale lors de la démo
    url = "https://data.cityofnewyork.us/resource/5uac-w243.json?$limit=5000&$where=latitude IS NOT NULL AND longitude IS NOT NULL"
    
    print("Fetching data from NYC Open Data...")
    response = requests.get(url)
    if response.status_code != 200:
        print("Failed to fetch data")
        return

    data = response.json()
    
    db = SessionLocal()
    
    print("Storing data in database...")
    count = 0
    for item in data:
        try:
            date_str = item.get("cmplnt_fr_dt", "")
            time_str = item.get("cmplnt_fr_tm", "")
            
            if not date_str or not time_str:
                continue
                
            date_obj = datetime.strptime(date_str.split("T")[0], "%Y-%m-%d").date()
            time_obj = datetime.strptime(time_str, "%H:%M:%S").time()

            crime = Crime(
                complaint_num=item.get("cmplnt_num", ""),
                date=date_obj,
                time=time_obj,
                description=item.get("ofns_desc", "UNKNOWN"),
                offense_level=item.get("law_cat_cd", "UNKNOWN"),
                borough=item.get("boro_nm", "UNKNOWN"),
                latitude=float(item.get("latitude")),
                longitude=float(item.get("longitude"))
            )
            
            existing = db.query(Crime).filter(Crime.complaint_num == crime.complaint_num).first()
            if not existing:
                db.add(crime)
                count += 1
                
        except Exception as e:
            print(f"Error parsing item: {e}")
            
    db.commit()
    db.close()
    print(f"Successfully stored {count} new crimes into database.")

if __name__ == "__main__":
    fetch_and_store_data()
