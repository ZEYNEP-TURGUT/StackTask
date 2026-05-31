# 🔍 MySQL Bilgilerinizi Bulma Rehberi

## 📋 Yöntem 1: MySQL Workbench ile (ÖNERİLEN)

### Adım 1: MySQL Workbench'i Açın
1. Windows Başlat menüsünden **MySQL Workbench**'i açın
2. Veya MySQL Installer'dan **MySQL Workbench**'in yanındaki **"Reconfigure"** linkine tıklayın

### Adım 2: Mevcut Bağlantıları Kontrol Edin
1. MySQL Workbench açıldığında sol tarafta **"MySQL Connections"** bölümünü göreceksiniz
2. Orada bir bağlantı varsa (genelde "Local instance MySQL80" veya benzeri bir isim), üzerine **çift tıklayın**
3. Şifre istenirse, MySQL kurulumu sırasında belirlediğiniz **root şifresini** girin

### Adım 3: Bağlantı Bilgilerini Görüntüleyin
- Bağlantıya sağ tıklayıp **"Edit Connection"** seçeneğini seçin
- Burada **Username** (genelde `root`) ve **Port** (genelde `3306`) bilgilerini görebilirsiniz
- Şifre burada görünmez (güvenlik nedeniyle), ancak bağlantı kurulabiliyorsa şifreniz doğru demektir

---

## 📋 Yöntem 2: MySQL Komut Satırı ile

### Adım 1: MySQL Komut Satırını Açın
1. Windows Başlat menüsünde **"MySQL"** yazın
2. **"MySQL 8.0 Command Line Client"** veya **"MySQL Command Line Client"** seçeneğini açın

### Adım 2: Şifrenizi Girin
- Açılan pencerede şifre istenecek
- MySQL kurulumu sırasında belirlediğiniz **root şifresini** girin
- Şifre görünmez (güvenlik nedeniyle), sadece yazıp Enter'a basın

### Adım 3: Bağlantıyı Test Edin
- Şifre doğruysa `mysql>` komut satırı görünecek
- Bu durumda şifreniz doğru demektir!

---

## 📋 Yöntem 3: Yeni Bağlantı Oluşturma (Şifrenizi Unuttuysanız)

### Eğer şifrenizi hatırlamıyorsanız:

1. **MySQL Installer'da:**
   - MySQL Server'ın yanındaki **"Reconfigure"** butonuna tıklayın
   - Bu işlem sırasında şifrenizi yeniden belirleyebilirsiniz

2. **Veya MySQL Workbench'te:**
   - Sol üstteki **"+"** (plus) butonuna tıklayın
   - Yeni bir bağlantı oluşturun:
     - **Connection Name:** `Local MySQL` (istediğiniz isim)
     - **Hostname:** `localhost`
     - **Port:** `3306`
     - **Username:** `root`
     - **Password:** Şifrenizi girin (veya yeni bir şifre belirleyin)
   - **"Test Connection"** butonuna tıklayarak bağlantıyı test edin

---

## ✅ application.properties Dosyasına Bilgileri Girme

Bulduğunuz bilgileri `backend/src/main/resources/application.properties` dosyasına şu şekilde girin:

```properties
spring.datasource.username=root          # MySQL kullanıcı adınız (genelde root)
spring.datasource.password=YOUR_PASSWORD # MySQL şifreniz
```

**Önemli Notlar:**
- Şifrenizde özel karakterler varsa (`!`, `@`, `#`, vb.) sorun çıkabilir
- Şifrenizde özel karakter varsa, şifreyi tırnak içine almayın, olduğu gibi yazın
- Eğer bağlantı hatası alırsanız, şifrenizi URL encoding ile yazmanız gerekebilir

---

## 🔧 Şifre Sıfırlama (Son Çare)

Eğer hiçbir şekilde şifrenizi hatırlayamıyorsanız:

1. MySQL Installer'da MySQL Server'ı **"Remove"** ile kaldırın
2. Tekrar **"Add"** ile yükleyin
3. Bu sırada yeni bir root şifresi belirleyin
4. Bu şifreyi not edin ve `application.properties` dosyasına yazın

---

## 🎯 Hızlı Kontrol Listesi

- [ ] MySQL Workbench açıldı mı?
- [ ] Bağlantı kurulabildi mi?
- [ ] Username: `root` (veya başka bir kullanıcı adı)
- [ ] Port: `3306` (veya farklı bir port)
- [ ] Şifre hatırlanıyor mu?
- [ ] `application.properties` dosyası güncellendi mi?

