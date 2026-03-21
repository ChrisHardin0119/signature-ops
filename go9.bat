@echo off
cd /d "C:\Users\chris\Documents\The Apps will Millionaire me\signature-ops"
del /f /q ".git\*.lock" 2>nul
del /f /q ".git\refs\heads\*.lock" 2>nul
git add -A
git -c user.name="Chris Hardin" -c user.email="chrishardin.als@gmail.com" commit -m "Add bottom padding to detail panel for last service dropdowns"
git push origin master
echo EXIT_CODE=%ERRORLEVEL% > push_result9.txt
