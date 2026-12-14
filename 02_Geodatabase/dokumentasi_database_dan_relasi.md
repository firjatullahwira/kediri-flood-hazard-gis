# Dokumentasi Struktur Geodatabase dan Relationship
## Basis Data: `sig_banjir_kediri.gpkg` (GeoPackage) & Skema PostGIS

### 1. Daftar Layer & Tabel Utama
| Nama Tabel / Layer | Tipe Geometri | CRS | Primary Key | Keterangan |
| :--- | :--- | :--- | :--- | :--- |
| `admin_kecamatan_joined` | MultiPolygon | EPSG:4326 | `kode_kec` | Batas 3 kecamatan + atribut BPBD |
| `admin_kelurahan_joined` | Polygon | EPSG:4326 | `kode_kel` | 12 kelurahan representatif + hasil spatial join |
| `sungai_brantas` | LineString | EPSG:4326 | `id_sungai` | Sungai Brantas dan 3 anak sungai utama |
| `jaringan_drainase` | LineString | EPSG:4326 | `id_drain` | Jaringan drainase primer/sekunder PUPR |
| `permukiman_eksisting` | Polygon | EPSG:4326 | `id_perm` | 8 klaster permukiman padat Kota Kediri |
| `titik_genangan_digitasi` | Point | EPSG:4326 | `id_titik` | 12 titik genangan hasil digitasi |
| `zona_rawan_banjir` | MultiPolygon | EPSG:4326 | `kelas_rawan` | Zonasi Tinggi, Sedang, Rendah |
| `permukiman_terdampak_overlay` | Polygon | EPSG:4326 | `id_perm` | Hasil overlay permukiman x zona rawan |

### 2. Relasi Antar Tabel (Relationship)
- **One-to-One / One-to-Many (Attribute Join)**: `admin_kecamatan.kode_kec` -> `bpbd_rekap_banjir.kode_kec`. Menghubungkan geometri batas kecamatan dengan data kejadian banjir resmi BPBD Kota Kediri tahun 2021-2025.
- **Spatial Relationship (`ST_Within` / `ST_Intersects`)**:
  - `titik_genangan_banjir.geom` berada di dalam (`ST_Within`) `admin_kecamatan.geom` dan `admin_kelurahan.geom` untuk agregasi jumlah titik genangan serta kepadatan per km².
  - `permukiman_eksisting.geom` berpotongan (`ST_Intersects`) dengan `zona_rawan_banjir.geom` untuk menghitung luas permukiman terdampak (hektar) menggunakan proyeksi UTM Zone 49S (`EPSG:32749`).
