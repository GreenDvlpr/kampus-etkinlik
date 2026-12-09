# Kampüs Etkinlikleri - Backend (Sprint 11: Full-Stack Entegrasyon)

**Öğrenci Adı Soyadı:** Bekir Tuna Karamsal  
**Öğrenci Numarası:** 2416501428  
**Ders:** Web Teknolojileri ve Programlama  

---

## 🚀 Çalıştırma ve Test Komutları

Projeyi yerel ortamda çalıştırmak için:

```bash
# 1. backend klasörüne geçin
cd backend

# 2. Bağımlılıkları yükleyin
npm install

# 3. .env dosyasını .env.example şablonuna göre oluşturup doldurun
# (MONGODB_URI, JWT_SECRET, JWT_EXPIRES_IN, CORS_ORIGIN)

# 4. Veritabanını 1 seed kullanıcısı ve 6 örnek etkinlikle doldurun
npm run seed

# 5. Geliştirme sunucusunu başlatın
npm run dev
```

### Newman ile Otomatik Testleri Çalıştırma:
```bash
newman run backend/requests/kampus-api.json
```

---

## ⚙️ Ortam Değişkenleri (.env)

Sunucu portu, veritabanı bağlantı adresi ve JWT ayarları `.env` dosyası üzerinden yapılandırılır:

```env
PORT=3000
MONGODB_URI=mongodb+srv://<kullanici>:<sifre>@<cluster>.mongodb.net/kampus
JWT_SECRET=<uzun-rastgele-gizli-anahtar>
JWT_EXPIRES_IN=1h
CORS_ORIGIN=http://localhost:5173
```

*(Not: Gerçek `.env` dosyası, veritabanı şifresi ve `JWT_SECRET` değeri güvenlik amacıyla `.gitignore` ile korunmakta olup GitHub'a gönderilmez. `app.js` içinde CORS yalnızca `process.env.CORS_ORIGIN` adresine izin verir ve kod içinde yedek secret tanımlı değildir).*

---

## 📑 REST API Sözleşmesi

### Kimlik Doğrulama (`/auth`)
| Method | Endpoint | Amaç | Yetki | Başarılı | Hata | Durum |
|---|---|---|---|---|---|---|
| **POST** | `/auth/register` | Yeni kullanıcı kaydı (`passwordHash` bcryptjs ile hash'lenir, yanıtta gizlenir) | Herkese açık | 201 | 400, 409 | çalışıyor |
| **POST** | `/auth/login` | Kullanıcı girişi (`{ token, user }` döner) | Herkese açık | 200 | 401 | çalışıyor |
| **GET** | `/auth/me` | Token sahibinin profil bilgisini döndürür | Bearer Token | 200 | 401 | çalışıyor |

### Etkinlikler (`/events`)
| Method | Endpoint | Amaç | Yetki | Başarılı | Hata | Durum |
|---|---|---|---|---|---|---|
| **GET** | `/health` | Sunucu sağlık kontrolü ve öğrenci no | Herkese açık | 200 | — | çalışıyor |
| **GET** | `/events` | Tüm etkinlikler (`?search=` ve `?category=` filtreleme destekli) | Herkese açık | 200 | — | çalışıyor |
| **GET** | `/events/upcoming` | Bugün ve sonrası etkinlikler (tarihe göre artan sıralı) | Herkese açık | 200 | — | çalışıyor |
| **GET** | `/events/:id` | Belirtilen MongoDB `_id`'ye sahip tekil etkinlik | Herkese açık | 200 | 404 | çalışıyor |
| **POST** | `/events` | Yeni etkinlik oluşturma (`owner` token'dan alınır) | Bearer Token | 201 | 400, 401 | çalışıyor |
| **PATCH** | `/events/:id` | Etkinlik güncelleme (sadece sahibi; `owner` değiştirilemez) | Bearer Token + Sahiplik | 200 | 400, 401, 403, 404 | çalışıyor |
| **DELETE** | `/events/:id` | Etkinlik silme (sadece sahibi) | Bearer Token + Sahiplik | 204 | 401, 403, 404 | çalışıyor |

---

## 📅 Tarih Formatı ve Sahiplik Kuralları

- **Tarih Formatı:** API girdi/çıktılarında `"GG-AA-YYYY"` biçimi kullanılır; veritabanında `Date` olarak saklanır.
- **Sahiplik (`owner`):** Etkinlik oluşturulurken `owner` gövdeden değil `req.user.id` üzerinden token'dan atanır. `PATCH` ve `DELETE` işlemlerinde önce kayıt aranır (404), ardından `owner` kontrolü yapılır (403).
- **Hata Formatı:** Tüm hatalar `{ "error": { "message": "..." } }` biçimindedir.
