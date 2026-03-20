@echo off
echo.
echo ========================================
echo   GitHub Upload Script
echo ========================================
echo.

:: Check if git is installed
where git >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Git is not installed or not in PATH.
    pause
    exit /b
)

:: Initialize git if not already
if not exist .git (
    echo Initializing Git repository...
    git init
)

echo Adding all files...
git add .

echo Committing changes...
git commit -m "Upload all project folders"

echo Setting up remote origin...
:: Remove existing origin if any
git remote remove origin >nul 2>nul
git remote add origin https://github.com/vrushitarnw2266/portfoliosss.git

echo.
echo Attempting to push to 'main' branch...
git push -u origin main

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo Push to 'main' failed. Attempting to push to 'master' branch...
    git push -u origin master
)

echo.
echo ========================================
echo   Done! Check your GitHub repository.
echo ========================================
pause
