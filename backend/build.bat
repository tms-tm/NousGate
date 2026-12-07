@echo off
rem Compiles every .java file under src into out. Run from the backend folder.
cd /d "%~dp0"
if exist out rmdir /s /q out
dir /s /b src\*.java > sources.txt
javac -encoding UTF-8 -d out @sources.txt
if errorlevel 1 (
  echo Build failed.
  exit /b 1
)
echo Build OK.
