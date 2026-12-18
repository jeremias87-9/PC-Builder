@echo off
cd /d "%~dp0"
where py >nul 2>nul
if errorlevel 1 (
  python precios.py
) else (
  py -3 precios.py
)
if errorlevel 1 pause
