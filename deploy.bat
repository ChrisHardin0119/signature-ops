@echo off
cd /d "C:\Users\Chris\Documents\The Apps will Millionaire me\signature-ops"
echo ====== DEPLOY STARTED ====== > deploy_log.txt
echo %date% %time% >> deploy_log.txt

echo --- GIT STATUS --- >> deploy_log.txt
git status >> deploy_log.txt 2>&1

echo --- ADDING FILES --- >> deploy_log.txt
git add src\SignatureOps.jsx src\main.jsx index.html public\manifest.json >> deploy_log.txt 2>&1

echo --- COMMITTING --- >> deploy_log.txt
git -c user.name="Chris Hardin" -c user.email="chrishardin.als@gmail.com" commit -m "Splash requires acknowledgment, persistent watermark always visible" >> deploy_log.txt 2>&1

echo --- PUSHING --- >> deploy_log.txt
git push origin master >> deploy_log.txt 2>&1

echo --- DONE --- >> deploy_log.txt
echo %date% %time% >> deploy_log.txt
echo ====== DEPLOY FINISHED ====== >> deploy_log.txt

echo DEPLOY COMPLETE
timeout /t 30
