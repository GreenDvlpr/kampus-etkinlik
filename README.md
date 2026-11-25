# Kampüs Etkinlikleri Portalı (Sprint 9: Tam CRUD ve Sorgular)

**Canlı Vercel Adresi (Frontend):** [https://bekirtunakaramsal-fronted.vercel.app](https://bekirtunakaramsal-fronted.vercel.app) *(ve [https://bekir-six.vercel.app](https://bekir-six.vercel.app))*  
**GitHub Deposu:** [https://github.com/GreenDvlpr/kampus-etkinlik](https://github.com/GreenDvlpr/kampus-etkinlik)  
**Git Etiketleri (Tags):** `sprint-09`, `sprint-08`, `sprint-07`, `frontend`, `sprint-06`, `sprint-05`, `sprint-04`, `sprint-03`, `sprint-02`, `sprint-01`  

**Öğrenci Adı Soyadı:** Bekir Tuna Karamsal  
**Öğrenci Numarası:** 2416501428  
**Bölüm:** Bilgisayar Mühendisliği  
**Ders:** Web Teknolojileri ve Programlama  

---

## 🚀 Proje Kurulumu ve Çalıştırma

Projede aynı depo içinde iki bağımsız uygulama yer almaktadır:
1. **Frontend:** React + Vite (localhost:5173)
2. **Backend:** Node.js + Express + Mongoose REST API (localhost:3000)

### 1. Frontend Çalıştırma
```bash
cd frontend
npm install
npm run dev
```

### 2. Backend Çalıştırma ve Test
```bash
cd backend
npm install
npm run seed     # Veritabanını 6 örnek etkinlikle sıfırlayıp doldurur (2'si geçmiş tarihli)
npm run dev      # Sunucuyu izleme modunda başlatır (PORT: 3000)
```

### 3. Newman ile Otomatik Testleri Çalıştırma (18 İstek, 45 Test):
```bash
newman run https://webdersi.vercel.app/test.json
```

---

## 📁 Proje Klasör ve Dosya Hiyerarşisi

```text
kampus-etkinlik/
├── frontend/                        # React + Vite Tek Sayfa Uygulaması (değişmedi)
│   ├── public/
│   ├── src/
│   │   ├── components/ (layout, events, forms)
│   │   ├── context/ (EventsContext.tsx)
│   │   ├── pages/ (10 sayfa bileşeni)
│   │   ├── data/ (events.ts)
│   │   ├── types/ (campus-event.ts)
│   │   ├── utils/ (filter-events, format-date, validate-event)
│   │   ├── App.css, App.tsx, main.tsx
│   ├── package.json, vite.config.ts, vercel.json
├── backend/                         # Node.js + Express + MongoDB REST API (Sprint 9: Tam CRUD)
│   ├── src/
│   │   ├── app.js                   # Express, CORS, middleware, /health, 404, hata yakalayıcı
│   │   ├── server.js                # Veritabanı bağlantısı ve port dinleme
│   │   ├── config/
│   │   │   └── database.js          # Mongoose Atlas bağlantı modülü
│   │   ├── models/
│   │   │   └── event-model.js       # Mongoose Schema & Event modeli (GG-AA-YYYY getter/setter, timestamps)
│   │   ├── controllers/
│   │   │   └── event-controller.js  # CRUD mantığı (upcoming, search/category filter, PATCH, DELETE)
│   │   ├── routes/
│   │   │   └── event-routes.js      # REST API route yönlendirmeleri (/upcoming rotası /:id'den önce)
│   │   ├── utils/
│   │   │   └── date.js              # parseDate, formatDate, todayStart yardımcı modülü
│   │   ├── data/
│   │   │   └── seed-events.js       # GG-AA-YYYY formatında 6 özgün başlangıç etkinliği (2 geçmiş tarihli)
│   │   └── seed.js                  # deleteMany ve insertMany ile veritabanı tohumlama
│   ├── requests/
│   │   ├── kampus-api.json          # 18 istek ve 45 assertions içeren Postman v2.1 koleksiyonu
│   │   └── run-results.json         # Newman 45 test başarılı koşum sonuçları
│   ├── .env.example                 # Ortam değişkenleri şablonu (PORT=3000, MONGODB_URI)
│   ├── .gitignore                   # node_modules/ ve .env koruması (şifre sızmasını önler)
│   ├── package.json                 # express, cors, dotenv, mongoose, scriptler (dev, start, seed)
│   └── README.md                    # REST API sözleşmesi ve çalıştırma kılavuzu
├── .gitignore
├── README.md
└── vercel.json
```

---

## 📑 Backend REST API Sözleşmesi (Sprint 9: Tam CRUD)

| Method | Endpoint | Amaç | Başarılı | Hata | Durum |
|---|---|---|---|---|---|
| **GET** | `/health` | Sağlık kontrolü ve öğrenci no doğrulama (`student: "2416501428"`) | 200 OK | — | çalışıyor |
| **GET** | `/events` | MongoDB'deki tüm etkinlikler (`?search=` ve `?category=` filtreli, tarihe göre artan sıralı) | 200 OK | — | çalışıyor |
| **GET** | `/events/upcoming` | Bugün ve sonrasındaki etkinlikler (tarihe ve saate göre artan sıralı) | 200 OK | — | çalışıyor |
| **GET** | `/events/:id` | Belirtilen MongoDB `_id`'sine sahip tekil etkinlik | 200 OK | 404 Not Found | çalışıyor |
| **POST** | `/events` | Yeni etkinlik ekleme (Schema ve tarih formatı kontrollü) | 201 Created | 400 Bad Request | çalışıyor |
| **PATCH** | `/events/:id` | Etkinlik kısmi güncelleme (`returnDocument: "after"`, korunan alan kontrolü) | 200 OK | 400, 404 | çalışıyor |
| **DELETE** | `/events/:id` | Etkinlik silme (`res.status(204).end()`) | 204 No Content | 404 Not Found | çalışıyor |

- **Tarih Kuralı:** Girdi ve çıktılarda `"GG-AA-YYYY"` (örn. `"15-10-2026"`), MongoDB içinde gerçek `Date` nesnesi.
- **Hata Formatı:** Bütün hatalar standart formatta döner:
  ```json
  {
    "error": {
      "message": "Event not found"
    }
  }
  ```

---

## ✅ Sprint 9 Teslim Kontrol Listesi

- [x] **Adım 0 (Seed Verisi):** `src/data/seed-events.js` dosyasında en az 2 etkinlik bugünden önceki tarihe ayarlandı ("15-10-2026", "05-11-2026"). Tarihler "GG-AA-YYYY" biçiminde.
- [x] **Adım 1 (Tarih Formatı):** `src/utils/date.js` modülü (`parseDate`, `formatDate`, `todayStart`) oluşturuldu. `event-model.js` içinde `set: parseDate, get: formatDate` ve `toJSON: { getters: true }, id: false` tanımlandı.
- [x] **Adım 2 (Route Sırası):** `src/routes/event-routes.js` içinde `router.get("/upcoming", ...)` rotası `router.get("/:id", ...)` rotasından önce tanımlandı.
- [x] **Adım 3 & 4 (PATCH /events/:id):** Sadece gönderilen alanlar güncelleniyor, `returnDocument: "after"`, `runValidators: true` aktif. Boş body (400 "Body is empty"), korunan alanlar `_id, createdAt, updatedAt, __v` (400), olmayan/geçersiz id (404), şema veya geçersiz tarih (400).
- [x] **Adım 5 (DELETE /events/:id):** `Event.findByIdAndDelete` ile siliniyor, yanıt gövdesi boş `res.status(204).end()` ile 204 dönüyor. Olmayan veya ikinci kez silinmek istenen id için 404.
- [x] **Adım 6 (Arama ve Filtre):** `GET /events?category=...&search=...` sorgularında regex özel karakterleri kaçırılarak büyük/küçük harf duyarsız arama yapılıyor, tarihe göre sıralı dönüyor.
- [x] **Adım 7 (GET /events/upcoming):** `date >= todayStart()` filtresi ve `sort({ date: 1, time: 1 })` ile geçmiş etkinlikler hariç tutularak en yakın tarih önce listeleniyor.
- [x] **Adım 8 (Test Doğrulama):** Newman ile `https://webdersi.vercel.app/test.json` test koleksiyonundaki **18 istek ve 45 testin tamamı firesiz geçti** (Total assertions: 45, Failed: 0).
- [x] **Sonuç Dosyası:** Koşum sonucu `backend/requests/run-results.json` dosyasına kaydedildi.
- [x] **Gizlilik ve Güvenlik:** `.env` ve `node_modules` gitignore altında tutuluyor, Git geçmişinde gerçek Atlas şifresi bulunmuyor.
