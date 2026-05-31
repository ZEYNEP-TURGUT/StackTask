@echo off
chcp 65001 >nul
echo ========================================
echo   Maven Bağımlılıkları Manuel İndirme
echo ========================================
echo.

cd backend

echo Maven Wrapper ile bağımlılıklar indiriliyor...
echo Bu işlem 3-7 dakika sürebilir...
echo.

call mvnw.cmd dependency:resolve

if %errorlevel% equ 0 (
    echo.
    echo ========================================
    echo   ✅ Bağımlılıklar başarıyla indirildi!
    echo ========================================
) else (
    echo.
    echo ========================================
    echo   ❌ Hata oluştu!
    echo ========================================
)

echo.
pause
