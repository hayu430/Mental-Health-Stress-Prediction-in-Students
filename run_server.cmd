@echo off
setlocal

REM Always run from the folder where this script lives (repo root)
cd /d "%~dp0" || (echo Failed to cd to %~dp0 & pause & exit /b 1)

set HOST=127.0.0.1
set PORT=5056

REM Optional: allow `run_server.cmd 5056`
if not "%~1"=="" (
  set PORT=%~1
)

if exist "%~dp0venv\Scripts\python.exe" (
  echo Using: "%~dp0venv\Scripts\python.exe"
  "%~dp0venv\Scripts\python.exe" -m uvicorn ml.src.server:app --host %HOST% --port %PORT%
) else (
  echo venv python not found at %~dp0venv\Scripts\python.exe
  echo Create it with: python -m venv venv
  pause
  exit /b 1
)

endlocal
