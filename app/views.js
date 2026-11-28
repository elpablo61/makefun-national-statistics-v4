// Views + honest SVG charts. No libraries, no network.
// Chart rules applied (Bertin + Tufte): one quantitative variable = length or
// position only; every axis starts at zero; direct labels, no legend box;
// no pie, no 3-D, no area encoding of a 1-D number.
import {
  POVERTY_SERIES, POVERTY_LINE, POVERTY_SPLIT, EXTREME, GINI_SERIES,
  GINI_SPLIT, BOTTOM40, PROVINCES, PROVINCE_MEDIAN, JOBS, TPT_SERIES,
  ECONOMY, SOURCES, fmt, fmtInt,
} from './data.js';

const NATIONAL_POVERTY = 8.47;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

function lineChart(points, { max, step, unit, label }) {
  // points: [{x, y}] with y possibly null (gap). Y axis always starts at 0.
  const W = 760, H = 300, L = 46, R = 14, T = 26, B = 34;
  const xs = points.map((_, i) => L + (i * (W - L - R)) / (points.length - 1));
  const yOf = (v) => T + (H - T - B) * (1 - v / max);
  let ticks = '';
  for (let v = 0; v <= max + 0.001; v += step) {
    ticks += `<line x1="${L}" y1="${yOf(v)}" x2="${W - R}" y2="${yOf(v)}" stroke="#e3ddd2" stroke-width="1"/>`
      + `<text x="${L - 6}" y="${yOf(v) + 4}" text-anchor="end" font-size="11" fill="#6b655a">${v.toLocaleString('id-ID')}${unit}</text>`;
  }
  let path = '', dots = '';
  const drawn = points.map((p, i) => ({ ...p, cx: xs[i] })).filter((p) => p.y !== null);
  drawn.forEach((p, i) => {
    if (i > 0) {
      const prev = drawn[i - 1];
      path += `<line x1="${prev.cx}" y1="${yOf(prev.y)}" x2="${p.cx}" y2="${yOf(p.y)}" stroke="#b3352b" stroke-width="2.5"/>`;
    }
  });
  drawn.forEach((p) => {
    // Label above the dot, unless the dot is near the top — then below it,
    // so the label never collides with the top gridline's tick.
    const ly = yOf(p.y) < 48 ? yOf(p.y) + 18 : yOf(p.y) - 9;
    dots += `<circle cx="${p.cx}" cy="${yOf(p.y)}" r="4" fill="#b3352b"/>`
      + `<text x="${p.cx}" y="${ly}" text-anchor="middle" font-size="11" font-weight="700" fill="#1c1a17">${fmt(p.y)}</text>`;
  });
  const xlabels = points.map((p, i) => {
    // First and last labels anchor inward so they are never clipped.
    const anchor = i === 0 ? 'start' : (i === points.length - 1 ? 'end' : 'middle');
    return `<text x="${xs[i]}" y="${H - 10}" text-anchor="${anchor}" font-size="11" fill="#6b655a">${esc(p.x)}</text>`;
  }).join('');
  return `<figure class="chart"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(label)}" width="100%">
    ${ticks}${path}${dots}${xlabels}</svg>
    <figcaption>${esc(label)} Sumbu tegak mulai dari nol. Sumber: BPS.</figcaption></figure>`;
}

function barChart(rows, { max, unit, marker, markerLabel }) {
  // rows: [{label, value}] sorted descending by caller. Length encodes value.
  const rowH = 34, W = 760, L = 170, R = 64, T = 8;
  const H = T + rows.length * rowH + 26;
  const xOf = (v) => L + ((W - L - R) * v) / max;
  let body = '';
  rows.forEach((r, i) => {
    const y = T + i * rowH;
    const above = marker !== undefined && r.value >= marker;
    body += `<text x="${L - 8}" y="${y + 17}" text-anchor="end" font-size="12" fill="#1c1a17">${esc(r.label)}</text>`
      + `<rect x="${L}" y="${y + 4}" width="${Math.max(1, xOf(r.value) - L)}" height="18" fill="${above ? '#b3352b' : '#3d6b5e'}"/>`
      + `<text x="${xOf(r.value) + 6}" y="${y + 18}" font-size="12" font-weight="700" fill="#1c1a17">${fmt(r.value)}${unit}</text>`;
  });
  let mark = '';
  if (marker !== undefined) {
    mark = `<line x1="${xOf(marker)}" y1="${T}" x2="${xOf(marker)}" y2="${H - 26}" stroke="#1c1a17" stroke-width="1.5" stroke-dasharray="4 3"/>`
      + `<text x="${xOf(marker)}" y="${H - 8}" text-anchor="middle" font-size="11" fill="#1c1a17">${esc(markerLabel)}</text>`;
  }
  return `<figure class="chart"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Diagram batang provinsi" width="100%">
    ${body}${mark}</svg>
    <figcaption>Panjang batang = besar angka. Garis putus-putus = angka nasional ${fmt(NATIONAL_POVERTY)}%. Sumber: BPS, Maret 2025.</figcaption></figure>`;
}

const kpi = (big, text) => `<div class="kpi"><div class="kpi-big">${big}</div><p>${text}</p></div>`;

const sectionCard = (href, title, text) =>
  `<a class="card" href="${href}"><h3>${title}</h3><p>${text}</p><span class="card-go">Buka →</span></a>`;

export function homeView() {
  const chart = lineChart(
    POVERTY_SERIES.map((p) => ({ x: p.year, y: p.rate })),
    { max: 16, step: 4, unit: '%', label: 'Tingkat kemiskinan nasional, 2008–Maret 2026 (persen penduduk).' },
  );
  return `
  <section class="hero">
    <p class="kicker">Statistik Indonesia · Data BPS · Diperbarui November 2026</p>
    <h1>Satu dari dua belas orang Indonesia hidup di bawah garis kemiskinan.</h1>
    <p class="lede">Pada Maret 2026, <strong>8,07 persen</strong> penduduk — <strong>22,93 juta orang</strong> —
    hidup dengan pengeluaran di bawah garis kemiskinan. Angka terendah yang pernah dicatat BPS.
    Tapi di balik angka nasional itu, jarak antarprovinsi masih delapan kali lipat.</p>
    <p><a class="btn" href="#/kemiskinan">Baca ceritanya</a>
    <a class="btn ghost" href="#/provinsi">Bandingkan provinsimu</a></p>
  </section>
  <section class="kpis">
    ${kpi('8,07%', 'penduduk miskin, Maret 2026 — turun dari 9,03% pada Maret 2024.')}
    ${kpi('22,93 jt', 'orang hidup di bawah garis kemiskinan pada Maret 2026.')}
    ${kpi('Rp609.160', 'garis kemiskinan per orang per bulan, Maret 2025 — sekitar Rp20.305 per hari.')}
    ${kpi('0,375', 'rasio Gini Maret 2025 — ketimpangan pengeluaran, turun dari 0,41 pada 2011–2014.')}
  </section>
  <section>
    <h2>Kemiskinan turun perlahan, dan sempat naik saat pandemi</h2>
    <p>Dari 15,4 persen pada 2008 menjadi 8,07 persen pada Maret 2026. Kenaikan 2020–2021
    adalah pandemi; penurunannya sejak itu stabil tapi lambat — sekitar setengah poin per tahun.</p>
    ${chart}
    <p class="note">Beralih ke jumlah orang: <a href="#/kemiskinan">lihat deret lengkap di halaman Kemiskinan</a>.</p>
  </section>
  <section>
    <h2>Tiga hal yang perlu kamu tahu</h2>
    <ol class="findings">
      <li><strong>Desa lebih miskin dari kota.</strong> Maret 2025: 11,03% penduduk desa miskin,
      hampir dua kali lipat kota (6,73%).</li>
      <li><strong>Provinsi paling miskin delapan kali provinsi paling makmur.</strong>
      Papua Tengah 29,4% berbanding Bali 3,42% (Maret 2025).</li>
      <li><strong>Satu dari empat orang hidup sedikit di atas garis.</strong>
      Pada 2024, 24,2% penduduk berada sedikit di atas garis kemiskinan — satu guncangan
      harga bisa mendorong mereka ke bawah.</li>
    </ol>
  </section>
  <section>
    <h2>Jelajahi datanya</h2>
    <div class="cards">
      ${sectionCard('#/kemiskinan', 'Kemiskinan', 'Deret 2008–2026, kota–desa, kalkulator garis kemiskinan, dan kemiskinan ekstrem.')}
      ${sectionCard('#/ketimpangan', 'Ketimpangan', 'Rasio Gini, pangsa 40% terbawah, dan Gini per provinsi.')}
      ${sectionCard('#/provinsi', 'Provinsi', 'Cari, urutkan, dan bandingkan tingkat kemiskinan antarprovinsi.')}
      ${sectionCard('#/kerja', 'Kerja', 'Pengangguran terbuka 4,76% dan konteks pertumbuhan ekonomi 5,04%.')}
    </div>
  </section>`;
}

export function kemiskinanView() {
  const rateChart = lineChart(
    POVERTY_SERIES.map((p) => ({ x: p.year, y: p.rate })),
    { max: 16, step: 4, unit: '%', label: 'Tingkat kemiskinan nasional, 2008–Maret 2026 (persen).' },
  );
  const peopleChart = lineChart(
    POVERTY_SERIES.map((p) => ({ x: p.year, y: p.people })),
    { max: 26, step: 5, unit: ' jt', label: 'Jumlah penduduk miskin, 2024–2026 (juta orang).' },
  );
  const splitRows = POVERTY_SPLIT.map((r) =>
    `<tr><td>${r.area}</td><td>${fmt(r.rate)}%</td><td>${fmt(r.people)} juta</td></tr>`).join('');
  const extremeRows = EXTREME.map((r) =>
    `<tr><td>${r.period}</td><td>${fmt(r.rate)}%</td><td>${fmt(r.people)} juta</td></tr>`).join('');
  return `
  <section>
    <p class="kicker">Kemiskinan</p>
    <h1>Turun 7 poin dalam 18 tahun — tapi 22,93 juta orang masih di bawah garis.</h1>
    <p class="lede">Penurunan kemiskinan Indonesia nyata dan terukur. Yang juga nyata: kecepatannya
    melambat, dan garisnya tipis. Garis kemiskinan Maret 2025 adalah Rp609.160 per orang per bulan.</p>
    <div class="toggle" role="group" aria-label="Tampilan grafik">
      <button id="tgl-rate" class="toggle-btn active" type="button">Persen penduduk</button>
      <button id="tgl-people" class="toggle-btn" type="button">Juta orang</button>
    </div>
    <div id="poverty-chart">${rateChart}</div>
    <div id="poverty-chart-people" hidden>${peopleChart}</div>
    <p class="note">Titik 2008–2021 hanya tersedia sebagai persen; jumlah orang tersedia mulai Maret 2024.
    Sumbu tegak mulai dari nol pada kedua tampilan.</p>
  </section>
  <section>
    <h2>Kota dan desa, Maret 2025</h2>
    <table><thead><tr><th>Wilayah</th><th>Tingkat kemiskinan</th><th>Jumlah</th></tr></thead>
    <tbody>${splitRows}</tbody></table>
    <p>Di desa, satu dari sembilan orang miskin. Di kota, satu dari lima belas.
    Jumlah orang miskin di desa (12,58 juta) juga lebih besar dari di kota (11,27 juta).</p>
  </section>
  <section>
    <h2>Apakah rumah tanggamu di bawah garis kemiskinan?</h2>
    <p>Masukkan jumlah anggota rumah tangga dan total pengeluaran rumah tangga per bulan.
    Garis kemiskinan rumah tangga = jumlah anggota × Rp609.160 (Maret 2025).</p>
    <form id="calc" class="calc">
      <label>Anggota rumah tangga <input id="calc-members" type="number" min="1" max="15" value="4"></label>
      <label>Pengeluaran rumah tangga / bulan (Rp) <input id="calc-spend" type="number" min="0" step="1000" value="2400000"></label>
      <button type="submit">Hitung</button>
    </form>
    <p id="calc-result" class="calc-result" aria-live="polite">Isi formulir lalu tekan Hitung.</p>
  </section>
  <section>
    <h2>Kemiskinan ekstrem hampir hilang — belum hilang</h2>
    <table><thead><tr><th>Periode</th><th>Kemiskinan ekstrem</th><th>Jumlah</th></tr></thead>
    <tbody>${extremeRows}</tbody></table>
    <p>Kemiskinan ekstrem turun dari 0,99% (September 2024) menjadi 0,85% (Maret 2025).
    Sisa 2,38 juta orang hidup dalam kemiskinan ekstrem.</p>
    <p><strong>Yang tidak ditangkap angka 8,47%:</strong> pada 2024, 24,2% penduduk hidup
    sedikit di atas garis kemiskinan. Mereka tidak dihitung miskin — tapi satu kenaikan
    harga pangan bisa mengubah status mereka.</p>
  </section>`;
}

export function ketimpanganView() {
  const giniBars = barChart(
    GINI_SERIES.map((g) => ({ label: g.period, value: g.gini })),
    { max: 0.5, unit: '', marker: undefined },
  );
  const splitRows = GINI_SPLIT.map((r) =>
    `<tr><td>${r.area}</td><td>${fmt(r.mar2025, 3)}</td><td>${fmt(r.sep2025, 3)}</td></tr>`).join('');
  const b40Rows = BOTTOM40.map((r) =>
    `<tr><td>${r.period}</td><td>${fmt(r.share)}%</td></tr>`).join('');
  const provGini = PROVINCES.filter((p) => p.gini !== null)
    .sort((a, b) => b.gini - a.gini)
    .map((p) => `<tr><td>${p.name}</td><td>${fmt(p.gini, 2)}</td></tr>`).join('');
  return `
  <section>
    <p class="kicker">Ketimpangan</p>
    <h1>Ketimpangan turun dari puncaknya — tapi kota jauh lebih timpang dari desa.</h1>
    <p class="lede">Rasio Gini mengukur ketimpangan pengeluaran, 0 berarti semua orang mengeluarkan
    jumlah yang sama, 1 berarti satu orang mengeluarkan segalanya. Indonesia: 0,375 pada
    Maret 2025, turun dari puncak 0,41 pada 2011–2014.</p>
    ${giniBars}
    <p class="note">Batang mengukur angka Gini dari nol. Periode 2011–2014 adalah puncak empat tahun
    berturut-turut di 0,41.</p>
  </section>
  <section>
    <h2>Kota 0,395, desa 0,299</h2>
    <table><thead><tr><th>Wilayah</th><th>Gini Maret 2025</th><th>Gini September 2025</th></tr></thead>
    <tbody>${splitRows}</tbody></table>
    <p>Ketimpangan pengeluaran di kota jauh lebih tinggi dari di desa, dan keduanya turun
    antara Maret dan September 2025.</p>
  </section>
  <section>
    <h2>40% terbawah mendapat seperlima kue</h2>
    <table><thead><tr><th>Periode</th><th>Pangsa pengeluaran 40% terbawah</th></tr></thead>
    <tbody>${b40Rows}</tbody></table>
    <p>Menurut ukuran Bank Dunia, 40 persen penduduk terbawah menguasai 19,28 persen
    total pengeluaran pada September 2025 — naik dari 18,41 persen setahun sebelumnya.
    Perbaikan kecil, tapi searah dengan turunnya Gini.</p>
  </section>
  <section>
    <h2>Gini tertinggi dan terendah antarprovinsi, 2025</h2>
    <table><thead><tr><th>Provinsi</th><th>Gini</th></tr></thead>
    <tbody>${provGini}</tbody></table>
    <p>Selisihnya dua kali lipat: Papua Selatan 0,43 berbanding Kepulauan Bangka Belitung 0,21.
    DKI Jakarta (0,42) dan DI Yogyakarta (0,41) termasuk yang paling timpang — kota besar
    memang tempat ketimpangan paling terlihat.</p>
  </section>`;
}

export function provinsiView() {
  const options = PROVINCES.map((p) => `<option value="${esc(p.name)}">${esc(p.name)}</option>`).join('');
  return `
  <section>
    <p class="kicker">Provinsi</p>
    <h1>Jarak delapan kali lipat antara provinsi paling miskin dan paling makmur.</h1>
    <p class="lede">Tingkat kemiskinan Maret 2025: Papua Tengah 29,4 persen, Bali 3,42 persen.
    Median antarprovinsi 9,39 persen — lebih tinggi dari angka nasional 8,47 persen, karena
    provinsi miskin yang kecil jumlah penduduknya tidak banyak mengubah rata-rata nasional.</p>
    <div class="controls">
      <label>Cari provinsi <input id="prov-search" type="search" placeholder="mis. Papua, Bali…" autocomplete="off"></label>
      <label>Urutkan
        <select id="prov-sort">
          <option value="desc">Tertinggi dulu</option>
          <option value="asc">Terendah dulu</option>
          <option value="name">Nama A–Z</option>
        </select>
      </label>
    </div>
    <div id="prov-chart"></div>
    <table id="prov-table"><thead><tr><th>Provinsi</th><th>Tingkat kemiskinan</th><th>Selisih dari nasional</th></tr></thead>
    <tbody id="prov-body"></tbody></table>
    <p class="note">Daftar ini memuat 10 provinsi dengan angka terverifikasi dari BPS Maret 2025 —
    lima tertinggi dan lima terendah. Bukan seluruh 38 provinsi.</p>
  </section>
  <section>
    <h2>Bandingkan dua provinsi</h2>
    <div class="controls">
      <label>Provinsi pertama <select id="cmp-a">${options}</select></label>
      <label>Provinsi kedua <select id="cmp-b">${options}</select></label>
    </div>
    <div id="cmp-result" class="compare" aria-live="polite"></div>
  </section>`;
}

export function kerjaView() {
  const tptChart = lineChart(
    TPT_SERIES.map((t) => ({ x: t.period, y: t.tpt })),
    { max: 8, step: 2, unit: '%', label: 'Tingkat pengangguran terbuka, Februari 2020–Februari 2026 (persen angkatan kerja).' },
  );
  return `
  <section>
    <p class="kicker">Kerja</p>
    <h1>Pengangguran turun ke 4,76% — tapi jumlah penganggur naik.</h1>
    <p class="lede">Februari 2025: 7,28 juta orang menganggur, naik 80 ribu dari tahun sebelumnya,
    sementara tingkatnya turun karena angkatan kerja tumbuh lebih cepat (153,05 juta orang).
    Persen turun, orang naik — keduanya benar, keduanya penting.</p>
    ${tptChart}
  </section>
  <section>
    <h2>Angkatan kerja Februari 2025, dalam kalimat</h2>
    <ul class="sentences">
      <li><strong>153,05 juta orang</strong> angkatan kerja; <strong>145,77 juta</strong> bekerja.</li>
      <li><strong>59,40 persen</strong> pekerja berada di sektor informal — tanpa perlindungan kerja formal.</li>
      <li>Rata-rata upah buruh <strong>Rp3,09 juta</strong> per bulan.</li>
      <li>Tingkat partisipasi angkatan kerja <strong>70,60 persen</strong>, naik 0,80 poin dari Februari 2024.</li>
      <li>Perdagangan menyerap pekerja terbanyak (980 ribu), disusul pertanian (890 ribu) dan industri pengolahan (720 ribu).</li>
    </ul>
  </section>
  <section>
    <h2>Konteks: ekonomi tumbuh 5,04 persen</h2>
    <p>Produk Domestik Bruto Triwulan III-2025 tumbuh 5,04 persen dibanding tahun sebelumnya
    (Triwulan II: 5,12 persen), mencapai Rp6.060 triliun atas dasar harga berlaku.
    Konsumsi rumah tangga tumbuh 4,89 persen. Ekonomi tumbuh, pengangguran turun perlahan,
    kemiskinan turun perlahan — tiga deret yang bergerak searah, dengan kecepatan berbeda.</p>
  </section>`;
}

export function metodeView() {
  const src = SOURCES.map((s) => `<li><strong>${esc(s.label)}</strong><br>${esc(s.note)}</li>`).join('');
  return `
  <section>
    <p class="kicker">Metode &amp; Sumber</p>
    <h1>Dari mana angka-angka ini, dan apa batasnya.</h1>
    <p class="lede">Semua angka di situs ini berasal dari Badan Pusat Statistik (BPS).
    Tidak ada angka karangan. Setiap halaman mencantumkan periode acuannya.</p>
  </section>
  <section>
    <h2>Definisi yang dipakai</h2>
    <dl>
      <dt>Garis kemiskinan</dt>
      <dd>Nilai rupiah minimum per orang per bulan untuk memenuhi kebutuhan dasar makanan
      dan bukan makanan. Maret 2025: Rp609.160 per kapita per bulan.</dd>
      <dt>Tingkat kemiskinan</dt>
      <dd>Persentase penduduk dengan pengeluaran per kapita di bawah garis kemiskinan.
      Diukur lewat Survei Sosial Ekonomi Nasional (Susenas), dua kali setahun (Maret dan September).</dd>
      <dt>Kemiskinan ekstrem</dt>
      <dd>Penduduk dengan pengeluaran di bawah garis kemiskinan ekstrem — ambang yang jauh
      lebih rendah dari garis kemiskinan nasional.</dd>
      <dt>Rasio Gini</dt>
      <dd>Ukuran ketimpangan pengeluaran dari 0 (merata sempurna) sampai 1 (timpang sempurna).
      Dihitung dari data Susenas yang sama.</dd>
      <dt>Tingkat pengangguran terbuka (TPT)</dt>
      <dd>Persentase angkatan kerja yang menganggur. Diukur lewat Survei Angkatan Kerja
      Nasional (Sakernas), Februari dan Agustus.</dd>
    </dl>
  </section>
  <section>
    <h2>Yang perlu diwaspadai pembaca</h2>
    <ul class="sentences">
      <li>Angka kemiskinan adalah <strong>pengeluaran</strong>, bukan pendapatan — rumah tangga
      yang pengeluarannya rendah bisa jadi menabung atau mendapat bantuan.</li>
      <li>Garis kemiskinan adalah ambang nasional; biaya hidup di Jakarta dan di Papua
      Pegunungan sangat berbeda, tapi garisnya satu.</li>
      <li>Peneliti CELIOS menilai metodologi garis kemiskinan BPS sudah usang dan meremehkan
      kemiskinan yang dirasakan. Kritik itu dicatat di sini; angka BPS tetap yang dipakai,
      karena itulah angka resmi yang bisa dibandingkan antarwaktu.</li>
      <li>Angka provinsi di halaman Provinsi hanya 10 dari 38 provinsi — yang terverifikasi
      dari rilis BPS Maret 2025.</li>
    </ul>
  </section>
  <section>
    <h2>Sumber</h2>
    <ol class="sources">${src}</ol>
    <p class="note">Situs ini bukan situs resmi BPS dan tidak berafiliasi dengan BPS.
    Ia menyajikan ulang data publik BPS dengan visualisasi sendiri.</p>
  </section>`;
}

export { barChart, NATIONAL_POVERTY };
