# Zenith Restaurant — Yapım Kılavuzu
## Farklı Müşteriler İçin Nasıl Klonlanır

Bu dosya, Zenith Restaurant projesinin nasıl sıfırdan inşa edildiğini açıklar.
Yeni bir restoran/mekan müşterisi geldiğinde bu adımları takip et.

---

## Mimari: Ne Yaptık ve Neden

### Temel Fikir
Kullanıcı scroll yaptıkça kamera bir restoranın içinde yürüyor.
Bu illüzyon şöyle çalışır:
- fal.ai ile kısa video klipler üretilir (5 farklı sahne)
- Bu videolar WebP frame'lerine dönüştürülür (≈30 frame/saniye)
- Canvas elementi sadece o an scroll pozisyonuna karşılık gelen frame'i çizer
- Kullanıcı kaydırdıkça frame index ilerler → video izleme hissi

Bu pattern **Vektra Spatial** (siracai-emlak) projesinden alınmıştır.
Zenith bunu restoran bağlamına uyarladı.

---

## Proje Yapısı

```
zenith-restaurant/
├── app/
│   ├── layout.tsx              ← Google Fonts, SmoothScroll, CookieBanner
│   ├── page.tsx                ← Nav + HeroOverlay + sahne döngüsü + Footer
│   ├── globals.css             ← CSS değişkenleri (--bg, --accent, --text...)
│   ├── impressum/page.tsx      ← §5 TMG sayfası
│   ├── datenschutz/page.tsx    ← DSGVO + TTDSG §25 sayfası
│   └── api/reservation/route.ts ← Supabase rezervasyon endpoint
├── components/
│   ├── SmoothScroll.tsx        ← Lenis wrapper (Vektra'dan kopyalandı)
│   ├── ScrollyCanvas.tsx       ← Frame cache engine (Vektra'dan kopyalandı)
│   ├── SequenceScene.tsx       ← 500vh wrapper + canvas + overlay (Vektra'dan)
│   ├── SceneOverlay.tsx        ← Sahne başlıkları (font/renk değişti)
│   ├── MenuSection.tsx         ← Menü bölümü
│   ├── ChefSection.tsx         ← Şef bio bölümü
│   ├── ReservationForm.tsx     ← Rezervasyon formu (DSGVO uyumlu)
│   └── CookieBanner.tsx        ← TTDSG §25 uyumlu banner
├── lib/
│   └── scenes.ts               ← Sahne tanımları ve overlay metinleri
├── scripts/
│   ├── generate-walkthrough.ts ← fal.ai ile gerçek video üretimi (M2)
│   └── gen-placeholders.mjs    ← Placeholder frame üretimi (M1)
└── public/
    └── sequences/restaurant/   ← Üretilen frame'ler (gitignore'd)
        ├── exterior/
        ├── bar/
        ├── dining/
        ├── kitchen/
        └── private/
```

---

## Adım Adım Yapım Süreci

### Adım 1: Proje Oluştur

```bash
npx create-next-app@latest zenith-restaurant --typescript --tailwind --app --src-dir=false --import-alias="@/*"
cd zenith-restaurant
npm install lenis framer-motion @fal-ai/client tsx
```

### Adım 2: Renk Sistemi (globals.css)

`app/globals.css` içeriğini tamamen sil, şununla değiştir:

```css
@import "tailwindcss";

:root {
  --bg: #060402;        /* Arka plan — neredeyse siyah */
  --text: #f0ebe0;      /* Ana metin — krem */
  --accent: #c9a468;    /* Vurgu rengi — altın */
  --muted: #9c8c78;     /* Soluk metin */
  --card: rgba(255,255,255,0.04);
  --border: rgba(255,255,255,0.08);
  --border-gold: rgba(201,164,104,0.25);
}

body {
  background: var(--bg);
  color: var(--text);
  font-family: "Inter", sans-serif;
  overflow-x: hidden;
}

h1, h2, h3, h4 {
  font-family: "Playfair Display", serif;
  font-weight: 300;
}
```

**Yeni müşteri için:** sadece `--bg`, `--accent`, `--text` değerlerini değiştir.
Tüm bileşenler bu değişkenlerden renk alır.

### Adım 3: Font Kurulumu (layout.tsx)

```tsx
import { Inter, Playfair_Display } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "600"],   // "300" yazma — type hatası verir
  style: ["normal", "italic"],
});
```

**Dikkat:** `weight: ["300", "400", "600"]` yazmak TypeScript hatası verir.
Google Fonts tipi "300"ü kabul etmez, `weight: ["400", "600"]` yeterli.

### Adım 4: Scroll Engine (Vektra'dan Kopyala)

Bu 3 dosyayı Vektra projesinden (`siracai-emlak`) kopyala, değiştirme:
- `components/SmoothScroll.tsx`
- `components/ScrollyCanvas.tsx`
- `components/SequenceScene.tsx`

`SceneOverlay.tsx`'i kopyala ama şunu değiştir:
- Font: `'Playfair Display'` (müşteriye göre)
- Label/başlık metni
- Renk değişkenleri: `var(--accent)`, `var(--text)`

### Adım 5: Sahne Tanımları (lib/scenes.ts)

```ts
export const scenes: Scene[] = [
  {
    type: "sequence",
    id: "exterior",    // ← public/sequences/restaurant/exterior/
    manifest: "/sequences/restaurant/exterior/manifest.json",
    overlays: [
      { at: 0.0, text: "Zenith", side: "center" },
      { at: 0.6, text: "Friedrichstraße, Berlin", side: "left" },
    ],
  },
  // ... diğer sahneler
  { type: "content", id: "menu" },        // scroll canvas değil, normal bölüm
  { type: "content", id: "chef" },
  { type: "content", id: "reservation" },
];
```

**Yeni müşteri için sahne fikirleri:**
| Mekan Türü | Sahneler |
|------------|---------|
| Restoran   | exterior → bar → dining → kitchen → private |
| Otel       | lobby → corridor → suite → spa → rooftop |
| Dükkan     | facade → entrance → shelves → fitting → counter |
| Kafe       | street → door → bar → seating → garden |

### Adım 6: Placeholder Frame'ler (M1 — geliştirme için)

`scripts/gen-placeholders.mjs` oluştur:

```js
import { createCanvas } from "canvas";
import { writeFileSync, mkdirSync } from "fs";
import { join } from "path";

const SEGMENTS = ["exterior", "bar", "dining", "kitchen", "private"];
const FRAME_COUNT = 30;

for (const seg of SEGMENTS) {
  const dir = `public/sequences/restaurant/${seg}`;
  mkdirSync(dir, { recursive: true });
  
  const frames = [];
  for (let i = 0; i < FRAME_COUNT; i++) {
    const canvas = createCanvas(1920, 1080);
    const ctx = canvas.getContext("2d");
    // Gradient arka plan çiz
    const grad = ctx.createLinearGradient(0, 0, 1920, 1080);
    grad.addColorStop(0, "#0a0805");
    grad.addColorStop(1, "#060402");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1920, 1080);
    // ... metin ekle
    
    const filename = `frame_${String(i).padStart(4, "0")}.webp`;
    writeFileSync(join(dir, filename), canvas.toBuffer("image/png"));
    frames.push(filename);
  }
  
  writeFileSync(join(dir, "manifest.json"), JSON.stringify({
    frames, width: 1920, height: 1080, fps: 30,
  }, null, 2));
}
```

```bash
npm install canvas  # sadece M1 için
node scripts/gen-placeholders.mjs
```

Bu komut `public/sequences/restaurant/*/` klasörlerini ve `manifest.json` dosyalarını oluşturur.
Geliştirme sırasında gerçek video olmadan site çalışabilir.

### Adım 7: Gerçek Video Üretimi (M2 — fal.ai)

#### Gereksinimler
1. `FAL_KEY` env değişkeni (`.env.local` dosyasına)
2. ffmpeg PATH'de yüklü (WebP dönüşümü için)

#### ffmpeg Kurulumu (Windows)
```powershell
winget install Gyan.FFmpeg
# Terminal kapat, yeniden aç
# Çalışmıyorsa PATH'e manuel ekle:
$env:Path += ";C:\Users\sirac\AppData\Local\Microsoft\WinGet\Packages\Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe\ffmpeg-8.1.1-full_build\bin"
```

#### Script Çalıştırma
```bash
# Draft mod — küçük boyut, hızlı (onay için)
$env:DRAFT='1'; npx tsx scripts/generate-walkthrough.ts

# Sonra beğenirsen tam kalite
npx tsx scripts/generate-walkthrough.ts
```

#### generate-walkthrough.ts İçinde Neler Olur?
1. Her segment için `fal-ai/nano-banana-pro` ile 1 adet **başlangıç görseli** üretilir
2. Önceki segmentin son frame'i → sonraki segmentin ilk frame'i olur (**SEAM pattern**)
3. `bytedance/seedance-2.0/image-to-video` ile görsel → video klibi üretilir
4. ffmpeg: MP4 → WebP frame'lerine bölünür
5. `manifest.json` yazılır

---

## Müşteri Değişkenleri: Ne Değiştirilmeli?

Yeni bir müşteri için değiştirmen gereken dosyalar ve alanlar:

### 1. Marka & Renk (`globals.css`)
```css
:root {
  --bg: #060402;     /* ← değiştir */
  --text: #f0ebe0;   /* ← değiştir */
  --accent: #c9a468; /* ← değiştir (marka rengi) */
}
```

### 2. Metin & Başlıklar (`app/page.tsx`)
```tsx
// Hero başlığı
<h1>Zenith</h1>              {/* ← müşteri adı */}
<p>Wo Geschmack auf Kunst trifft</p>  {/* ← slogan */}

// Footer
<p>Friedrichstraße 42, 10117 Berlin</p>  {/* ← adres */}
<p>18:00 – 23:00 Uhr</p>               {/* ← saatler */}
```

### 3. Sahneler ve Overlay Metinleri (`lib/scenes.ts`)
```ts
overlays: [
  { at: 0.0, text: "Müşteri Adı", side: "center" },
  { at: 0.6, text: "Konum Bilgisi", side: "left" },
]
```

### 4. fal.ai Prompt'ları (`scripts/generate-walkthrough.ts`)
Her segmentin `prompt` alanı sinematik kamera hareketini ve mekan özelliklerini tanımlar.
Bu en önemli kısım — müşterinin mekanını ve estetiğini buraya yaz.

### 5. Menü (`components/MenuSection.tsx`)
Kategoriler, yemek isimleri ve fiyatlar.

### 6. Chef/Hizmet Bölümü (`components/ChefSection.tsx`)
İsim, biyografi, ödüller.

### 7. Yasal Sayfalar (`app/impressum/page.tsx`, `app/datenschutz/page.tsx`)
Şirket adı, adres, e-posta, hosting bilgisi.

---

## Supabase Kurulumu (Rezervasyon — M4)

```sql
-- Supabase Dashboard → SQL Editor
CREATE TABLE reservations (
  id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name       text NOT NULL,
  email      text NOT NULL,
  date       date NOT NULL,
  guests     int  NOT NULL,
  message    text,
  created_at timestamptz DEFAULT now()
);

-- Sadece INSERT izni (güvenlik için)
ALTER TABLE reservations ENABLE ROW LEVEL SECURITY;
CREATE POLICY "anon insert only" ON reservations
  FOR INSERT TO anon WITH CHECK (true);
```

`.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJxxxxx
FAL_KEY=fal_xxxxx
```

---

## Deployment (Vercel)

```bash
# 1. GitHub'a push (sequences/ klasörü gitignore'da — push etme)
git add .
git commit -m "feat: zenith restaurant M1"
git push

# 2. Vercel'de environment variables ekle:
#    NEXT_PUBLIC_SUPABASE_URL
#    NEXT_PUBLIC_SUPABASE_ANON_KEY
#    (FAL_KEY sadece script için, Vercel'e gerekmez)

# 3. public/sequences/ klasörünü Vercel'e ayrıca yükle
#    → Vercel storage kullan veya bir CDN'e koy
#    → Ya da sequences klasörünü gitignore'dan çıkar (büyük dosyalar dikkat)
```

---

## Sık Karşılaşılan Sorunlar

| Sorun | Çözüm |
|-------|-------|
| `ffmpeg bulunamadı` | PATH'e ffmpeg bin klasörünü ekle (yukarıdaki komut) |
| `weight: ["300"]` TS hatası | Google Fonts tipi "300"ü kabul etmez, kaldır |
| Sahneler siyah görünüyor | `manifest.json` var mı? Frame yolları doğru mu? |
| Cookie banner kapanmıyor | localStorage'da `zenith-cookie-consent` key'ini kontrol et |
| Rezervasyon 500 hatası | Supabase env vars yüklü mü? Table mevcut mu? RLS açık mı? |
| `@react-three/fiber` hatası | **Kullanma** — React 19 ile çöküyor. CSS 3D veya ham Three.js kullan |

---

## Zaman Tahmini (Yeni Müşteri)

| Faz | İçerik | Süre |
|-----|--------|------|
| M1 | Kurulum + placeholder + tüm sayfalar | 2-3 saat |
| M2 | fal.ai video üretimi (5 segment) | 30-60 dk (API bekleme) |
| M3 | İçerik (menü, bio, görseller) | 1-2 saat |
| M4 | Supabase + deploy + domain | 1 saat |
| **Toplam** | | **5-7 saat** |

---

## Referans Projeler

| Proje | Repo | Özellik |
|-------|------|---------|
| Vektra Spatial | `C:\Users\sirac\Documents\projeler\siracai-emlak` | Canvas engine orijinali (emlak) |
| Zenith Restaurant | `C:\Users\sirac\Documents\projeler\zenith-restaurant` | Bu proje (restoran) |
