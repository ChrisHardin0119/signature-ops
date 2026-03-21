@echo off
cd /d "C:\Users\Chris\Documents\The Apps will Millionaire me\signature-ops"
del /f /q ".git\*.lock" 2>/dev/null
del /f /q ".git\refs\heads\*.lock" 2>/dev/null
git add src\SignatureOps.jsx
git -c user.name="Chris Hardin" -c user.email="chrishardin.als@gmail.com" commit -m "Collapsible dispatch sidebar for mobile, tow fields stacked vertically"
git push origin master
echo %ERRORLEVEL% > push_result4.txt
echo PUSH4 DONE
timeout /t 30
