@echo off
title ERPsystems Launcher
echo Menyalakan Backend FastAPI (port 8000) dan Frontend Vite (port 5173)...
start "ERPsystems Backend" cmd /k "cd /d "%~dp0erp_backend" && env\Scripts\python.exe -m uvicorn main:app --reload --port 8000"
start "ERPsystems Frontend" cmd /k "cd /d "%~dp0erp_frontend" && npm run dev"
echo Selesai! Buka http://localhost:5173 di browser Anda.
pause
