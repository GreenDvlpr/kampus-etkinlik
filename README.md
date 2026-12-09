# Kampüs Etkinlikleri Portalı (Sprint 11: Full-Stack Entegrasyon)

**Canlı Vercel Adresi (Frontend):** [https://bekirtunakaramsal-fronted.vercel.app](https://bekirtunakaramsal-fronted.vercel.app) *(ve [https://bekir-six.vercel.app](https://bekir-six.vercel.app))*  
**GitHub Deposu:** [https://github.com/GreenDvlpr/kampus-etkinlik](https://github.com/GreenDvlpr/kampus-etkinlik)  
**Git Etiketleri (Tags):** `sprint-11`, `sprint-10`, `sprint-09`, `sprint-08`, `sprint-07`, `frontend`, `sprint-06`, `sprint-05`, `sprint-04`, `sprint-03`, `sprint-02`, `sprint-01`  

**Öğrenci Adı Soyadı:** Bekir Tuna Karamsal  
**Öğrenci Numarası:** 2416501428  
**Bölüm:** Bilgisayar Mühendisliği  
**Ders:** Web Teknolojileri ve Programlama  

---

## 🚀 Proje Kurulumu ve Çalıştırma (İki Ayrı Sunucu)

Projede aynı depo içinde iki uygulama yan yana çalışır:
1. **Backend:** Node.js + Express + Mongoose + JWT (`http://localhost:3000`)
2. **Frontend:** React + TypeScript + Vite + Axios (`http://localhost:5173`)

### 1. Backend Kurulumu ve Başlatma
```bash
cd backend
npm install
# .env.example dosyasını .env olarak kopyalayıp MONGODB_URI, JWT_SECRET, JWT_EXPIRES_IN ve CORS_ORIGIN değerlerini girin
npm run seed     # Veritabanını 1 seed kullanıcısı ve 6 örnek etkinlikle sıfırlayıp doldurur
npm run dev      # Backend sunucusunu başlatır (http://localhost:3000)
```

### 2. Frontend Kurulumu ve Başlatma
```bash
cd frontend
npm install
# .env.example dosyasını .env olarak kopyalayıp VITE_API_BASE_URL=http://localhost:3000 yazın
npm run dev      # Vite geliştirme sunucusunu başlatır (http://localhost:5173)
```

---

## 📁 Proje Klasör ve Dosya Hiyerarşisi

```text
kampus-etkinlik/
├── frontend/                        # React + Vite + Axios Full-Stack Arayüzü (Sprint 11)
│   ├── src/
│   │   ├── api/
│   │   │   ├── client.ts            # Ortak Axios istemcisi (VITE_API_BASE_URL, Bearer interceptor, hata yardımcısı)
│   │   │   ├── auth-service.ts      # register, login, getCurrentUser
│   │   │   └── event-service.ts     # getEvents, getUpcomingEvents, getEventById, create/update/delete
│   │   ├── components/
│   │   │   ├── auth/ProtectedRoute.tsx
│   │   │   ├── events/ (EventCard, EventDetail, EventFilter, EventList)
│   │   │   ├── forms/EventForm.tsx  # Çift tıklama korumalı kontrollü form
│   │   │   └── layout/ (Header, Navigation, Footer)
│   │   ├── context/
│   │   │   ├── AuthContext.tsx      # Kullanıcı oturumu, localStorage token, /auth/me doğrulama
│   │   │   └── EventsContext.tsx    # API'den yükleme, loading/error durumları, CRUD state senkronizasyonu
│   │   ├── pages/                   # HomePage (/upcoming), EventsPage (API arama/filtre), EventDetailPage, Login/Register, Admin/Add/Edit
│   │   ├── types/campus-event.ts    # _id, owner, User ve API payload tipleri
│   │   └── utils/format-date.ts     # GG-AA-YYYY <-> YYYY-AA-GG dönüştürücüleri
│   ├── .env.example                 # VITE_API_BASE_URL şablonu
│   ├── .gitignore                   # .env koruması
│   └── package.json                 # axios dahil bağımlılıklar
├── backend/                         # Node.js + Express + MongoDB + JWT REST API
│   ├── src/
│   │   ├── app.js                   # CORS_ORIGIN kısıtlı cors({ origin: process.env.CORS_ORIGIN }), /health, /auth, /events
│   │   ├── server.js                # JWT_SECRET kontrolü, veritabanı bağlantısı ve port dinleme
│   │   └── ...
│   ├── .env.example                 # PORT, MONGODB_URI, JWT_SECRET, JWT_EXPIRES_IN, CORS_ORIGIN
│   └── .gitignore
├── .gitignore
├── README.md
└── vercel.json
```

---

## ✅ Sprint 11 Teslim Kontrol Listesi

- [x] Etkinlik listesi, yaklaşan etkinlikler, arama/filtre ve detay sayfası API'den geliyor; `frontend/src/data` klasörü silindi.
- [x] Veri beklenirken `"Yükleniyor..."`, liste boşken `"Henüz etkinlik yok."`, sunucu kapalıysa hata mesajı, olmayan etkinlik detayında `"bulunamadı"` mesajı gösteriliyor.
- [x] Kayıt (`409` aynı e-posta uyarısı) ve giriş (`401` `"E-posta ya da şifre hatalı."`) formları API'ye bağlı.
- [x] Giriş yapınca kullanıcı adı menüde görünüyor; sayfa yenilenince `/auth/me` ile korunuyor; Çıkış düğmesi adı kaldırıp token'ı siliyor.
- [x] Giriş yapmadan korumalı sayfalar (`/admin`, `/admin/new`, `/admin/:id/edit`) `/login` adresine yönlendiriyor.
- [x] Etkinlik ekleme, düzenleme ve silme işlemleri sayfayı yenilemeden listeyi güncelliyor; çift gönderim düğme kilidiyle engellendi.
- [x] Başkasının etkinliğinde Düzenle/Sil düğmeleri ve detaydaki güncelleme bağlantısı gizleniyor.
- [x] Tüm istekler ortak Axios istemcisi üzerinden `VITE_API_BASE_URL` ile yapılıyor; kodda `fetch` veya sabit API adresi yok, `.env` dosyaları repoda değil.
- [x] Backend yalnızca `process.env.CORS_ORIGIN` adresine izin veriyor.
