@echo off
echo ========================================
echo   INSTALADOR SHODAN GUATEMALA SCANNER
echo ========================================
echo.

echo [1/3] Instalando dependencias de Node.js...
call npm install
if %errorlevel% neq 0 (
    echo ERROR: No se pudieron instalar las dependencias
    echo Asegurate de tener Node.js instalado
    pause
    exit /b 1
)

echo.
echo [2/3] Verificando instalacion de TypeScript...
call npx tsc --version
if %errorlevel% neq 0 (
    echo ERROR: TypeScript no esta disponible
    pause
    exit /b 1
)

echo.
echo [3/3] Configuracion completada!
echo.
echo ========================================
echo   CONFIGURACION REQUERIDA
echo ========================================
echo.
echo 1. Obtén tu API key de Shodan:
echo    https://account.shodan.io/
echo.
echo 2. Configura la variable de entorno:
echo    set SHODAN_API_KEY=tu_api_key_aqui
echo.
echo 3. Edita shodan.ts y actualiza tu información:
echo    - Número de carnet
echo    - Nombre completo
echo    - Curso y sección
echo.
echo 4. Ejecuta el script:
echo    npm start
echo.
echo ========================================
pause
