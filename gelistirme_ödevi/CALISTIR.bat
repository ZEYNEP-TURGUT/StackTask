@echo off
echo ========================================
echo   Task Manager - Proje Başlatma
echo ========================================
echo.

REM Frontend bağımlılıklarını kontrol et
if not exist "frontend\node_modules" (
    echo [Frontend] Bağımlılıklar yükleniyor...
    cd frontend
    call npm install
    cd ..
    echo [Frontend] Bağımlılıklar yüklendi
    echo.
)

REM Backend için VS Code kullanılacak
echo [Bilgi] Backend VS Code'da çalıştırılacak
echo [Bilgi] Frontend başlatılıyor...
echo.

cd frontend
start cmd /k "npm run dev"
cd ..

echo.
echo ========================================
echo   Frontend başlatıldı!
echo   Tarayıcıda açılacak: http://localhost:3000
echo.
echo   Backend için VS Code'da F5 tuşuna basın
echo   Veya: Ctrl+Shift+P -> "Java: Reload Projects"
echo ========================================
pause
