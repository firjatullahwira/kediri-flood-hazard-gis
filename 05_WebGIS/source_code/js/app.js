// Inisialisasi Peta WebGIS Rawan Banjir Kota Kediri
const map = L.map("map", {
  center: [-7.818, 112.012],
  zoom: 13,
  zoomControl: true
});

// Basemaps gratis tanpa API key yang mendukung akses langsung file:// maupun hosting web
const esriStreet = L.tileLayer(
  "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",
  { maxZoom: 19, attribution: "Tiles &copy; Esri" }
).addTo(map);

const esriTopo = L.tileLayer(
  "https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}",
  { maxZoom: 19, attribution: "Tiles &copy; Esri" }
);

const esriSat = L.tileLayer(
  "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
  { maxZoom: 19, attribution: "Tiles &copy; Esri" }
);

L.control.layers(
  {
    "Peta Jalan (Esri Street)": esriStreet,
    "Peta Topografi (Esri Topo)": esriTopo,
    "Citra Satelit (Esri)": esriSat
  },
  null,
  { position: "topright", collapsed: false }
).addTo(map);

L.control.scale({ imperial: false, position: "bottomleft" }).addTo(map);

// Layer Groups
const searchableFeatures = [];

const layerZona = L.geoJSON(GIS_DATA.zona, {
  style: (f) => {
    const k = f.properties.kelas_rawan;
    const fill = k === "Tinggi" ? "#ef4444" : k === "Sedang" ? "#f59e0b" : "#86efac";
    return { color: "transparent", fillColor: fill, fillOpacity: 0.42 };
  },
  onEachFeature: (f, layer) => {
    layer.bindPopup(
      `<strong>Zona Rawan Banjir: ${f.properties.kelas_rawan}</strong><br>` +
      `Deskripsi: ${f.properties.deskripsi}<br>` +
      `Luas Wilayah: ${f.properties.luas_ha} ha`
    );
  }
}).addTo(map);

const layerKecamatan = L.geoJSON(GIS_DATA.kecamatan, {
  style: { color: "#1e293b", weight: 2, dashArray: "6,4", fillOpacity: 0.05 },
  onEachFeature: (f, layer) => {
    const p = f.properties;
    searchableFeatures.push({ name: `Kecamatan ${p.nama_kecamatan}`, layer });
    layer.bindTooltip(`Kec. ${p.nama_kecamatan}`, { sticky: true });
    layer.bindPopup(
      `<strong>Kecamatan ${p.nama_kecamatan}</strong> (Kode: ${p.kode_kec})<br>` +
      `Luas Spasial: ${p.luas_spasial_km2} km&sup2;<br>` +
      `Kejadian Banjir BPBD (2021-2025): <b>${p.total_banjir_2021_2025}</b> kali<br>` +
      `Titik Genangan (Spatial Join): <b>${p.jumlah_titik_genangan}</b> titik<br>` +
      `Kepadatan Titik: ${p.kepadatan_titik_per_km2} titik/km&sup2;`
    );
  }
}).addTo(map);

const layerOverlay = L.geoJSON(GIS_DATA.overlay, {
  style: (f) => ({
    color: "#881337",
    weight: 1.2,
    fillColor: f.properties.kelas_rawan.includes("Tinggi") ? "#e11d48" : "#fb7185",
    fillOpacity: 0.65
  }),
  onEachFeature: (f, layer) => {
    const p = f.properties;
    searchableFeatures.push({ name: p.nama_kawasan, layer });
    layer.bindPopup(
      `<strong>${p.nama_kawasan}</strong><br>` +
      `Kecamatan: ${p.nama_kecamatan}<br>` +
      `Tingkat Risiko: <b>${p.kelas_rawan}</b><br>` +
      `Luas Terdampak: <b>${p.luas_terdampak_ha} ha</b><br>` +
      `Estimasi Terpapar: ~${p.estimasi_kk} KK`
    );
  }
}).addTo(map);

const layerSungai = L.geoJSON(GIS_DATA.sungai, {
  style: (f) => ({
    color: "#1d4ed8",
    weight: f.properties.orde === 1 ? 4 : 2.2
  }),
  onEachFeature: (f, layer) => {
    const p = f.properties;
    layer.bindPopup(`<strong>${p.nama_sungai}</strong><br>Orde: ${p.orde} | Estimasi Lebar: ${p.lebar_m} m`);
  }
}).addTo(map);

const layerDrainase = L.geoJSON(GIS_DATA.drainase, {
  style: { color: "#0284c7", weight: 2, dashArray: "3,4" },
  onEachFeature: (f, layer) => {
    const p = f.properties;
    layer.bindPopup(`<strong>${p.nama_saluran}</strong><br>Tipe: ${p.tipe}<br>Kondisi: ${p.kondisi}`);
  }
}).addTo(map);

const layerTitik = L.geoJSON(GIS_DATA.titik, {
  pointToLayer: (f, latlng) => L.circleMarker(latlng, {
    radius: 7,
    fillColor: f.properties.kategori === "Tinggi" ? "#991b1b" : "#dc2626",
    color: "#ffffff",
    weight: 1.5,
    fillOpacity: 0.95
  }),
  onEachFeature: (f, layer) => {
    const p = f.properties;
    searchableFeatures.push({ name: p.lokasi, layer });
    layer.bindTooltip(p.lokasi);
    layer.bindPopup(
      `<strong>${p.lokasi}</strong><br>` +
      `Kecamatan: ${p.nama_kecamatan}<br>` +
      `Tahun Kejadian: ${p.tahun_kejadian}<br>` +
      `Tinggi Genangan: <b>${p.tinggi_genangan_cm} cm</b> (${p.kategori})`
    );
  }
}).addTo(map);

// Toggle Layer Checkboxes
const layerMap = {
  "chk-zona": layerZona,
  "chk-kec": layerKecamatan,
  "chk-overlay": layerOverlay,
  "chk-sungai": layerSungai,
  "chk-drainase": layerDrainase,
  "chk-titik": layerTitik
};

Object.entries(layerMap).forEach(([id, lyr]) => {
  const el = document.getElementById(id);
  if (el) {
    el.addEventListener("change", (e) => {
      if (e.target.checked) map.addLayer(lyr);
      else map.removeLayer(lyr);
    });
  }
});

// Search Functionality
function runSearch() {
  const q = document.getElementById("search-input").value.trim().toLowerCase();
  if (!q) return;
  const found = searchableFeatures.find((item) => item.name.toLowerCase().includes(q));
  if (found) {
    if (found.layer.getBounds) {
      map.fitBounds(found.layer.getBounds(), { maxZoom: 15 });
    } else if (found.layer.getLatLng) {
      map.setView(found.layer.getLatLng(), 15);
    }
    found.layer.openPopup();
  } else {
    alert("Lokasi tidak ditemukan. Coba kata kunci seperti: Mojoroto, Bandar Kidul, Pocanan, atau Ngronggo.");
  }
}

document.getElementById("search-btn").addEventListener("click", runSearch);
document.getElementById("search-input").addEventListener("keydown", (e) => {
  if (e.key === "Enter") runSearch();
});

// Mobile Sidebar Toggle
const sidebar = document.getElementById("sidebar");
document.getElementById("toggle-sidebar").addEventListener("click", () => {
  sidebar.classList.toggle("open");
});
