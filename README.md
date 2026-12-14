# Kediri Flood Hazard GIS & WebGIS

[https://img.shields.io/badge/QGIS-3.x-589632?logo=qgis&logoColor=white]
[https://img.shields.io/badge/PostgreSQL-PostGIS-336791?logo=postgresql&logoColor=white]
[https://img.shields.io/badge/WebGIS-Leaflet.js-199900?logo=leaflet&logoColor=white]
[https://img.shields.io/badge/CRS-EPSG%3A32749-blue]

Spatial analysis, PostGIS geodatabase modeling, cartographic layout, and interactive Leaflet WebGIS for **flood hazard mapping in Kediri City, East Java, Indonesia**, built using official Indonesian government (`go.id`) open data.

- **Author:** Firjatullah Wira Aptanta (`3125600009`)
- **Repository:** [firjatullah/kediri-flood-hazard-gis](https://github.com/firjatullah/kediri-flood-hazard-gis)
- **Live WebGIS:** [View Interactive Map](file:///C:/Users/LENOVO%20LOQ/Documents/3125600009_Firjatullah%20Wira%20Aptanta_TugasAkhir_SIG_Kediri_Banjir/05_WebGIS/source_code/index.html) *(enable GitHub Pages on `main / (root)`)*

---

## Map & WebGIS Preview

| Flood Hazard Layout Map (300 DPI) | Interactive WebGIS Interface |
| :---: | :---: |
| [03_Layout_Peta/Layout_PetaUtama.png] | [05_WebGIS/screenshot/webgis_desktop.png] |

---

## Key Spatial Analysis Results (`EPSG:32749`)

| Spatial Metric | Value | Notes |
| :--- | :---: | :--- |
| High Hazard Zone (`<= 100 m`) | **447.28 ha** | Critical riparian corridor along Brantas River & tributaries |
| Moderate Hazard Zone (`100–300 m`) | **886.08 ha** | Secondary runoff buffer zone |
| Low Hazard Zone (`> 300 m`) | **6,792.35 ha** | Outside riverine flood buffer |
| Affected Settlements (*Intersect*) | **414.61 ha** | Mojoroto (`210.09 ha`), Pesantren (`113.47 ha`), Kota (`91.05 ha`) |
| BPBD Flood Events (2021–2025) | **12 Cases** | **142 affected residents** recorded in 2025 |

---

## Repository Structure

```text
├── 01_Data/             # Raw & processed GeoJSON layers, CSV statistics, and spatial metadata
├── 02_Geodatabase/      # PostGIS SQL dump, SQLite (.db), GeoPackage (.gpkg), and query output
├── 03_Layout_Peta/      # Main cartographic map & 3 thematic analysis maps (Buffer, Overlay, Density)
├── 04_Hasil_Analisis/   # Geoprocessing GeoJSON outputs and CSV summary tables
├── 05_WebGIS/           # Standalone Leaflet.js WebGIS (index.html) and desktop/mobile screenshots
├── 06_Laporan/          # Final academic report (.docx and .pdf)
└── 07_Project_QGIS/     # QGIS project file (.qgz)
