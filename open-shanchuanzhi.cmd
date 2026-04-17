@echo off
setlocal
cd /d "%~dp0"

set "APP_URL=http://127.0.0.1:3000/"

call :check_server
if %errorlevel% equ 0 goto :open_browser

echo [ShanchuanZhi] Starting local preview server...

if not exist ".next\BUILD_ID" (
  echo [ShanchuanZhi] Build output missing. Running build first...
  call npm run build
  if errorlevel 1 goto :build_failed
)

start "" /min "%ComSpec%" /c call "%~dp0scripts\start-next-server.cmd"

set /a wait_count=0
:wait_loop
timeout /t 1 /nobreak >nul
call :check_server
if %errorlevel% equ 0 goto :open_browser
set /a wait_count+=1
if %wait_count% lss 25 goto :wait_loop

echo [ShanchuanZhi] Server start timed out.
echo Check .next-start.log and .next-start.err.log for details.
pause
exit /b 1

:build_failed
echo [ShanchuanZhi] Build failed.
pause
exit /b 1

:open_browser
start "" "%APP_URL%"
exit /b 0

:check_server
powershell -NoProfile -ExecutionPolicy Bypass -Command "$ProgressPreference='SilentlyContinue'; try { $r = Invoke-WebRequest -UseBasicParsing '%APP_URL%' -TimeoutSec 3; if ($r.StatusCode -ge 200 -and $r.StatusCode -lt 500) { exit 0 } else { exit 1 } } catch { exit 1 }"
exit /b %errorlevel%
