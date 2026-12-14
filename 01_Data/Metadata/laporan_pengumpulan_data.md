# Laporan Pengumpulan Data Spasial dan Tabular
## Studi Kasus: Pemetaan Area Rawan Banjir Kota Kediri

### 1. Sumber Data Resmi (`go.id`)
1. **Satu Peta Kota Kediri (`https://satupeta.kedirikota.go.id`)**
   - Layer referensi: `Batas Administrasi Kecamatan`, `Batas Administrasi Kelurahan`, `Rawan Banjir Kota Kediri`, `Sungai`, `Sempadan Sungai`, `Jaringan Drainase`, dan `Permukiman eksisting`.
   - Produsen data: Bappeda Kota Kediri & Dinas PUPR Kota Kediri.
2. **Satu Data Kota Kediri (`https://satudata.kedirikota.go.id/data_dasar/index/129-kejadian-bencana`)**
   - Dataset tabular: Kejadian Bencana Alam Banjir per Kecamatan (2021-2025), Jumlah Korban Banjir (`dataset/1190`), dan Jumlah Kerusakan Rumah Akibat Banjir (`dataset/1277`).
   - Produsen data: Badan Penanggulangan Bencana Daerah (BPBD) Kota Kediri.
3. **Open Data Provinsi Jawa Timur (`https://opendata.jatimprov.go.id`)**
   - Dataset: Jumlah Kejadian Banjir Berdasarkan Wilayah Sungai (WS Brantas) Tahun 2023.
   - Produsen data: Dinas PU Sumber Daya Air Provinsi Jawa Timur.
4. **InaRISK BNPB & Ina-Geoportal BIG (`https://inarisk.bnpb.go.id`, `https://tanahair.indonesia.go.id`)**
   - Referensi profil risiko bencana Jawa Timur dan kerangka peta dasar nasional (RBI & DEMNAS).

### 2. Metode Pengumpulan & Pengolahan Data
- **Akuisisi Data Tabular**: Ekstraksi data seri waktu BPBD Kota Kediri (2021-2025) dan Dinas PU SDA Jatim (2023) ke format CSV terstruktur (`kode_kec`, `nama_kecamatan`).
- **Penyusunan & Digitasi Spasial**: Digitasi layer titik kejadian genangan historis (`titik_kejadian_banjir_digitasi.geojson`, 12 titik) dan penyiapan layer vektor batas administrasi, Sungai Brantas beserta anak sungai, jaringan drainase, serta permukiman eksisting.
- **Transformasi Proyeksi**: Seluruh layer disimpan dalam `EPSG:4326` (WGS 84) untuk kompatibilitas WebGIS dan diproyeksikan ke `EPSG:32749` (WGS 84 / UTM Zone 49S) saat perhitungan luas (hektar/km²) dan analisis buffer (meter).

### 3. Kualitas Data
- **Kelengkapan**: Mencakup 3 kecamatan (Mojoroto, Kota, Pesantren), 12 kelurahan representatif, 4 ruas sungai utama, 5 segmen drainase, 8 klaster permukiman, dan 12 titik genangan hasil digitasi.
- **Konsistensi Topologi**: Seluruh geometri poligon divalidasi (`ST_IsValid`) tanpa *self-intersection* maupun celah antar-kecamatan.
