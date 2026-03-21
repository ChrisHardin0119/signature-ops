@echo off
cd /d "C:\Users\Chris\Documents\The Apps will Millionaire me\signature-ops"
echo Adding files...
git add src\SignatureOps.jsx src\main.jsx index.html public\manifest.json
echo Committing...
git commit -m "Rebrand to MissionBuilt Deployments, add splash screen and disclaimer footer"
echo Pushing to GitHub...
git push origin master
echo.
echo ========================================
echo DONE! Vercel will auto-deploy shortly.
echo ========================================
pause
