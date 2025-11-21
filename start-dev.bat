@echo off
echo Starting Society Financial Management System...
echo.
echo Starting JSON Server on port 3000...
start "JSON Server" cmd /k "npm run json-server"
timeout /t 3 /nobreak > nul
echo.
echo Starting Angular Development Server...
start "Angular Dev Server" cmd /k "ng serve"
echo.
echo Both servers are starting...
echo JSON Server: http://localhost:3000
echo Angular App: http://localhost:4200
echo.
pause