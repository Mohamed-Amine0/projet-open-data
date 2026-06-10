@echo off
echo ==================================================
echo   Projet Open Data - Cartographie Criminalité NY
echo ==================================================

echo [1/2] Démarrage du Backend (FastAPI) sur le port 8000...
start cmd /k "cd backend && python -m uvicorn main:app --port 8000 --reload"

timeout /t 3 /nobreak > NUL

echo [2/2] Démarrage du Frontend (Next.js) sur le port 3000...
start cmd /k "cd frontend && npm run dev"

echo.
echo Les serveurs sont en cours de lancement dans de nouvelles fenêtres !
echo.
echo - Backend API : http://localhost:8000/docs
echo - Web App     : http://localhost:3000
echo.
pause
