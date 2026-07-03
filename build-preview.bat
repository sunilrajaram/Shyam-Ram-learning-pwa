@echo off
cd /d %~dp0
echo Building production version...
call npm install
call npm run build
if errorlevel 1 pause & exit /b 1
echo Starting production preview...
call npm run preview
pause