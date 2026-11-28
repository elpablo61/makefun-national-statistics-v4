// Router + bindings. Hash routes: #/ #/kemiskinan #/ketimpangan #/provinsi #/kerja #/metode
import { homeView, kemiskinanView, ketimpanganView, provinsiView, kerjaView, metodeView, barChart, NATIONAL_POVERTY } from './views.js';
import { PROVINCES, PROVINCE_MEDIAN, POVERTY_LINE, fmt, fmtInt } from './data.js';

const ROUTES = {
  '': homeView,
  kemiskinan: kemiskinanView,
  ketimpangan: ketimpanganView,
  provinsi: provinsiView,
  kerja: kerjaView,
  metode: metodeView,
};

const app = document.getElementById('app');

function route() {
  const name = location.hash.replace(/^#\/?/, '').split('/')[0];
  const view = ROUTES[name] || homeView;
  app.innerHTML = view();
  document.querySelectorAll('nav a').forEach((a) => {
    const href = a.getAttribute('href') || '';
    const r = href.replace(/^#\/?/, '');
    a.classList.toggle('active', r === name || (r === '' && name === ''));
    if (r === name || (r === '' && name === '')) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  if (name === 'kemiskinan') bindKemiskinan();
  if (name === 'provinsi') bindProvinsi();
  window.scrollTo(0, 0);
}

function bindKemiskinan() {
  const rateBtn = document.getElementById('tgl-rate');
  const peopleBtn = document.getElementById('tgl-people');
  const rateChart = document.getElementById('poverty-chart');
  const peopleChart = document.getElementById('poverty-chart-people');
  const show = (which) => {
    const rate = which === 'rate';
    rateChart.hidden = !rate;
    peopleChart.hidden = rate;
    rateBtn.classList.toggle('active', rate);
    peopleBtn.classList.toggle('active', !rate);
  };
  rateBtn.addEventListener('click', () => show('rate'));
  peopleBtn.addEventListener('click', () => show('people'));

  const form = document.getElementById('calc');
  const result = document.getElementById('calc-result');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const members = Math.max(1, Math.min(15, Number(document.getElementById('calc-members').value) || 1));
    const spend = Math.max(0, Number(document.getElementById('calc-spend').value) || 0);
    const perCapita = Math.round(spend / members);
    const line = members * POVERTY_LINE;
    const below = spend < line;
    result.innerHTML = below
      ? `Pengeluaran per orang Rp${fmtInt(perCapita)} — <strong>di bawah</strong> garis kemiskinan Rp${fmtInt(POVERTY_LINE)} per orang. Garis untuk ${members} orang adalah Rp${fmtInt(line)} per bulan; pengeluaranmu Rp${fmtInt(spend)}.`
      : `Pengeluaran per orang Rp${fmtInt(perCapita)} — <strong>di atas</strong> garis kemiskinan Rp${fmtInt(POVERTY_LINE)} per orang. Garis untuk ${members} orang adalah Rp${fmtInt(line)} per bulan; pengeluaranmu Rp${fmtInt(spend)}.`;
    result.classList.toggle('below', below);
    result.classList.toggle('above', !below);
  });
}

function bindProvinsi() {
  const search = document.getElementById('prov-search');
  const sort = document.getElementById('prov-sort');
  const body = document.getElementById('prov-body');
  const chartBox = document.getElementById('prov-chart');
  const cmpA = document.getElementById('cmp-a');
  const cmpB = document.getElementById('cmp-b');
  const cmpResult = document.getElementById('cmp-result');

  const diff = (rate) => {
    const d = rate - NATIONAL_POVERTY;
    return (d >= 0 ? '+' : '') + fmt(d) + ' poin';
  };

  function renderList() {
    const q = search.value.trim().toLowerCase();
    let rows = PROVINCES.filter((p) => p.name.toLowerCase().includes(q));
    if (sort.value === 'desc') rows = [...rows].sort((a, b) => b.rate - a.rate);
    else if (sort.value === 'asc') rows = [...rows].sort((a, b) => a.rate - b.rate);
    else rows = [...rows].sort((a, b) => a.name.localeCompare(b.name, 'id'));
    body.innerHTML = rows.length
      ? rows.map((p) => `<tr><td>${p.name}</td><td>${fmt(p.rate)}%</td><td>${diff(p.rate)}</td></tr>`).join('')
      : '<tr><td colspan="3">Tidak ada provinsi yang cocok dengan pencarianmu.</td></tr>';
    const chartRows = [...rows].sort((a, b) => b.rate - a.rate);
    chartBox.innerHTML = chartRows.length
      ? barChart(chartRows.map((p) => ({ label: p.name, value: p.rate })), {
          max: 32, unit: '%', marker: NATIONAL_POVERTY, markerLabel: 'Nasional 8,47%',
        })
      : '<p>Tidak ada data untuk ditampilkan.</p>';
  }

  function renderCompare() {
    const a = PROVINCES.find((p) => p.name === cmpA.value);
    const b = PROVINCES.find((p) => p.name === cmpB.value);
    if (!a || !b) return;
    if (a.name === b.name) {
      cmpResult.innerHTML = '<p>Pilih dua provinsi yang berbeda untuk membandingkannya.</p>';
      return;
    }
    const gap = Math.abs(a.rate - b.rate);
    const higher = a.rate > b.rate ? a : b;
    const lower = a.rate > b.rate ? b : a;
    cmpResult.innerHTML = `
      <div class="cmp-card"><h3>${a.name}</h3><p class="cmp-big">${fmt(a.rate)}%</p>
      <p>${fmt(Math.abs(a.rate - NATIONAL_POVERTY))} poin ${a.rate >= NATIONAL_POVERTY ? 'di atas' : 'di bawah'} angka nasional.</p></div>
      <div class="cmp-card"><h3>${b.name}</h3><p class="cmp-big">${fmt(b.rate)}%</p>
      <p>${fmt(Math.abs(b.rate - NATIONAL_POVERTY))} poin ${b.rate >= NATIONAL_POVERTY ? 'di atas' : 'di bawah'} angka nasional.</p></div>
      <p class="cmp-verdict">${higher.name} lebih miskin ${fmt(gap)} poin persentase dari ${lower.name}.
      Median antarprovinsi adalah ${fmt(PROVINCE_MEDIAN)}%.</p>`;
  }

  search.addEventListener('input', renderList);
  sort.addEventListener('change', renderList);
  cmpA.addEventListener('change', renderCompare);
  cmpB.addEventListener('change', renderCompare);
  cmpA.value = 'Papua Tengah';
  cmpB.value = 'Bali';
  renderList();
  renderCompare();
}

window.addEventListener('hashchange', route);
route();
