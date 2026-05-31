@echo off
chcp 65001 >nul
title Task Manager - Proje Başlatıcı
color 0A

echo ========================================
echo   Task Manager - Proje Başlatılıyor
echo ========================================
echo.

REM Çalışma dizinini script'in bulunduğu yere ayarla
cd /d "%~dp0"

REM JAVA_HOME ayarla
set JAVA_HOME=C:\Program Files\Eclipse Adoptium\jdk-17.0.17.10-hotspot
set PATH=%JAVA_HOME%\bin;%PATH%

REM Backend başlat
echo [1/2] Backend başlatılıyor...
cd backend
start "Backend - Task Manager API" cmd /k "title Backend - Task Manager && mvnw.cmd spring-boot:run"
cd ..

REM Frontend başlat
echo [2/2] Frontend başlatılıyor...
cd frontend

REM Bağımlılıkları kontrol et
if not exist "node_modules" (
    echo       Bağımlılıklar yükleniyor (ilk defa, 2-3 dakika)...
    call npm install
)

start "Frontend - Task Manager" cmd /k "title Frontend - Task Manager && npm run dev"
cd ..

echo.
echo ========================================
echo   Proje Başlatıldı!
echo ========================================
echo.
echo   Backend:  http://localhost:8080
echo   Frontend: http://localhost:3000
echo.
echo   Tarayıcı 20 saniye sonra otomatik açılacak...
echo   (Backend'in başlaması için biraz zaman gerekiyor)
echo.

REM 20 saniye bekle (backend ve frontend başlasın)
timeout /t 20 /nobreak >nul

REM Tarayıcıyı aç
start http://localhost:3000

echo.
echo   ✅ Tarayıcı açıldı!
echo   ✅ Backend ve Frontend çalışıyor
echo.
echo   Eğer hata görürseniz:
echo   - Backend penceresini kontrol edin
echo   - Frontend penceresini kontrol edin
echo   - 30 saniye daha bekleyip tarayıcıyı yenileyin
echo.
pause