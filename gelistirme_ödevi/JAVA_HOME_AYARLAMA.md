# 🔧 JAVA_HOME Ayarlama Rehberi

## ⚠️ Sorun
Backend çalıştırılırken `JAVA_HOME not found` hatası alınıyor.

## ✅ Çözüm: JAVA_HOME'u Ayarlama

### Yöntem 1: Geçici Olarak (Sadece Mevcut Terminal İçin)

PowerShell'de şu komutu çalıştırın:
```powershell
$env:JAVA_HOME = "C:\Program Files\Common Files\Oracle\Java"
```

Sonra backend'i çalıştırın:
```powershell
cd "C:\Users\Zeynep Turgut\Desktop\gelistirme_ödevi\gelistirme_ödevi\backend"
.\mvnw.cmd spring-boot:run
```

### Yöntem 2: Kalıcı Olarak (ÖNERİLEN)

1. **Windows Arama**'da "Environment Variables" yazın ve **"Edit the system environment variables"** seçin

2. Açılan pencerede **"Environment Variables..."** butonuna tıklayın

3. **"System variables"** bölümünde **"New..."** butonuna tıklayın

4. Şu bilgileri girin:
   - **Variable name:** `JAVA_HOME`
   - **Variable value:** `C:\Program Files\Common Files\Oracle\Java`
   
   (Eğer bu yol çalışmazsa, Java'nın gerçek kurulum dizinini bulmanız gerekebilir)

5. **"OK"** butonlarına tıklayarak kapatın

6. **Yeni bir PowerShell penceresi açın** (değişikliklerin etkili olması için)

7. Backend'i çalıştırın:
```powershell
cd "C:\Users\Zeynep Turgut\Desktop\gelistirme_ödevi\gelistirme_ödevi\backend"
.\mvnw.cmd spring-boot:run
```

### Yöntem 3: Java Kurulum Dizinini Bulma

Eğer yukarıdaki yol çalışmazsa, Java'nın gerçek kurulum dizinini bulun:

1. PowerShell'de şu komutu çalıştırın:
```powershell
(Get-Command java).Source
```

2. Çıkan yolu not edin (örnek: `C:\Program Files\Common Files\Oracle\Java\javapath\java.exe`)

3. Bu yoldan `\bin\java.exe` kısmını çıkarın ve kalan kısmı JAVA_HOME olarak ayarlayın

4. Örneğin: `C:\Program Files\Common Files\Oracle\Java\javapath` → JAVA_HOME: `C:\Program Files\Common Files\Oracle\Java\javapath`

### ⚠️ Not: Java Versiyonu

Projeniz Java 17 gerektiriyor, ancak sisteminizde Java 19 yüklü. Genelde Java 19, Java 17 ile uyumludur, ancak sorun yaşarsanız Java 17 indirmeniz gerekebilir.

## 🧪 Test

JAVA_HOME'u ayarladıktan sonra test edin:
```powershell
echo $env:JAVA_HOME
```

Çıktı Java kurulum dizinini göstermelidir.

