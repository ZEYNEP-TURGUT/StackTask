# 📋 Task Manager Projesi - Kurulum ve Çalıştırma Rehberi

## 🎯 Proje Yapısı

- **Backend**: Spring Boot 3.2.0 (Java 17) - Port: 8080
- **Frontend**: React + TypeScript + Vite - Port: 3000
- **Veritabanı**: MySQL

---

## 🔧 Gereksinimler

1. **Java 17** (JDK 17)
2. **Maven** (Backend için)
3. **Node.js** (v16 veya üzeri) ve **npm**
4. **MySQL** (yüklü ve çalışıyor olmalı)

---

## 📦 1. MySQL Veritabanı Bağlantısı

### Adım 1: MySQL'i Başlatın
MySQL servisinizin çalıştığından emin olun.

### Adım 2: application.properties Dosyasını Düzenleyin
`backend/src/main/resources/application.properties` dosyasını açın ve kendi MySQL bilgilerinizi girin:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/task_manager_db?createDatabaseIfNotExist=true&useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
spring.datasource.username=root          # Kendi MySQL kullanıcı adınızı yazın
spring.datasource.password=YOUR_PASSWORD # Kendi MySQL şifrenizi yazın
```

**Önemli**: 
- Veritabanı adı `task_manager_db` otomatik oluşturulacak
- MySQL portunuz 3306 değilse URL'deki portu değiştirin
- Şifrenizde özel karakterler varsa (ör: `!`, `@`, `#`) URL encoding gerekebilir

---

## 🚀 2. Backend Kurulumu ve Çalıştırma

### Terminal 1: Backend Dizinine Gidin
```powershell
cd gelistirme_ödevi\backend
```

### Backend Bağımlılıklarını Yükleyin (İlk Kurulum)
```powershell
mvn clean install
```

veya Maven wrapper kullanarak:
```powershell
.\mvnw.cmd clean install
```

### Backend'i Çalıştırın
```powershell
mvn spring-boot:run
```

veya Maven wrapper ile:
```powershell
.\mvnw.cmd spring-boot:run
```

**Başarılı olduğunda**: Backend `http://localhost:8080` adresinde çalışacak.

---

## 🎨 3. Frontend Kurulumu ve Çalıştırma

### Terminal 2: Frontend Dizinine Gidin
```powershell
cd gelistirme_ödevi\frontend
```

### Frontend Bağımlılıklarını Yükleyin (İlk Kurulum)
```powershell
npm install
```

### Frontend'i Çalıştırın
```powershell
npm run dev
```

**Başarılı olduğunda**: Frontend `http://localhost:3000` adresinde açılacak.

---

## ✅ Kontrol Listesi

- [ ] MySQL servisi çalışıyor
- [ ] `application.properties` dosyasında MySQL bilgileri doğru
- [ ] Backend başarıyla çalışıyor (http://localhost:8080)
- [ ] Frontend başarıyla çalışıyor (http://localhost:3000)
- [ ] Veritabanı bağlantısı başarılı (Backend loglarında hata yok)

---

## 🐛 Sorun Giderme

### MySQL Bağlantı Hatası
- MySQL servisinin çalıştığından emin olun
- Kullanıcı adı ve şifrenin doğru olduğunu kontrol edin
- MySQL portunun 3306 olduğunu kontrol edin

### Backend Çalışmıyor
- Java 17 yüklü mü kontrol edin: `java -version`
- Maven yüklü mü kontrol edin: `mvn -version`
- Port 8080'in kullanımda olmadığından emin olun

### Frontend Çalışmıyor
- Node.js yüklü mü kontrol edin: `node -v`
- npm yüklü mü kontrol edin: `npm -v`
- `node_modules` klasörünü silip `npm install` tekrar çalıştırın

---

## 📝 Notlar

- Backend ve Frontend'i **ayrı terminal pencerelerinde** çalıştırmanız gerekiyor
- İlk çalıştırmada veritabanı tabloları otomatik oluşturulacak
- Backend loglarında SQL sorgularını görebilirsiniz (geliştirme modu)

