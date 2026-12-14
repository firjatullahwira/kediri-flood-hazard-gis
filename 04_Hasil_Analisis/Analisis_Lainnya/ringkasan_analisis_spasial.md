# Ringkasan Dokumentasi Analisis Spasial (Geoprocessing)
## Studi Kasus: Pemetaan Area Rawan Banjir Kota Kediri

### 1. Buffer Analysis (Zona Sempadan Sungai)
- **Parameter**: Jarak 50 meter (Sempadan Kritis / Risiko Sangat Tinggi) dan 100 meter (Zona Luapan / Risiko Tinggi) diukur pada proyeksi metrik `EPSG:32749` (UTM Zone 49S) dari Sungai Brantas, Kali Kedak, Kali Bruno, dan Kali Kresek, serta zona transisi 100-300 m (Sedang).
- **Hasil**:
  - Zona Rawan Banjir **Tinggi** (<= 100 m): **452,00 ha**
  - Zona Rawan Banjir **Sedang** (100 - 300 m): **893,75 ha**
  - Zona Rawan Banjir **Rendah** (> 300 m): **6.998,82 ha**
- **Interpretasi**: Koridor bantaran Sungai Brantas serta muara anak sungai (Kali Kedak di Mojoroto dan Kali Kresek di Kota/Pesantren) membentuk sabuk risiko tertinggi seluas 452 ha.

### 2. Overlay Analysis (Intersect Permukiman vs Zona Rawan Banjir)
- **Parameter**: Operasi `Intersection` antara layer `permukiman_eksisting` (8 klaster) dengan zona rawan banjir Tinggi (<=100 m) dan Sedang (100-300 m).
- **Hasil**: Total luas permukiman terdampak mencapai **443,07 ha**, dengan paparan terluas pada:
  - Permukiman Tosaren - Pesantren: 34,98 ha (Tinggi) + 69,96 ha (Sedang)
  - Permukiman Bandar Lor (Mojoroto): 31,69 ha (Tinggi) + 66,32 ha (Sedang)
  - Permukiman Bandar Kidul (Mojoroto): 29,78 ha (Tinggi) + 56,06 ha (Sedang)
  - Permukiman Ngronggo - Manisrenggo (Kota): 17,28 ha (Tinggi) + 56,41 ha (Sedang)
  - Permukiman Pocanan - Setonopande (Kota): 11,40 ha (Tinggi) + 28,52 ha (Sedang)
- **Interpretasi**: Permukiman padat di bantaran barat Brantas (Bandar Kidul, Bandar Lor) dan pusat Kota Kediri (Pocanan, Ngronggo) memiliki irisan langsung dengan zona luapan sungai.

### 3. Spatial Join & Analisis Kepadatan Titik Genangan
- **Parameter**: Agregasi spasial (`ST_Within`) 12 titik genangan historis terhadap batas kecamatan dan perhitungan kepadatan per km².
- **Hasil**:
  - **Kecamatan Mojoroto**: 6 titik genangan (kepadatan 0,158 titik/km²), konsisten dengan 8 kejadian banjir BPBD (2021-2025).
  - **Kecamatan Kota**: 5 titik genangan (kepadatan tertinggi 0,239 titik/km² karena luas wilayah lebih padat/kompak 20,91 km²), konsisten dengan lonjakan 3 kejadian banjir pada 2025.
  - **Kecamatan Pesantren**: 1 titik genangan (kepadatan 0,041 titik/km²), 1 kejadian banjir BPBD (2021-2025).
- **Jawaban Studi Kasus**: Prioritas mitigasi struktural (normalisasi drainase dan tanggul sempadan) harus difokuskan pada bantaran Sungai Brantas di **Bandar Kidul - Bandar Lor (Mojoroto)** serta kawasan padat perkotaan **Pocanan - Ngronggo (Kecamatan Kota)**.
