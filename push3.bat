@echo off
cd /d "C:\Users\Chris\Documents\The Apps will Millionaire me\signature-ops"
echo === Current status ===
git status
echo.
echo === Adding files ===
git add src\SignatureOps.jsx
echo.
echo === Committing ===
git commit -m "Splash requires acknowledgment, persistent watermark always visible"
echo.
echo === Pushing ===
git push origin master
echo.
echo ========================================
echo DONE! Check Vercel for new deployment.
echo ========================================
pause
