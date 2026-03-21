@echo off
cd /d "C:\Users\Chris\Documents\The Apps will Millionaire me\signature-ops"
echo Adding files...
git add src\SignatureOps.jsx
echo Committing...
git commit -m "Splash requires acknowledgment, persistent watermark always visible"
echo Pushing to GitHub...
git push origin master
echo.
echo ========================================
echo DONE! Vercel will auto-deploy shortly.
echo ========================================
pause
