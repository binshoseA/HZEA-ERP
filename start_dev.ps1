Write-Host "Menjalankan ERPsystems Backend (port 8000) & Frontend (port 5173)..." -ForegroundColor Cyan

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$backendDir = Join-Path $root "erp_backend"
$frontendDir = Join-Path $root "erp_frontend"

Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$backendDir'; .\env\Scripts\python.exe -m uvicorn main:app --reload --port 8000"
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$frontendDir'; npm run dev"
