@echo off
setlocal
cd /d "%~dp0.."
"D:\program\node.exe" "node_modules\next\dist\bin\next" start --hostname 127.0.0.1 -p 3000 1> ".next-start.log" 2> ".next-start.err.log"
