import pandas as pd
from sklearn.cluster import KMeans
from database import SessionLocal, Crime

def get_hotspots(n_clusters=15):
    db = SessionLocal()
    crimes = db.query(Crime).all()
    db.close()
    
    if not crimes:
        return []

    df = pd.DataFrame([{
        "lat": c.latitude,
        "lon": c.longitude
    } for c in crimes])

    # K-Means clustering for hotspots
    kmeans = KMeans(n_clusters=n_clusters, random_state=42, n_init=10)
    df["cluster"] = kmeans.fit_predict(df[["lat", "lon"]])
    
    hotspots = []
    for i in range(n_clusters):
        cluster_data = df[df["cluster"] == i]
        hotspots.append({
            "id": i,
            "latitude": kmeans.cluster_centers_[i][0],
            "longitude": kmeans.cluster_centers_[i][1],
            "weight": len(cluster_data)
        })
        
    return hotspots
