# WebGIS Pemetaan Area Rawan Banjir Kota Kediri

Aplikasi peta interaktif berbasis **Leaflet.js** untuk memvisualisasikan zonasi rawan banjir, permukiman terdampak (hasil analisis *buffer* & *overlay*), jaringan sungai/drainase, dan titik genangan historis BPBD Kota Kediri.

## Fitur Utama
- **Basemap Switcher**: OpenStreetMap dan Citra Satelit Esri World Imagery.
- **6 Layer Toggleable**: Zona Rawan Banjir, Batas Kecamatan (Joined BPBD), Permukiman Terdampak, Sungai Brantas & Anak Sungai, Jaringan Drainase, dan Titik Genangan.
- **Popup & Tooltip Interaktif**: Menampilkan luas terdampak (ha), estimasi KK, jumlah kejadian BPBD (2021-2025), dan tinggi genangan (cm).
- **Pencarian Lokasi**: Mendukung pencarian nama kecamatan, kawasan permukiman, atau lokasi genangan.
- **Desain Responsif**: Mendukung tampilan desktop dan perangkat mobile.

## Cara Menjalankan & Deploy Online
1. **Lokal**: Buka langsung file `source_code/index.html` di browser (data GeoJSON sudah dibundel di `js/data.js` sehingga bebas error CORS).
2. **GitHub Pages / Netlify**: Unggah isi folder `source_code/` ke repositori GitHub atau seret folder `source_code/` ke [Netlify Drop](https://app.netlify.com/drop) untuk mendapatkan URL publik aktif, lalu cantumkan URL tersebut di bawah ini:
   - **URL Live WebGIS**: `[Tempel URL GitHub Pages / Netlify setelah deploy]`
