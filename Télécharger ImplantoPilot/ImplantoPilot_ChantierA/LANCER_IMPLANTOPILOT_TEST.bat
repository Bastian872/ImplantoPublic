@echo off
setlocal
cd /d "%~dp0"
if not exist "package.json" (echo ERREUR : projet introuvable.& pause & exit /b 1)
where npm >nul 2>&1
if errorlevel 1 (echo ERREUR : npm absent.& pause & exit /b 1)
if not exist "node_modules\electron\package.json" (
 echo Dependances absentes. Installation requise, sans toucher a une installation existante.
 echo Dans ce dossier : npm ci
 pause
 exit /b 1
)
call npm start
if errorlevel 1 (echo Le lancement a echoue.& pause & exit /b 1)
