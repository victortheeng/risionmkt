@echo off
cd /d "%~dp0"
where py >nul 2>nul
if not errorlevel 1 goto usepy
where python >nul 2>nul
if not errorlevel 1 goto usepython
echo Python nao encontrado. Instale em https://www.python.org/downloads/ e marque Add Python to PATH.
pause
exit /b 1
:usepy
start "Rision Studio - servidor" cmd /k py -3 -m http.server 8000 --bind 127.0.0.1
goto open
:usepython
start "Rision Studio - servidor" cmd /k python -m http.server 8000 --bind 127.0.0.1
:open
timeout /t 2 /nobreak >nul
start "" http://127.0.0.1:8000/
