@echo off
TITLE Learning Designer — Dev Mode

echo.
echo  Learning Designer — Development Mode (hot reload)
echo.

where node >nul 2>&1
IF %ERRORLEVEL% NEQ 0 (
    echo  ERROR: Node.js not found. Install from https://nodejs.org
    pause
    exit /b 1
)

IF NOT EXIST "node_modules\" (
    echo  Installing dependencies...
    npm install
)

echo  Starting dev server at http://localhost:3000
echo  Changes to source files will reload automatically.
echo.
start /b cmd /c "timeout /t 3 /nobreak >nul && start http://localhost:3000"
npm run dev
