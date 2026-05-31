# 📊 Veritabanındaki Verileri Görüntüleme Rehberi

## 🎯 MySQL Workbench ile Veritabanını Görüntüleme

### Adım 1: MySQL Workbench'i Açın
1. Windows Başlat menüsünden **MySQL Workbench**'i açın
2. Sol tarafta **"Local instance MySQL80"** bağlantısına **çift tıklayın**
3. Şifrenizi girin (MySQL şifreniz)

### Adım 2: Veritabanını Seçin
1. Sol panelde **"Schemas"** sekmesine tıklayın
2. **"task_manager_db"** veritabanını bulun
3. **"task_manager_db"** yanındaki **ok işaretine** tıklayarak genişletin
4. **"Tables"** klasörünü genişletin

### Adım 3: Tabloları Görüntüleyin
Göreceğiniz tablolar:
- **`users`** - Kullanıcı bilgileri
- **`tasks`** - Görev bilgileri

### Adım 4: Tablodaki Verileri Görüntüleme

#### Yöntem 1: Tabloya Sağ Tıklama
1. **`users`** veya **`tasks`** tablosuna **sağ tıklayın**
2. **"Select Rows - Limit 1000"** seçeneğini tıklayın
3. Tablodaki tüm veriler görünecek

#### Yöntem 2: SQL Sorgusu ile
1. Üst menüden **"Query"** → **"New Query Tab"** seçin (veya `Ctrl + T`)
2. SQL sorgusu yazın:

**Tüm kullanıcıları görmek için:**
```sql
SELECT * FROM task_manager_db.users;
```

**Tüm görevleri görmek için:**
```sql
SELECT * FROM task_manager_db.tasks;
```

**Kullanıcılar ve görevlerini birlikte görmek için:**
```sql
SELECT 
    u.id AS user_id,
    u.name AS user_name,
    u.email,
    t.id AS task_id,
    t.title,
    t.description,
    t.category,
    t.status,
    t.due_date,
    t.due_time
FROM task_manager_db.users u
LEFT JOIN task_manager_db.tasks t ON u.id = t.user_id
ORDER BY u.id, t.id;
```

3. SQL sorgusunu yazdıktan sonra, üstteki **yıldırım simgesine** (⚡) tıklayın veya `Ctrl + Enter` tuşlarına basın
4. Sonuçlar alt panelde görünecek

### Adım 5: Veri Ekleme/Değiştirme (İsteğe Bağlı)

**Yeni kullanıcı eklemek için:**
```sql
INSERT INTO task_manager_db.users (name, email, password) 
VALUES ('Test Kullanıcı', 'test@example.com', 'hashed_password');
```

**Yeni görev eklemek için:**
```sql
INSERT INTO task_manager_db.tasks (title, description, category, status, user_id) 
VALUES ('Test Görev', 'Bu bir test görevidir', 'WORK', 'PENDING', 1);
```

⚠️ **Not:** Şifreler hash'lenmiş olarak saklanır, düz metin görünmez.

---

## 🔍 Hızlı Kontrol

Eğer tablolar boşsa:
- Frontend'den bir kullanıcı kaydı oluşturun
- Giriş yapın ve görev ekleyin
- Sonra MySQL Workbench'te tekrar kontrol edin

---

## 📝 Tablo Yapılarını Görmek İçin

Tabloların yapısını (kolonlar, veri tipleri) görmek için:
1. Tabloya **sağ tıklayın**
2. **"Table Inspector"** veya **"Alter Table"** seçeneğini tıklayın

