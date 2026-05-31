# Task Manager Projesi - Kurulum Kontrol Scripti
# PowerShell script - Tüm gerekli yazılımları kontrol eder

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Task Manager - Kurulum Kontrol       " -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

$allGood = $true

# 1. Java Kontrolü
Write-Host "[1/5] Java kontrolü..." -ForegroundColor Yellow
try {
    $javaVersion = java -version 2>&1 | Select-Object -First 1
    if ($javaVersion -match "version") {
        Write-Host "  ✅ Java bulundu: $javaVersion" -ForegroundColor Green
        if ($javaVersion -match "1[1-9]|2[0-9]") {
            if ($javaVersion -match "1[7-9]|2[0-9]") {
                Write-Host "  ✅ Java 17+ uygun versiyon" -ForegroundColor Green
            } else {
                Write-Host "  ⚠️  Java 17 veya üzeri önerilir (şu an 11 var)" -ForegroundColor Yellow
                Write-Host "  📥 İndir: https://adoptium.net/temurin/releases/?version=17" -ForegroundColor Cyan
                $allGood = $false
            }
        }
    }
} catch {
    Write-Host "  ❌ Java bulunamadı!" -ForegroundColor Red
    Write-Host "  📥 İndir: https://adoptium.net/temurin/releases/?version=17" -ForegroundColor Cyan
    $allGood = $false
}
Write-Host ""

# 2. Node.js Kontrolü
Write-Host "[2/5] Node.js kontrolü..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "  ✅ Node.js bulundu: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "  ❌ Node.js bulunamadı!" -ForegroundColor Red
    Write-Host "  📥 İndir: https://nodejs.org/" -ForegroundColor Cyan
    $allGood = $false
}
Write-Host ""

# 3. npm Kontrolü
Write-Host "[3/5] npm kontrolü..." -ForegroundColor Yellow
try {
    $npmVersion = npm --version
    Write-Host "  ✅ npm bulundu: $npmVersion" -ForegroundColor Green
} catch {
    Write-Host "  ❌ npm bulunamadı! (Node.js ile gelir)" -ForegroundColor Red
    $allGood = $false
}
Write-Host ""

# 4. Maven Kontrolü
Write-Host "[4/5] Maven kontrolü..." -ForegroundColor Yellow
try {
    $mavenVersion = mvn -version 2>&1 | Select-Object -First 1
    Write-Host "  ✅ Maven bulundu: $mavenVersion" -ForegroundColor Green
} catch {
    Write-Host "  ❌ Maven bulunamadı!" -ForegroundColor Red
    Write-Host "  💡 İpucu: VS Code Java Extension Pack Maven'i otomatik yönetir" -ForegroundColor Yellow
    Write-Host "  📥 Manuel kurulum: https://maven.apache.org/download.cgi" -ForegroundColor Cyan
    Write-Host "  🔌 VS Code Extension: Java Extension Pack" -ForegroundColor Cyan
    $allGood = $false
}
Write-Host ""

# 5. MySQL Kontrolü
Write-Host "[5/5] MySQL kontrolü..." -ForegroundColor Yellow
try {
    $mysqlService = Get-Service -Name "*MySQL*" -ErrorAction SilentlyContinue
    if ($mysqlService) {
        if ($mysqlService.Status -eq "Running") {
            Write-Host "  ✅ MySQL servisi çalışıyor: $($mysqlService.Name)" -ForegroundColor Green
        } else {
            Write-Host "  ⚠️  MySQL servisi bulundu ama çalışmıyor" -ForegroundColor Yellow
            Write-Host "  💡 Başlatmak için: Start-Service -Name '$($mysqlService.Name)'" -ForegroundColor Cyan
            $allGood = $false
        }
    } else {
        Write-Host "  ⚠️  MySQL servisi bulunamadı (komut satırı aracı PATH'te yok)" -ForegroundColor Yellow
        Write-Host "  💡 MySQL kurulu olabilir ama PATH'e eklenmemiş" -ForegroundColor Yellow
        Write-Host "  📥 İndir: https://dev.mysql.com/downloads/mysql/" -ForegroundColor Cyan
    }
} catch {
    Write-Host "  ❌ MySQL kontrol edilemedi" -ForegroundColor Red
}
Write-Host ""

# Sonuç
Write-Host "========================================" -ForegroundColor Cyan
if ($allGood) {
    Write-Host "  ✅ Tüm kontroller başarılı!" -ForegroundColor Green
    Write-Host "  🚀 Projeyi başlatabilirsiniz" -ForegroundColor Green
} else {
    Write-Host "  ⚠️  Bazı yazılımlar eksik" -ForegroundColor Yellow
    Write-Host "  📋 KURULUM_KONTROL.md dosyasına bakın" -ForegroundColor Cyan
}
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Kurulum linklerini açma seçeneği
if (-not $allGood) {
    $response = Read-Host "Kurulum sayfalarını açmak ister misiniz? (Y/N)"
    if ($response -eq "Y" -or $response -eq "y") {
        Write-Host "Kurulum sayfaları açılıyor..." -ForegroundColor Yellow
        
        # Java 17
        if (-not (java -version 2>&1 | Select-String -Pattern "1[7-9]|2[0-9]")) {
            Start-Process "https://adoptium.net/temurin/releases/?version=17"
        }
        
        # Node.js
        try { node --version | Out-Null } catch {
            Start-Process "https://nodejs.org/"
        }
        
        # Maven
        try { mvn -version | Out-Null } catch {
            Start-Process "https://maven.apache.org/download.cgi"
        }
        
        # MySQL
        Start-Process "https://dev.mysql.com/downloads/mysql/"
    }
}

Write-Host ""
Write-Host "Kurulum tamamlandıktan sonra bu scripti tekrar çalıştırın." -ForegroundColor Cyan
