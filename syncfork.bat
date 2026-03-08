@echo off
setlocal

:: Prompt for commit message
set /p COMMIT_MSG="Enter commit message: "

if "%COMMIT_MSG%"=="" (
    echo Commit message cannot be empty!
    exit /b 1
)

echo.
echo Staging all changes...
git add .

echo Committing...
git commit -m "%COMMIT_MSG%"
if %errorlevel% neq 0 (
    echo Commit failed! Nothing to commit or an error occurred.
    exit /b %errorlevel%
)

echo.
echo Pushing to 10xGrowth/10xwebsite (origin)...
git push origin main
if %errorlevel% neq 0 (
    echo Push to origin failed!
    exit /b %errorlevel%
)

echo.
echo Syncing fork ajaysanghani/10xwebsite...
git push fork main
if %errorlevel% neq 0 (
    echo Sync to fork failed!
    exit /b %errorlevel%
)

echo.
echo All done! Changes committed and both repos synced.
endlocal