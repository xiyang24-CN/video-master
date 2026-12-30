@echo off
setlocal
python -X utf8 "%~dp0scripts\vm.py" studio
if errorlevel 1 pause
