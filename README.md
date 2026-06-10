# Projet Open Data - Analyse de la Criminalité à New York (NYPD)

Ce projet a été réalisé dans le cadre du module **Open Data** à l'IPSSI.

## Objectifs Pédagogiques
- **Collecte & Stockage** : Extraction, structuration et modélisation de données ouvertes de criminalité (NYPD) dans une base de données locale (SQLite).
- **Développement API** : Conception d'une API REST avec FastAPI en Python pour servir les données et les métriques clés.
- **Machine Learning (Clustering)** : Implémentation d'un algorithme non supervisé (K-Means) pour détecter des zones géographiques à haute densité criminelle (hotspots).
- **Visualisation Cartographique** : Création d'une application Next.js interactive intégrant Leaflet pour cartographier les délits et afficher des graphiques analytiques (Recharts).

---

## Démo de l'application
![Démo du Projet](DEMO.gif)

---

## Structure du Projet

```
├── backend/          # API FastAPI & Modèles de Machine Learning (K-Means)
├── frontend/         # Application interactive Next.js (Cartographie & Dashboard)
└── start.bat         # Script de démarrage automatisé (Windows)
```

## Lancement rapide

### 1. Démarrer le Backend
```bash
cd backend
pip install -r requirements.txt
python -m uvicorn main:app --port 8000 --reload
```
API Swagger : [http://localhost:8000/docs](http://localhost:8000/docs)

### 2. Démarrer le Frontend
```bash
cd frontend
npm install
npm run dev
```
Application web : [http://localhost:3000](http://localhost:3000)
