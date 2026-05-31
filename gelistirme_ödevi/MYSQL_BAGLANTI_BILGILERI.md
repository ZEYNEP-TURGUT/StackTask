# 🔍 MySQL Bağlantı Bilgilerini Bulma - Alternatif Yöntemler

## Yöntem 1: MySQL Workbench Ana Ekranından

1. **MySQL Workbench'i kapatıp tekrar açın**
2. Ana ekranda sol tarafta **"MySQL Connections"** bölümünü görün
3. Orada **"Local instance MySQL80"** veya benzeri bir bağlantı görünecek
4. Bu bağlantıya **çift tıklayın** veya **sağ tıklayıp "Edit Connection"** seçin

## Yöntem 2: File Menüsünden

1. MySQL Workbench'te üst menüden **"File"** → **"Manage Connections"** seçin
2. Açılan pencerede bağlantılarınızı göreceksiniz
3. **"Local instance MySQL80"** bağlantısını seçin
4. Burada **Username**, **Hostname**, **Port** bilgilerini görebilirsiniz
5. **"Test Connection"** butonuna tıklayarak şifrenizi test edebilirsiniz

## Yöntem 3: Komut Satırından Test

Eğer şifrenizi biliyorsanız, komut satırından test edebilirsiniz:

1. Windows Başlat menüsünden **"MySQL 8.0 Command Line Client"** açın
2. Şifrenizi girin
3. Bağlantı başarılıysa şifreniz doğru demektir

## Standart MySQL Ayarları

Çoğu MySQL kurulumunda:
- **Hostname:** `localhost` veya `127.0.0.1`
- **Port:** `3306`
- **Username:** `root`
- **Password:** Kurulum sırasında belirlediğiniz şifre

