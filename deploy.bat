@echo off
cd /d "%~dp0"
git add -A
git commit -m "atualizacao do site"
REM Traz antes o que foi editado pelo painel, para o envio nao ser recusado.
git pull --rebase
if errorlevel 1 (
  echo ERRO ao juntar com as edicoes do painel. Nada foi enviado.
  pause
  exit /b 1
)
git push
echo.
echo Enviado! A Vercel publica em ~1 minuto.
pause
