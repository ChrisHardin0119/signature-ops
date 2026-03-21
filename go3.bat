@echo off
cd /d "C:\Users\Chris\Documents\The Apps will Millionaire me\signature-ops"
del /f /q ".git\*.lock" 2>/dev/null
del /f /q ".git\refs\heads\*.lock" 2>/dev/null
git add src\SignatureOps.jsx index.html
git -c user.name="Chris Hardin" -c user.email="chrishardin.als@gmail.com" commit -m "Fix mobile responsive layout - compact header, prevent overflow, better spacing"
git push origin master
echo %ERRORLEVEL% > push_result3.txt
echo PUSH3 DONE
timeout /t 30
