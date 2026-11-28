// Data: semua angka dari Badan Pusat Statistik (BPS), Berita Resmi Statistik.
// Periode acuan dicantumkan di tiap angka. Tidak ada angka karangan.
export const SOURCES = [
  { label: 'BPS — Profil Kemiskinan di Indonesia, Maret 2025 (BRS 25 Juli 2025)', note: 'Tingkat kemiskinan 8,47%, 23,85 juta orang, garis kemiskinan Rp609.160/kapita/bulan.' },
  { label: 'BPS — Profil Kemiskinan di Indonesia, Maret 2026 (BRS 5 Agustus 2026)', note: 'Tingkat kemiskinan 8,07%, 22,93 juta orang.' },
  { label: 'BPS — Tingkat Ketimpangan Pengeluaran Penduduk Indonesia, September 2025 (BRS No. 20/02/Th. XXIX, 5 Februari 2026)', note: 'Gini ratio 0,363 (Sep 2025); 0,375 (Mar 2025); 0,381 (Sep 2024).' },
  { label: 'BPS — Keadaan Ketenagakerjaan Indonesia, Februari 2025 (BRS No. 44/05/Th. XXVIII, 5 Mei 2025)', note: 'TPT 4,76%, 7,28 juta penganggur, angkatan kerja 153,05 juta orang.' },
  { label: 'BPS — Pertumbuhan Ekonomi Indonesia Triwulan III-2025 (BRS No. 102/11/Th. XXVIII, 5 November 2025)', note: 'Ekonomi tumbuh 5,04% (yoy); PDB Rp6.060,0 triliun atas dasar harga berlaku.' },
  { label: 'BPS via Profil Kesehatan Indonesia (ARC Institute)', note: 'Angka kemiskinan dan Gini per provinsi, Maret 2025; deret 2008–2025.' },
];

// Deret tingkat kemiskinan nasional (persen). Maret 2026 adalah angka terbaru.
export const POVERTY_SERIES = [
  { year: '2008', rate: 15.4, people: null },
  { year: '2019', rate: 9.41, people: null },
  { year: '2020', rate: 9.78, people: null },
  { year: '2021', rate: 10.1, people: null },
  { year: 'Mar 2024', rate: 9.03, people: null },
  { year: 'Sep 2024', rate: 8.57, people: 24.06 },
  { year: 'Mar 2025', rate: 8.47, people: 23.85 },
  { year: 'Sep 2025', rate: 8.25, people: 23.36 },
  { year: 'Mar 2026', rate: 8.07, people: 22.93 },
];

// Garis kemiskinan Maret 2025 (Rp per kapita per bulan).
export const POVERTY_LINE = 609160;

export const POVERTY_SPLIT = [
  { area: 'Perkotaan', rate: 6.73, people: 11.27 },
  { area: 'Perdesaan', rate: 11.03, people: 12.58 },
  { area: 'Nasional', rate: 8.47, people: 23.85 },
];

// Kemiskinan ekstrem: persen dan juta orang.
export const EXTREME = [
  { period: 'Sep 2024', rate: 0.99, people: 2.78 },
  { period: 'Mar 2025', rate: 0.85, people: 2.38 },
];

// Gini ratio (0 = merata sempurna, 1 = timpang sempurna).
export const GINI_SERIES = [
  { period: '2008', gini: 0.35 },
  { period: '2011–2014', gini: 0.41 },
  { period: 'Sep 2024', gini: 0.381 },
  { period: 'Mar 2025', gini: 0.375 },
  { period: 'Sep 2025', gini: 0.363 },
];

export const GINI_SPLIT = [
  { area: 'Perkotaan', mar2025: 0.395, sep2025: 0.383 },
  { area: 'Perdesaan', mar2025: 0.299, sep2025: 0.295 },
  { area: 'Nasional', mar2025: 0.375, sep2025: 0.363 },
];

// Pangsa pengeluaran kelompok 40% terbawah (persen). Ukuran ketimpangan Bank Dunia.
export const BOTTOM40 = [
  { period: 'Sep 2024', share: 18.41 },
  { period: 'Mar 2025', share: 18.65 },
  { period: 'Sep 2025', share: 19.28 },
];

// Tingkat kemiskinan per provinsi, Maret 2025 (persen). 10 provinsi terverifikasi.
export const PROVINCES = [
  { name: 'Papua Tengah', rate: 29.4, gini: null },
  { name: 'Papua Pegunungan', rate: 27.2, gini: null },
  { name: 'Papua Barat', rate: 19.6, gini: null },
  { name: 'Papua Selatan', rate: 19.3, gini: 0.43 },
  { name: 'Papua', rate: 17.8, gini: 0.4 },
  { name: 'Bangka Belitung', rate: 4.77, gini: 0.21 },
  { name: 'Kepulauan Riau', rate: 4.26, gini: null },
  { name: 'DKI Jakarta', rate: 4.03, gini: 0.42 },
  { name: 'Kalimantan Selatan', rate: 3.73, gini: null },
  { name: 'Bali', rate: 3.42, gini: null },
];

export const PROVINCE_MEDIAN = 9.39;

// Ketenagakerjaan, Februari 2025 (Sakernas).
export const JOBS = {
  tpt: 4.76, unemployed: 7.28, labourForce: 153.05, employed: 145.77,
  informalShare: 59.4, avgWage: 3.09, tpak: 70.6,
};
export const TPT_SERIES = [
  { period: 'Feb 2020', tpt: 4.94 },
  { period: 'Feb 2021', tpt: 6.26 },
  { period: 'Feb 2023', tpt: 5.45 },
  { period: 'Feb 2024', tpt: 4.82 },
  { period: 'Feb 2025', tpt: 4.76 },
  { period: 'Feb 2026', tpt: 4.68 },
];

// Konteks ekonomi.
export const ECONOMY = {
  gdpGrowthQ3: 5.04, gdpGrowthQ2: 5.12, gdpNominal: 6060, householdConsumption: 4.89,
};

export const fmt = (n, d = 2) =>
  n.toLocaleString('id-ID', { minimumFractionDigits: d, maximumFractionDigits: d });
export const fmtInt = (n) => n.toLocaleString('id-ID');
