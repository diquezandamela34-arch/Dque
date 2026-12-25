@echo off
chcp 65001 >nul
setlocal
set "BASE=%~dp0"
set "PROJ=%BASE%QuimiMoz"
if not exist "%PROJ%\android\gradlew.bat" (
  echo A extrair o codigo do QuimiMoz...
  tar -xf "%BASE%QuimiMoz_v0.1_codigo.zip" -C "%BASE%"
)
set "SDK=%LOCALAPPDATA%\Android\Sdk"
if not exist "%SDK%\platforms" (
  echo Falta o Android SDK. Abra o Android Studio uma vez e conclua a configuracao inicial.
  goto fim
)
set "JAVA_HOME=%ProgramFiles%\Android\Android Studio\jbr"
if not exist "%JAVA_HOME%\bin\java.exe" (
  echo Nao encontrei o Java do Android Studio.
  goto fim
)
echo sdk.dir=%SDK:\=\\%> "%PROJ%\android\local.properties"
cd /d "%PROJ%\android"
echo A compilar o APK. Da primeira vez demora alguns minutos, porque descarrega o Gradle.
call gradlew.bat assembleDebug --no-daemon > "%BASE%gerar_apk.log" 2>&1
if errorlevel 1 (
  echo A compilacao falhou. Avise o Claude para ler o ficheiro gerar_apk.log.
  goto fim
)
copy /y "app\build\outputs\apk\debug\app-debug.apk" "%BASE%QuimiMoz.apk" >nul
echo.
echo APK pronto: %BASE%QuimiMoz.apk
:fim
echo.
pause
