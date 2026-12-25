@echo off
chcp 65001 >nul
echo.
echo QuimiMoz: a ler a configuracao do NAS (192.168.1.92). Nada e alterado.
echo Escreva a senha do SSH quando for pedida (nao aparece no ecra) e carregue em Enter.
echo.
ssh -o StrictHostKeyChecking=accept-new sshd@192.168.1.92 "echo ===SISTEMA; uname -a; id; echo ===WWW; ls -la /var/www 2>&1 | head -40; echo ===NASPROG; ls -la /mnt/HD/HD_a2/Nas_Prog 2>&1; echo ===PMA; ls -la /mnt/HD/HD_a2/Nas_Prog/phpMyAdmin 2>&1 | head -30; echo ===APACHE; ps w 2>/dev/null | grep -i -E 'httpd|apache|php|lighttpd|nginx' | grep -v grep | head; echo ===CONF; for d in /etc/apache2 /usr/local/apache2/conf /usr/local/modules/apache2 /etc/httpd /usr/local/config; do [ -d $d ] && grep -ril -i phpmyadmin $d 2>/dev/null | head; done; echo ===PHP; which php php-cgi 2>&1; php -v 2>&1 | head -1; echo ===DF; df -h 2>&1 | head -15" > "%~dp0explorar.txt"
echo.
echo Concluido. Pode fechar esta janela e avisar o Claude.
pause
