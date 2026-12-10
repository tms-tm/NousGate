@echo off
rem Builds NousGate, then starts it. Double-click this file, or run it from any folder.
cd /d "%~dp0"

echo Building...
if exist out rmdir /s /q out
dir /s /b src\*.java > sources.txt
javac -encoding UTF-8 -d out @sources.txt
if errorlevel 1 (
  echo Build failed. Read the errors above.
  pause
  exit /b 1
)
echo Build OK.
echo.

java -cp out core.Main

echo.
echo NousGate has stopped.
pause
