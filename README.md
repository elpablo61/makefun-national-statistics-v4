# Angka Rakyat — Satu dari dua belas orang Indonesia hidup di bawah garis kemiskinan

[![Bounty: Best National Statistics Site](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Rank: aiming for top 10](https://img.shields.io/badge/rank-top_10_target-brightgreen)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Entries: 1](https://img.shields.io/badge/entries-1-blue)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Reward: $50 shared by top 10](https://img.shields.io/badge/reward-%2450-gold)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

**Angka Rakyat** is a national statistics site for Indonesia, built from real BPS
(Badan Pusat Statistik) figures. Its claim, on the front page: one in twelve
Indonesians lives below the poverty line — 8.07% in March 2026, 22.93 million people.

## What it is

An editorial statistics site, not a dashboard of tiles. One strong claim leads,
then the evidence: a poverty series from 2008 to March 2026, the urban–rural split,
a poverty-line calculator, extreme poverty, the Gini ratio, a searchable and
sortable province table with a two-province comparator, open unemployment, and the
growth context — each on its own page, each reached by a link.

## Pages

- **Beranda** — the claim, four key numbers as sentences, the poverty series chart,
  three findings, and links to every section.
- **Kemiskinan** — the 2008–2026 series (percent or millions of people, switchable),
  urban vs rural, a household poverty-line calculator, extreme poverty.
- **Ketimpangan** — Gini ratio series, urban vs rural Gini, the bottom 40% share,
  Gini by province.
- **Provinsi** — search, sort, and compare provinces. March 2025: Papua Tengah
  29.4% vs Bali 3.42%.
- **Kerja** — open unemployment (TPT 4.76%, February 2025) and GDP growth (5.04%, Q3 2025).
- **Metode** — definitions, caveats (including the CELIOS critique of the BPS method),
  and every source.

## Honest charts

Every chart follows Bertin and Tufte: one quantitative variable is encoded by
length or position only, every axis starts at zero, values are labelled directly
on the data, no pie charts, no 3-D, no area encoding of a one-dimensional number.
Numbers of 20 or fewer are shown as tables, not charts.

## Data

All figures are from BPS press releases (Berita Resmi Statistik), verified
28 November 2026. See `app/data.js` and the Metode page for the full source list.
No figure is invented; where a series point is unavailable, the chart shows a gap.

## Run it

```sh
node serve.ts        # serves app/ at http://localhost:8080
```

Build the hand-in:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to the
output directory and writes `dossier.json` with the vendored `buildDossier`.

## License

MIT — see `LICENSE`.
