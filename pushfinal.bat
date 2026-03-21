@echo off
cd /d "C:\Users\Chris\Documents\The Apps will Millionaire me\signature-ops"
git add src\SignatureOps.jsx
git -c user.name="Chris Hardin" -c user.email="chrishardin.als@gmail.com" commit -m "Splash requires acknowledgment, persistent watermark always visible"
git push origin master
echo DONE
timeout /t 15
