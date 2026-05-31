# Task Manager - Otomatik Kurulum ve Çalıştırma Scripti
# Bu script eksikleri kontrol eder ve çözüm önerir

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Task Manager - Otomatik Kurulum      " -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

$errors = @()
$warnings = @()

# 1. Java Kontrolü
Write-Host "[1/4] Java kontrolü..." -ForegroundColor Yellow
try {
    $javaOutput = java -version 2>&1 | Select-Object -First 1
    if ($javaOutput -match "version") {
        if ($javaOutput -match "1[1-9]|2[0-9]") {
            if ($javaOutput -match "1[7-9]|2[0-9]") {
                Write-Host "  ✅ Java 17+ bulundu" -ForegroundColor Green
            } else {
                Write-Host "  ⚠️  Java 11 bulundu (Java 17 önerilir)" -ForegroundColor Yellow
                $warnings += "Java 17 kurulu değil (Java 11 çalışabilir ama 17 önerilir)"
            }
        }
    }
} catch {
    Write-Host "  ❌ Java bulunamadı!" -ForegroundColor Red
    $errors += "Java kurulu değil"
}
Write-Host ""

# 2. Node.js Kontrolü
Write-Host "[2/4] Node.js kontrolü..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "  ✅ Node.js bulundu: $nodeVersion" -ForegroundColor Green
    
    # npm install kontrolü
    if (Test-Path "frontend\node_modules") {
        Write-Host "  ✅ Frontend bağımlılıkları yüklü" -ForegroundColor Green
    } else {
        Write-Host "  ⚠️  Frontend bağımlılıkları yükleniyor..." -ForegroundColor Yellow
        Set-Location frontend
        npm install
        Set-Location ..
        Write-Host "  ✅ Frontend bağımlılıkları yüklendi" -ForegroundColor Green
    }
} catch {
    Write-Host "  ❌ Node.js bulunamadı!" -ForegroundColor Red
    $errors += "Node.js kurulu değil - Frontend çalışmaz"
    Write-Host "  📥 İndir: https://nodejs.org/" -ForegroundColor Cyan
}
Write-Host ""

# 3. Maven Kontrolü
Write-Host "[3/4] Maven kontrolü..." -ForegroundColor Yellow
try {
    $mavenVersion = mvn -version 2>&1 | Select-Object -First 1
    Write-Host "  ✅ Maven bulundu" -ForegroundColor Green
} catch {
    Write-Host "  ℹ️  Maven terminal'de yok (VS Code extension kullanılacak)" -ForegroundColor Yellow
}
Write-Host ""

# 4. MySQL Kontrolü
Write-Host "[4/4] MySQL kontrolü..." -ForegroundColor Yellow
try {
    $mysqlService = Get-Service -Name "*MySQL*" -ErrorAction SilentlyContinue
    if ($mysqlService) {
        if ($mysqlService.Status -eq "Running") {
            Write-Host "  ✅ MySQL servisi çalışıyor" -ForegroundColor Green
        } else {
            Write-Host "  ⚠️  MySQL servisi durdurulmuş" -ForegroundColor Yellow
            Write-Host "  🔄 MySQL servisi başlatılıyor..." -ForegroundColor Yellow
            Start-Service -Name $mysqlService.Name
            Write-Host "  ✅ MySQL servisi başlatıldı" -ForegroundColor Green
        }
    } else {
        Write-Host "  ⚠️  MySQL servisi bulunamadı (komut satırı aracı PATH'te yok)" -ForegroundColor Yellow
        Write-Host "  💡 MySQL kurulu olabilir ama PATH'te yok" -ForegroundColor Yellow
    }
} catch {
    Write-Host "  ⚠️  MySQL kontrol edilemedi" -ForegroundColor Yellow
}
Write-Host ""

# Sonuç
Write-Host "========================================" -ForegroundColor Cyan
if ($errors.Count -eq 0) {
    Write-Host "  ✅ Tüm kritik kontroller başarılı!" -ForegroundColor Green
    if ($warnings.Count -gt 0) {
        Write-Host "  ⚠️  Uyarılar:" -ForegroundColor Yellow
        foreach ($warning in $warnings) {
            Write-Host "     - $warning" -ForegroundColor Yellow
        }
    }
    Write-Host ""
    Write-Host "  🚀 Projeyi başlatmak için:" -ForegroundColor Cyan
    Write-Host "     1. VS Code'da F5 tuşuna basın" -ForegroundColor White
    Write-Host "     2. Veya: Ctrl+Shift+P -> 'Java: Reload Projects'" -ForegroundColor White
} else {
    Write-Host "  ❌ Eksikler var:" -ForegroundColor Red
    foreach ($error in $errors) {
        Write-Host "     - $error" -ForegroundColor Red
    }
    Write-Host ""
    Write-Host "  📋 Kurulum rehberi: KURULUM_KONTROL.md" -ForegroundColor Cyan
}
Write-Host "========================================" -ForegroundColor Cyan
