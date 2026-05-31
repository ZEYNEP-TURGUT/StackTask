@echo off
chcp 65001 >nul
echo ========================================
echo   Maven Build - Proje Derleme
echo ========================================
echo.

cd backend

echo [1/2] Maven bağımlılıkları kontrol ediliyor...
call mvnw.cmd dependency:resolve

echo.
echo [2/2] Proje derleniyor (bu 2-5 dakika sürebilir)...
call mvnw.cmd clean compile

if %errorlevel% equ 0 (
    echo.
    echo ========================================
    echo   ✅ Build başarılı!
    echo   ✅ target klasörü oluşturuldu
    echo ========================================
    echo.
    echo Kontrol edin:
    dir target
) else (
    echo.
    echo ========================================
    echo   ❌ Build hatası!
    echo ========================================
    echo.
    echo Hata detaylarını yukarıda görebilirsiniz
)

echo.
pause
