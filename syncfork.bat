@echo off
setlocal

echo.
echo Switching to main and merging pre-main...
git checkout main
if %errorlevel% neq 0 (
    echo Failed to checkout main!
    exit /b %errorlevel%
)

git merge pre-main --no-ff -m "Merge pre-main into main"
if %errorlevel% neq 0 (
    echo Merge failed!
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
echo Switching back to pre-main...
git checkout pre-main

echo.
echo All done! pre-main merged into main and both repos synced.
endlocal
