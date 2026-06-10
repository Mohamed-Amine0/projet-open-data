from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from typing import List
from database import SessionLocal, Crime
from ml_models import get_hotspots
from fastapi.middleware.cors import CORSMiddleware
from collections import Counter

app = FastAPI(title="NYPD Crime Analytics API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.get("/api/crimes")
def get_crimes(db: Session = Depends(get_db), limit: int = 1500):
    crimes = db.query(Crime).limit(limit).all()
    return crimes

@app.get("/api/stats")
def get_stats(db: Session = Depends(get_db)):
    borough_counts = db.query(Crime.borough, func.count(Crime.id)).group_by(Crime.borough).all()
    level_counts = db.query(Crime.offense_level, func.count(Crime.id)).group_by(Crime.offense_level).all()
    desc_counts = db.query(Crime.description, func.count(Crime.id)).group_by(Crime.description).order_by(func.count(Crime.id).desc()).limit(5).all()

    return {
        "by_borough": [{"name": b, "count": c} for b, c in borough_counts if b != "UNKNOWN" and b],
        "by_level": [{"name": l, "count": c} for l, c in level_counts if l],
        "top_types": [{"name": d, "count": c} for d, c in desc_counts if d]
    }

@app.get("/api/hotspots")
def fetch_hotspots(clusters: int = 15):
    return get_hotspots(n_clusters=clusters)
