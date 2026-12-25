@echo off
chcp 65001 >nul
echo.
echo QuimiMoz: instalar o Android Studio com o winget (gestor de aplicacoes do Windows).
echo O Windows pode pedir que aceite os termos de uso e depois autorizacao de administrador.
echo.
winget install --id Google.AndroidStudio -e --source winget
echo.
echo Terminado. Abra o Android Studio pelo menu Iniciar e conclua a configuracao inicial (opcao Standard).
pause
