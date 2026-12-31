@echo off
cd /d "%~dp0"
echo Qingjiang Archive - Episodes 1-7
echo Keep this window open while playing. Press Ctrl+C to stop.
node lan.cjs %1
if errorlevel 1 pause
