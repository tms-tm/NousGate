@echo off
rem Builds, then starts NousGate. Run from anywhere; it switches to the backend folder.
cd /d "%~dp0"
call build.bat || exit /b 1
java -cp out core.Main
