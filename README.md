# Bakkal Stok Sistemi (Grocery Stock Management System)

Market Otomasyonu ve Stok Yönetim Sistemi - Next.js 14 ile geliştirilmiş profesyonel bakkal stok yönetim sistemi.

## 🚀 Özellikler

### 📊 Genel Bakış (Dashboard)
- Günlük ciro takibi
- Toplam ürün sayısı
- Kritik stok uyarıları (stok < 10)
- Hızlı erişim butonları

### 📦 Ürün Yönetimi
- Ürün ekleme, düzenleme, silme (CRUD)
- Barkod ile benzersiz ürün tanımlama
- Kategori bazlı organizasyon
- Alış/Satış fiyatı takibi
- Stok miktarı yönetimi
- Ürün görseli desteği (URL)

### 🛒 Hızlı Satış Ekranı (POS)
- Barkod okuyucu desteği (otomatik odaklanma)
- Ürün arama ve filtreleme
- Sepet yönetimi
- Stok kontrolü
- Atomik satış işlemi (stok otomatik azalır)
- Fiş görüntüleme

### 📈 Raporlar
- Satış geçmişi
- Günlük rapor (Z Raporu)
- Toplam ciro hesaplama

## 🛠️ Teknoloji Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + Shadcn/UI
- **Database:** PostgreSQL
- **ORM:** Prisma
- **Icons:** Lucide React

## 📋 Kurulum

### 1. Bağımlılıkları Yükleyin

```bash
npm install
```

### 2. Veritabanı Yapılandırması

`.env` dosyası oluşturun ve PostgreSQL bağlantı bilgilerinizi ekleyin:

```env
DATABASE_URL="postgresql://kullanici:sifre@localhost:5432/veritabani_adi"
```

**Örnek:**
```env
DATABASE_URL="postgresql://postgres:12345@localhost:5432/bakkal_db"
```

### 3. Veritabanı Migrasyonu

```bash
npx prisma generate
npx prisma db push
```

### 4. Geliştirme Sunucusunu Başlatın

```bash
npm run dev
```

Uygulama [http://localhost:3000](http://localhost:3000) adresinde çalışacaktır.

## 📱 Kullanım

### Ürün Ekleme
1. Sol menüden "Ürün Yönetimi"ne tıklayın
2. "Yeni Ürün Ekle" butonuna basın
3. Formu doldurun (Ürün adı, barkod, fiyatlar, stok, kategori)
4. "Ürünü Kaydet" butonuna tıklayın

### Satış Yapma
1. Sol menüden "Hızlı Satış"a tıklayın
2. Barkod okutun veya ürün arayın
3. Ürünlere tıklayarak sepete ekleyin
4. "Satışı Tamamla" butonuna basın
5. Fiş görüntülenir ve stok otomatik azalır

### Raporları Görüntüleme
1. Sol menüden "Raporlar"a tıklayın
2. Günlük satışları ve toplam ciroyu görün
3. Satış geçmişini inceleyin

## 🗄️ Veritabanı Şeması

### Product (Ürün)
- `id`: Benzersiz kimlik
- `name`: Ürün adı
- `barcode`: Barkod (benzersiz)
- `buyingPrice`: Alış fiyatı
- `sellingPrice`: Satış fiyatı
- `stock`: Stok miktarı
- `category`: Kategori
- `imageUrl`: Ürün görseli URL (opsiyonel)

### Sale (Satış)
- `id`: Benzersiz kimlik
- `totalAmount`: Toplam tutar
- `createdAt`: Satış tarihi

### SaleItem (Satış Kalemi)
- `id`: Benzersiz kimlik
- `saleId`: Satış referansı
- `productId`: Ürün referansı
- `quantity`: Miktar
- `priceAtSale`: Satış anındaki fiyat

## 🌍 Dil Kuralları

- **Kullanıcı Arayüzü:** Tüm görünür metinler TÜRKÇE
- **Kod Tabanı:** Tüm değişkenler, fonksiyonlar ve veritabanı şemaları İNGİLİZCE

## 🔧 Geliştirme Komutları

```bash
# Geliştirme sunucusu
npm run dev

# Production build
npm run build

# Production başlat
npm start

# Prisma Studio (Veritabanı GUI)
npx prisma studio

# Lint kontrolü
npm run lint
```

## 📝 Lisans

Bu proje özel kullanım içindir.

## 🤝 Katkıda Bulunma

Katkılarınızı bekliyoruz! Lütfen pull request göndermeden önce değişikliklerinizi test edin.

---

**Geliştirici:** Bakkal Stok Sistemi Ekibi
**Versiyon:** 1.0.0
