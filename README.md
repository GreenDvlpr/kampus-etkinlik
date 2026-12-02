# Kampüs Etkinlikleri Portalı (Sprint 10: Kimlik ve Yetki - JWT)

**Canlı Vercel Adresi (Frontend):** [https://bekirtunakaramsal-fronted.vercel.app](https://bekirtunakaramsal-fronted.vercel.app) *(ve [https://bekir-six.vercel.app](https://bekir-six.vercel.app))*  
**GitHub Deposu:** [https://github.com/GreenDvlpr/kampus-etkinlik](https://github.com/GreenDvlpr/kampus-etkinlik)  
**Git Etiketleri (Tags):** `sprint-10`, `sprint-09`, `sprint-08`, `sprint-07`, `frontend`, `sprint-06`, `sprint-05`, `sprint-04`, `sprint-03`, `sprint-02`, `sprint-01`  

**Öğrenci Adı Soyadı:** Bekir Tuna Karamsal  
**Öğrenci Numarası:** 2416501428  
**Bölüm:** Bilgisayar Mühendisliği  
**Ders:** Web Teknolojileri ve Programlama  

---

## 🚀 Proje Kurulumu ve Çalıştırma

Projede aynı depo içinde iki bağımsız uygulama yer almaktadır:
1. **Frontend:** React + Vite (localhost:5173)
2. **Backend:** Node.js + Express + Mongoose + JWT REST API (localhost:3000)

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
# .env.example dosyasını .env olarak kopyalayıp MONGODB_URI ve JWT_SECRET değerlerini girin
npm run seed     # Veritabanını 1 seed kullanıcısı ve 6 örnek etkinlikle sıfırlayıp doldurur
npm run dev      # Sunucuyu izleme modunda başlatır (PORT: 3000)
```

### 3. Newman ile Otomatik Testleri Çalıştırma:
```bash
newman run backend/requests/kampus-api.json
```

---

## 📁 Proje Klasör ve Dosya Hiyerarşisi

```text
kampus-etkinlik/
├── frontend/                        # React + Vite Tek Sayfa Uygulaması (değişmedi)
├── backend/                         # Node.js + Express + MongoDB + JWT REST API (Sprint 10)
│   ├── src/
│   │   ├── app.js                   # Express, CORS, /health, /auth, /events, 404, hata yakalayıcı
│   │   ├── server.js                # JWT_SECRET kontrolü, veritabanı bağlantısı ve port dinleme
│   │   ├── config/
│   │   │   └── database.js          # Mongoose Atlas bağlantı modülü
│   │   ├── middleware/
│   │   │   └── auth.js              # Bearer JWT doğrulama middleware'i (requireAuth)
│   │   ├── models/
│   │   │   ├── user-model.js        # User şeması (unique lowercase email, passwordHash gizli toJSON)
│   │   │   └── event-model.js       # Event şeması (GG-AA-YYYY getter/setter, owner ObjectId ref)
│   │   ├── controllers/
│   │   │   ├── auth-controller.js   # register (bcryptjs hash), login (JWT sign), me
│   │   │   └── event-controller.js  # CRUD + sahiplik kontrolü (401/403/404)
│   │   ├── routes/
│   │   │   ├── auth-routes.js       # /auth/register, /auth/login, /auth/me
│   │   │   └── event-routes.js      # GET açık; POST, PATCH, DELETE korumalı
│   │   ├── utils/
│   │   │   └── date.js              # parseDate, formatDate, todayStart yardımcı modülü
│   │   ├── data/
│   │   │   └── seed-events.js       # GG-AA-YYYY formatında 6 başlangıç etkinliği
│   │   └── seed.js                  # Event + User temizliği, seed kullanıcısı ve 6 etkinlik
│   ├── requests/
│   │   ├── kampus-api.json          # Sprint 10 Auth + Sahiplik + CRUD Postman koleksiyonu
│   │   └── run-results.json         # Newman koşum sonuçları
│   ├── .env.example                 # PORT, MONGODB_URI, JWT_SECRET, JWT_EXPIRES_IN şablonu
│   ├── .gitignore                   # node_modules/ ve .env koruması
│   ├── package.json                 # express, cors, dotenv, mongoose, bcryptjs, jsonwebtoken
│   └── README.md
├── .gitignore
├── README.md
└── vercel.json
```

---

## ✅ Sprint 10 Teslim Kontrol Listesi

- [x] Yeni kullanıcı kaydı `POST /auth/register` 201 dönüyor; aynı e-posta 409, eksik alan veya kısa parola 400 alıyor.
- [x] Hiçbir yanıtta `passwordHash` görünmüyor (`toJSON` transform ile gizlendi).
- [x] Veritabanında parolalar düz metin değil, `bcryptjs` hash olarak duruyor.
- [x] `POST /auth/login` yanıtı `token` ve `user` alanlarını içeriyor.
- [x] Yanlış parola ve kayıtsız e-posta aynı mesajla (`"Invalid email or password"`) 401 alıyor.
- [x] `GET /auth/me` token olmadan, bozuk token'la veya `Bearer` ön eki olmadan 401 dönüyor; geçerli token ile 200 dönüyor.
- [x] Token olmadan etkinlik oluşturulamıyor (401); `GET` istekleri herkese açık çalışıyor.
- [x] Etkinliğin `owner`'ı token'dan (`req.user.id`) geliyor; body'ye yazılan `owner` dikkate alınmıyor.
- [x] Başkasının etkinliğini değiştirmek (`PATCH`) veya silmek (`DELETE`) 403 dönüyor.
- [x] Kendi etkinliğimi güncelleyebiliyor (200) ve silebiliyorum (204).
- [x] `.env` repoda ve git geçmişinde yok, kodda yedek `JWT_SECRET` yok.
- [x] Temiz klonda `npm install`, `npm run seed` ve `npm run dev` hatasız çalışıyor.
