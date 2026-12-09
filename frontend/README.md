# Kampüs Etkinlikleri - Frontend (Sprint 11: Full-Stack Entegrasyon)

**Canlı Vercel Adresi:** [https://bekir-six.vercel.app](https://bekir-six.vercel.app)  
**GitHub Deposu:** [https://github.com/GreenDvlpr/kampus-etkinlik](https://github.com/GreenDvlpr/kampus-etkinlik)  

**Öğrenci Adı Soyadı:** Bekir Tuna Karamsal  
**Öğrenci Numarası:** 2416501428  

---

## 🚀 Kurulum ve Çalıştırma

```bash
cd frontend
npm install

# .env.example dosyasını .env olarak kopyalayıp API adresini tanımlayın:
# VITE_API_BASE_URL=http://localhost:3000

npm run dev
```

Derleme kontrolü:
```bash
npm run lint
npm run build
```

---

## 🔌 API Bağlantısı ve Mimari (Sprint 11)

- **Ortak İstemci (`src/api/client.ts`):** Tüm HTTP istekleri `axios.create({ baseURL: import.meta.env.VITE_API_BASE_URL })` üzerinden yapılır. Request interceptor her istekte `localStorage`'daki `token` değerini `Authorization: Bearer <token>` başlığına ekler.
- **Sahte Veri Kaldırıldı:** `src/data/` klasörü kaldırılmıştır; tüm listeleme, detay, yaklaşanlar (`/events/upcoming`), arama/filtre (`/events?search=&category=`), kimlik ve CRUD işlemleri backend API'ye bağlıdır.
- **Oturum ve Sahiplik:** `AuthContext` ve `ProtectedRoute` ile oturum sayfa yenilemede `/auth/me` üzerinden korunur; `Düzenle`, `Sil` ve `Bu etkinliği güncelle` kontrolleri yalnızca etkinliğin sahibi (`event.owner === user._id`) olan kullanıcıya gösterilir.
