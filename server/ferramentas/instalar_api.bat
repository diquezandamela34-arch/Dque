@echo off
chcp 65001 >nul
echo.
echo QuimiMoz: instalar a API no NAS (192.168.1.92)
echo 1) Escreva a senha da base de dados e depois a chave do resumo.
echo 2) A seguir, escreva a senha do SSH.
echo Nada do que escreve aparece no ecra; isso e normal.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0preparar_config.ps1"
if errorlevel 1 goto fim
echo.
echo Agora a senha do SSH (a mesma de ha pouco):
tar -cf - -C "%TEMP%\quimimoz-api" . | ssh -o StrictHostKeyChecking=accept-new sshd@192.168.1.92 "D=/mnt/HD/HD_a2/Nas_Prog/phpMyAdmin/phpMyAdmin/quimimoz-api; mkdir -p $D && tar -xf - -C $D && chmod 755 $D && chmod 644 $D/*.php && ls -la $D && for f in $D/*.php; do php -l $f; done; echo ===TESTE; wget -q -O - http://127.0.0.1/phpMyAdmin/quimimoz-api/health.php 2>&1; echo" > "%~dp0instalar.txt"
rmdir /s /q "%TEMP%\quimimoz-api" 2>nul
:fim
echo.
echo Concluido. Pode fechar esta janela e avisar o Claude.
pause
