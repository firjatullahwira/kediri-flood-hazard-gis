-- =============================================================================
-- SKRIP GEODATABASE POSTGIS: PEMETAAN AREA RAWAN BANJIR KOTA KEDIRI
-- Sistem Koordinat: EPSG:4326 (Penyimpanan) & EPSG:32749 (Analisis Metrik)
-- =============================================================================

CREATE EXTENSION IF NOT EXISTS postgis;

-- 1. STRUKTUR TABEL TERORGANISIR
CREATE TABLE admin_kecamatan (
    kode_kec VARCHAR(10) PRIMARY KEY,
    nama_kecamatan VARCHAR(50) NOT NULL UNIQUE,
    luas_resmi_km2 NUMERIC(8,2),
    jumlah_kelurahan INT,
    geom GEOMETRY(MultiPolygon, 4326)
);

CREATE TABLE bpbd_rekap_banjir (
    id_rekap SERIAL PRIMARY KEY,
    kode_kec VARCHAR(10) REFERENCES admin_kecamatan(kode_kec),
    nama_kecamatan VARCHAR(50),
    kejadian_banjir_2021 INT DEFAULT 0,
    kejadian_banjir_2022 INT DEFAULT 0,
    kejadian_banjir_2023 INT DEFAULT 0,
    kejadian_banjir_2024 INT DEFAULT 0,
    kejadian_banjir_2025 INT DEFAULT 0,
    total_banjir_2021_2025 INT DEFAULT 0,
    kejadian_longsor_2021_2025 INT DEFAULT 0,
    sumber_data TEXT
);

CREATE TABLE sungai_brantas (
    id_sungai VARCHAR(10) PRIMARY KEY,
    nama_sungai VARCHAR(100) NOT NULL,
    orde INT,
    lebar_m NUMERIC(6,2),
    geom GEOMETRY(LineString, 4326)
);

CREATE TABLE permukiman_eksisting (
    id_perm VARCHAR(10) PRIMARY KEY,
    nama_kawasan VARCHAR(100) NOT NULL,
    nama_kecamatan VARCHAR(50),
    estimasi_kk INT,
    geom GEOMETRY(Polygon, 4326)
);

CREATE TABLE titik_genangan_banjir (
    id_titik VARCHAR(10) PRIMARY KEY,
    lokasi VARCHAR(120) NOT NULL,
    nama_kecamatan VARCHAR(50),
    tahun_kejadian INT,
    tinggi_genangan_cm INT,
    kategori VARCHAR(20),
    geom GEOMETRY(Point, 4326)
);

CREATE TABLE zona_rawan_banjir (
    id_zona SERIAL PRIMARY KEY,
    kelas_rawan VARCHAR(20) NOT NULL,
    deskripsi TEXT,
    geom GEOMETRY(MultiPolygon, 4326)
);

-- Spatial Index (GiST)
CREATE INDEX idx_kec_geom ON admin_kecamatan USING GIST (geom);
CREATE INDEX idx_sungai_geom ON sungai_brantas USING GIST (geom);
CREATE INDEX idx_perm_geom ON permukiman_eksisting USING GIST (geom);
CREATE INDEX idx_titik_geom ON titik_genangan_banjir USING GIST (geom);
CREATE INDEX idx_zona_geom ON zona_rawan_banjir USING GIST (geom);

-- 2. VALIDASI TOPOLOGI GEOMETRI
SELECT 'admin_kecamatan' AS layer, COUNT(*) AS invalid_count
FROM admin_kecamatan WHERE NOT ST_IsValid(geom)
UNION ALL
SELECT 'permukiman_eksisting', COUNT(*)
FROM permukiman_eksisting WHERE NOT ST_IsValid(geom);

-- Perbaikan otomatis jika terdapat self-intersection
UPDATE permukiman_eksisting SET geom = ST_MakeValid(geom) WHERE NOT ST_IsValid(geom);

-- 3. IMPLEMENTASI TABLE JOIN 1: ATTRIBUTE JOIN
-- Menggabungkan batas administrasi kecamatan dengan data kejadian banjir BPBD Kota Kediri
CREATE OR REPLACE VIEW v_kecamatan_banjir_attr AS
SELECT
    k.kode_kec,
    k.nama_kecamatan,
    k.luas_resmi_km2,
    b.kejadian_banjir_2021,
    b.kejadian_banjir_2022,
    b.kejadian_banjir_2025,
    b.total_banjir_2021_2025,
    k.geom
FROM admin_kecamatan k
LEFT JOIN bpbd_rekap_banjir b
    ON k.kode_kec = b.kode_kec;

-- 4. IMPLEMENTASI TABLE JOIN 2: SPATIAL JOIN
-- Menghitung jumlah titik genangan historis di dalam setiap kecamatan (ST_Within)
CREATE OR REPLACE VIEW v_kecamatan_spatial_join AS
SELECT
    k.kode_kec,
    k.nama_kecamatan,
    COUNT(t.id_titik) AS jumlah_titik_genangan,
    ROUND(AVG(t.tinggi_genangan_cm), 1) AS rata_tinggi_genangan_cm,
    ROUND((COUNT(t.id_titik)::NUMERIC / (ST_Area(ST_Transform(k.geom, 32749)) / 1000000.0)), 3) AS kepadatan_titik_per_km2
FROM admin_kecamatan k
LEFT JOIN titik_genangan_banjir t
    ON ST_Within(t.geom, k.geom)
GROUP BY k.kode_kec, k.nama_kecamatan, k.geom;

-- 5. QUERY SPASIAL ANALISIS DATA (INTERSECTION & LUAS TERDAMPAK)
-- Menghitung luas area permukiman (hektar) yang beririsan dengan zona rawan banjir Tinggi & Sedang
SELECT
    p.id_perm,
    p.nama_kawasan,
    p.nama_kecamatan,
    z.kelas_rawan,
    p.estimasi_kk,
    ROUND((ST_Area(ST_Intersection(ST_Transform(p.geom, 32749), ST_Transform(z.geom, 32749))) / 10000.0)::NUMERIC, 2) AS luas_terdampak_ha
FROM permukiman_eksisting p
JOIN zona_rawan_banjir z
    ON ST_Intersects(p.geom, z.geom)
WHERE z.kelas_rawan IN ('Tinggi', 'Sedang')
ORDER BY luas_terdampak_ha DESC;
