@echo off
chcp 65001 >nul
title Task Manager - Tek Tıkla Başlat
color 0A

echo ========================================
echo   🚀 Task Manager - Tek Tıkla Başlat
echo ========================================
echo.

REM Çalışma dizinini script'in bulunduğu yere ayarla
cd /d "%~dp0"

REM JAVA_HOME kontrolü
if defined JAVA_HOME (
    echo [✓] JAVA_HOME ayarlı: %JAVA_HOME%
) else (
    echo [⚠] JAVA_HOME ayarlı değil, sistem PATH'inden kullanılacak
)

REM Backend başlat
echo [1/2] Backend başlatılıyor (port 8080)...
cd backend
start "Backend - Task Manager API" cmd /k "title Backend - Task Manager && echo [Backend] Başlatılıyor... && mvnw.cmd spring-boot:run"
cd ..

REM Frontend başlat
echo [2/2] Frontend başlatılıyor (port 3000)...
cd frontend

REM Bağımlılıkları kontrol et
if not exist "node_modules" (
    echo       📦 Bağımlılıklar yükleniyor (ilk defa, 2-3 dakika)...
    call npm install
    echo       ✓ Bağımlılıklar yüklendi
)

start "Frontend - Task Manager" cmd /k "title Frontend - Task Manager && echo [Frontend] Başlatılıyor... && npm run dev"
cd ..

echo.
echo ========================================
echo   ✅ Proje Başlatıldı!
echo ========================================
echo.
echo   Backend:  http://localhost:8080
echo   Frontend: http://localhost:3000
echo.
echo   ⏳ Tarayıcı 15 saniye sonra otomatik açılacak...
echo   (Backend'in başlaması için biraz zaman gerekiyor)
echo.

REM 15 saniye bekle (backend ve frontend başlasın)
timeout /t 15 /nobreak >nul

REM Tarayıcıyı aç
start http://localhost:3000

echo.
echo   🌐 Tarayıcı açıldı!
echo   ✅ Backend ve Frontend çalışıyor
echo.
echo   💡 İpucu: Her iki pencereyi de açık tutun
echo   💡 Durdurmak için: Her iki pencerede Ctrl+C
echo.
echo   Devam etmek için bir tuşa basın...
pause >nul

