# Kampüs Etkinlikleri - Backend (Sprint 9: Tam CRUD)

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

# 3. Veritabanını 6 örnek kayıtla doldurun (en az 2'si geçmiş tarihli)
npm run seed

# 4. Geliştirme sunucusunu başlatın
npm run dev
```

### Newman ile Otomatik Testleri Çalıştırma (18 İstek, 45 Test):
```bash
newman run https://webdersi.vercel.app/test.json
```

---

## ⚙️ Ortam Değişkenleri (.env)

Sunucu portu ve veritabanı bağlantı adresi `.env` dosyası üzerinden yapılandırılır:

```env
PORT=3000
MONGODB_URI=mongodb+srv://<kullanici>:<sifre>@<cluster>.mongodb.net/kampus
```

*(Not: Gerçek `.env` dosyası ve veritabanı şifreleri güvenlik amacıyla `.gitignore` ile korunmakta olup GitHub'a gönderilmez. Repo içinde yer tutucu şablon olarak `.env.example` sunulmuştur).*

---

## 📑 REST API Sözleşmesi

| Method | Endpoint | Amaç | Başarılı | Hata | Durum |
|---|---|---|---|---|---|
| **GET** | `/health` | Sunucu sağlık kontrolü ve öğrenci no | 200 | — | çalışıyor |
| **GET** | `/events` | Tüm etkinlikler (`?search=` ve `?category=` filtreleme destekli) | 200 | — | çalışıyor |
| **GET** | `/events/upcoming` | Bugün ve sonrası etkinlikler (tarihe göre artan sıralı) | 200 | — | çalışıyor |
| **GET** | `/events/:id` | Belirtilen MongoDB `_id`'ye sahip tekil etkinlik | 200 | 404 | çalışıyor |
| **POST** | `/events` | Yeni etkinlik oluşturma (Schema doğrulamalı) | 201 | 400 | çalışıyor |
| **PATCH** | `/events/:id` | Etkinlik güncelleme (sadece gönderilen alanlar, korunan alan kontrolü) | 200 | 400, 404 | çalışıyor |
| **DELETE** | `/events/:id` | Etkinlik silme | 204 | 404 | çalışıyor |

---

## 📅 Tarih Formatı Kuralı

- **API Girdi ve Çıktısı:** Tüm tarihler `"GG-AA-YYYY"` (örn: `"15-10-2026"`, `"25-12-2026"`) biçimindedir.
- **Veritabanı Saklama:** MongoDB içinde gerçek `Date` nesnesi olarak saklanır; böylece `$gte` sorguları ve kronolojik sıralama hatasız çalışır.
- **Dönüşüm:** `src/utils/date.js` modülü (`parseDate`, `formatDate`, `todayStart`) ve Mongoose getter/setter (`toJSON: { getters: true }`) ile sağlanır.

---

## 📊 HTTP Durum Kodları (Status Codes)

- **200 OK:** İstek başarılı (GET /health, GET /events, GET /events/upcoming, GET /events/:id, PATCH /events/:id).
- **201 Created:** Yeni kayıt oluşturuldu, `_id` ve timestamps ile döndü (POST /events).
- **204 No Content:** Silme başarılı, yanıt gövdesi boş (DELETE /events/:id).
- **400 Bad Request:** Şema doğrulama, geçersiz tarih formatı, boş gövde veya korunan alan (`_id` vb.) değiştirme hatası.
- **404 Not Found:** Kayıt veya rota bulunamadı (`isValidObjectId` false veya `findById` null).
- **500 Server Error:** Beklenmeyen sunucu hataları (4 parametreli hata middleware'i ile yakalanır).

---

## ⚠️ Standart Hata Formatı

Tüm hatalar standart JSON formatında döner:
```json
{
  "error": {
    "message": "Event not found"
  }
}
```

---

## 📬 Test Koleksiyonu ve Sonuçları

- Koleksiyon dosyası: `backend/requests/kampus-api.json`
- Test koşum çıktısı: `backend/requests/run-results.json`
- **Sonuç:** 18 istek, 45 test, 0 hata (Tamamı Başarılı / All tests 45 · Errors 0).
