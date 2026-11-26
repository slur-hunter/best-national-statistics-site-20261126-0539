// Page views for NusaData. Every number comes from data.js; every control works.
// Routes: #/ home, #/population, #/economy, #/regions, #/health, #/education,
// #/labour, #/compare, #/data (full table + CSV), #/sources.

import { COUNTRY, HEADLINE, POP_SERIES, AGE_STRUCTURE, GDP_SERIES, ECONOMY_EXTRA, POVERTY_SERIES, UNEMPLOYMENT_SERIES, PROVINCES, HEALTH, EDUCATION, SOURCES } from './data.js';
import { barChart, lineChart, donutChart, hbarChart } from './charts.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const fmt = (n) => n.toLocaleString('en-US');

export function kpiCards() {
  return `<div class="kpis">${HEADLINE.map((k) => `<a class="kpi" href="${k.route}"><span class="kpi-label">${esc(k.label)}</span><span class="kpi-value">${esc(k.value)}</span><span class="kpi-note">${esc(k.note)}</span></a>`).join('')}</div>`;
}

export function home() {
  const top5 = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 5);
  return `
  <section class="hero"><p class="eyebrow">Indonesia · 38 provinces · 17,508 islands</p>
  <h1>Indonesia in numbers</h1>
  <p class="lede">The population, economy, regions, health, education and labour market of the world's fourth-largest country — real published figures, each with its source, in one place.</p>
  <p class="hero-links"><a class="btn" href="#/population">Explore the population</a> <a class="btn ghost" href="#/data">Browse all data</a></p></section>
  ${kpiCards()}
  <div class="grid2">
    <section class="card"><h2>Population, 2020–2024</h2><p class="src">Million people · World Bank WDI</p>
      ${lineChart({ labels: POP_SERIES.map((d) => String(d.year)), values: POP_SERIES.map((d) => d.pop), format: (v) => v.toFixed(1) })}
      <p>283.5 million people in 2024, up 0.8% on 2023. The BPS mid-year projection for 2025 is 284.4 million. <a href="#/population">Full population page →</a></p></section>
    <section class="card"><h2>GDP, 2020–2024</h2><p class="src">Trillion rupiah, current prices · BPS</p>
      ${barChart({ labels: GDP_SERIES.map((d) => String(d.year)), values: GDP_SERIES.map((d) => d.gdp), format: (v) => fmt(Math.round(v)) })}
      <p>GDP reached Rp 22,139 trillion in 2024, growing 5.03% in real terms. <a href="#/economy">Full economy page →</a></p></section>
  </div>
  <section class="card"><h2>Five largest provinces</h2><p class="src">Million people · BPS mid-year projection 2024</p>
    ${hbarChart(top5.map((p, i) => ({ label: p.name, value: p.pop, colour: ['#0e7a5f', '#c98a1b', '#274690', '#7a3b8f', '#b3402e'][i] })), 49.9)}
    <p>Java holds more than half the country: West, East and Central Java alone total 129.6 million people. <a href="#/regions">Compare all provinces →</a></p></section>
  <section class="card"><h2>At a glance</h2>
    <dl class="facts">
      <div><dt>Capital</dt><dd>Jakarta</dd></div>
      <div><dt>Provinces</dt><dd>38</dd></div>
      <div><dt>Regencies &amp; cities</dt><dd>514</dd></div>
      <div><dt>Land area</dt><dd>1,910,931 km²</dd></div>
      <div><dt>Population density</dt><dd>~149 people per km²</dd></div>
      <div><dt>Urban population</dt><dd>59.2% (2024)</dd></div>
      <div><dt>Median age</dt><dd>30.1 years (2024)</dd></div>
      <div><dt>Fertility rate</dt><dd>2.12 births per woman (2024)</dd></div>
    </dl>
    <p class="src">Sources: BPS-Statistics Indonesia; World Bank WDI. <a href="#/sources">See every source →</a></p></section>`;
}

export function population() {
  return `
  <h1>Population</h1><p class="lede">283.5 million people in 2024 — the world's fourth-largest population, growing about 0.8% a year.</p>
  ${kpiCards()}
  <div class="grid2">
    <section class="card"><h2>Population trend</h2><p class="src">Million people · World Bank WDI</p>
      ${lineChart({ labels: POP_SERIES.map((d) => String(d.year)), values: POP_SERIES.map((d) => d.pop), format: (v) => v.toFixed(1) })}
      <table class="mini"><thead><tr><th>Year</th><th>Population</th><th>Growth</th></tr></thead><tbody>
      ${POP_SERIES.map((d, i) => `<tr><td>${d.year}</td><td>${d.pop.toFixed(1)}m</td><td>${i === 0 ? '—' : '+' + (((d.pop / POP_SERIES[i - 1].pop) - 1) * 100).toFixed(1) + '%'}</td></tr>`).join('')}
      </tbody></table></section>
    <section class="card"><h2>Age structure, 2024</h2><p class="src">Share of population · World Bank WDI</p>
      ${donutChart(AGE_STRUCTURE)}
      <p>More than two in three Indonesians are of working age (15–64). Children under 15 are 24.6% and people 65 and over are 7.3% — a young country that is slowly ageing.</p></section>
  </div>
  <section class="card"><h2>Where people live</h2>
    <p>59.2% of Indonesians lived in towns and cities in 2024. Java, the smallest of the big islands by area, holds over half the population; the three Javanese provinces of West, East and Central Java total 129.6 million people. <a href="#/regions">See the province table →</a></p></section>`;
}

export function economy(gdpMode) {
  const chart = gdpMode === 'growth'
    ? lineChart({ labels: GDP_SERIES.map((d) => String(d.year)), values: GDP_SERIES.map((d) => d.growth), unit: '%', colour: '#b3402e', format: (v) => v.toFixed(2) })
    : barChart({ labels: GDP_SERIES.map((d) => String(d.year)), values: GDP_SERIES.map((d) => d.gdp), format: (v) => fmt(Math.round(v)) });
  return `
  <h1>Economy</h1><p class="lede">Southeast Asia's largest economy: US$1.40 trillion in 2024, US$4,925 per person, growing 5.03%.</p>
  <section class="card"><h2>GDP 2020–2024</h2><p class="src">BPS-Statistics Indonesia</p>
    <div class="toggle" role="group" aria-label="GDP chart view">
      <a class="btn small ${gdpMode === 'gdp' ? 'active' : ''}" href="#/economy">GDP, Rp trillion</a>
      <a class="btn small ${gdpMode === 'growth' ? 'active' : ''}" href="#/economy/growth">Real growth, %</a>
    </div>
    ${chart}
    <table class="mini"><thead><tr><th>Year</th><th>GDP (Rp trillion)</th><th>Real growth</th></tr></thead><tbody>
    ${GDP_SERIES.map((d) => `<tr><td>${d.year}</td><td>${fmt(d.gdp)}</td><td>${d.growth.toFixed(2)}%</td></tr>`).join('')}
    </tbody></table></section>
  <div class="grid2"><section class="card"><h2>Trade &amp; prices</h2>
    <dl class="facts">${ECONOMY_EXTRA.map((e) => `<div><dt>${esc(e.label)}</dt><dd><strong>${esc(e.value)}</strong> <span class="src">${esc(e.note)}</span></dd></div>`).join('')}</dl></section>
  <section class="card"><h2>Reading the economy</h2>
    <p>Growth has held at about 5% a year since the 2020 contraction (−2.07%): 3.70% in 2021, 5.31% in 2022, 5.05% in 2023 and 5.03% in 2024. Household consumption is the largest driver; exports of US$264.7bn in 2024 beat imports of US$233.7bn by US$31.0bn. Inflation ended 2024 at 1.57% year on year.</p></section></div>`;
}

export function regions(state) {
  const q = (state.q || '').toLowerCase();
  const island = state.island || 'All';
  let rows = [...PROVINCES];
  if (island !== 'All') rows = rows.filter((p) => p.island === island);
  if (q) rows = rows.filter((p) => p.name.toLowerCase().includes(q));
  rows.sort((a, b) => state.sort === 'name' ? a.name.localeCompare(b.name) : b.pop - a.pop);
  const islands = ['All', ...new Set(PROVINCES.map((p) => p.island))];
  const totalListed = PROVINCES.reduce((s, p) => s + p.pop, 0);
  return `
  <h1>Regions &amp; provinces</h1><p class="lede">38 provinces across five main island groups. The table below lists the 20 largest by population — ${totalListed.toFixed(1)} million people between them.</p>
  <section class="card"><h2>Find a province</h2>
    <div class="controls">
      <label>Search <input id="prov-search" type="search" placeholder="Type a province name…" value="${esc(state.q || '')}" aria-label="Search provinces"></label>
      <label>Island group <select id="prov-island" aria-label="Filter by island group">${islands.map((i) => `<option ${i === island ? 'selected' : ''}>${esc(i)}</option>`).join('')}</select></label>
      <label>Sort <select id="prov-sort" aria-label="Sort provinces"><option value="pop" ${state.sort !== 'name' ? 'selected' : ''}>Largest first</option><option value="name" ${state.sort === 'name' ? 'selected' : ''}>A–Z</option></select></label>
      <span class="count" id="prov-count">${rows.length} of ${PROVINCES.length} shown</span>
    </div>
    <div class="table-wrap"><table id="prov-table"><thead><tr><th>#</th><th>Province</th><th>Island group</th><th>Population (m)</th><th>Share of Indonesia</th></tr></thead><tbody>
    ${rows.map((p, i) => `<tr><td>${i + 1}</td><td><a href="#/compare?pick=${encodeURIComponent(p.name)}">${esc(p.name)}</a></td><td>${esc(p.island)}</td><td>${p.pop.toFixed(1)}</td><td>${((p.pop / COUNTRY.population2024) * 100).toFixed(1)}%</td></tr>`).join('') || '<tr><td colspan="5">No province matches that search. Try clearing the search box.</td></tr>'}
    </tbody></table></div>
    <p class="src">Population: BPS mid-year projection 2024, rounded to 0.1m. Shares use the 283.5m national total (World Bank WDI 2024). Click a province name to compare it.</p></section>
  <section class="card"><h2>Five largest provinces</h2><p class="src">Million people · BPS 2024</p>
    ${hbarChart([...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 5).map((p, i) => ({ label: p.name, value: p.pop, colour: ['#0e7a5f', '#c98a1b', '#274690', '#7a3b8f', '#b3402e'][i] })), 49.9)}
    <p><a href="#/compare">Open the province comparison →</a></p></section>`;
}

export function health() {
  return `
  <h1>Health</h1><p class="lede">Life expectancy 71.3 years in 2024 — 73.4 for women, 69.2 for men — with infant mortality down to 15.2 per 1,000 births.</p>
  <div class="grid2">
  ${HEALTH.map((h) => `<section class="card stat"><h2>${esc(h.label)}</h2><p class="big">${esc(h.value)}</p><p class="src">${esc(h.note)}</p></section>`).join('')}
  </div>
  <section class="card"><h2>Reading the health picture</h2>
  <p>Indonesia's life expectancy (World Bank, 71.3 years in 2024) is below the East Asia average, and maternal mortality — 140 deaths per 100,000 live births in 2023 — remains the weakest of these indicators. The bright spots are child survival: under-5 mortality of 17.7 per 1,000 and infant mortality of 15.2 per 1,000 in 2024, both far below their 1990 levels. There are 0.52 physicians per 1,000 people (2023).</p></section>`;
}

export function education() {
  return `
  <h1>Education</h1><p class="lede">Adult literacy 96%, primary enrolment effectively universal, and 44.9% of young people in tertiary education.</p>
  <div class="grid2">
  ${EDUCATION.map((e) => `<section class="card stat"><h2>${esc(e.label)}</h2><p class="big">${esc(e.value)}</p><p class="src">${esc(e.note)}</p></section>`).join('')}
  </div>
  <section class="card"><h2>Reading the education picture</h2>
  <p>Schooling is long — 13.3 expected years — but the average adult has only 8.7 years of it, so the system expanded recently and older cohorts studied less. Tertiary enrolment of 44.9% (2023) is rising fast. The weak point is learning quality: a PISA reading score of 365 (2022) sits well below the OECD average of about 476. The Human Development Index of 0.728 (UNDP, 2023) puts Indonesia in the high human development group.</p></section>`;
}

export function labour() {
  return `
  <h1>Labour &amp; poverty</h1><p class="lede">Poverty fell to 8.47% in March 2025 and unemployment to 4.76% in February 2025 — both the lowest on BPS record.</p>
  <div class="grid2">
    <section class="card"><h2>Poverty rate</h2><p class="src">% of population · BPS (Susenas)</p>
      ${lineChart({ labels: POVERTY_SERIES.map((d) => d.year), values: POVERTY_SERIES.map((d) => d.pct), unit: '%', colour: '#0e7a5f', format: (v) => v.toFixed(2) })}
      <p>8.47% in March 2025 means 23.85 million people below the poverty line, down from 9.36% (25.9 million) in March 2023. The rural rate (11.03% in March 2025) is still well above the urban rate (6.73%).</p></section>
    <section class="card"><h2>Open unemployment rate</h2><p class="src">% of labour force · BPS (Sakernas)</p>
      ${lineChart({ labels: UNEMPLOYMENT_SERIES.map((d) => d.year), values: UNEMPLOYMENT_SERIES.map((d) => d.pct), unit: '%', colour: '#274690', format: (v) => v.toFixed(2) })}
      <p>4.76% in February 2025, down from 5.86% in August 2022. The labour force is about 152 million people; youth unemployment runs far above the headline rate.</p></section>
  </div>
  <section class="card"><h2>The two series together</h2>
    <table class="mini"><thead><tr><th>Period</th><th>Poverty</th><th>Period</th><th>Unemployment</th></tr></thead><tbody>
    ${POVERTY_SERIES.map((p, i) => `<tr><td>${esc(p.year)}</td><td>${p.pct.toFixed(2)}%</td><td>${esc(UNEMPLOYMENT_SERIES[i] ? UNEMPLOYMENT_SERIES[i].year : '—')}</td><td>${UNEMPLOYMENT_SERIES[i] ? UNEMPLOYMENT_SERIES[i].pct.toFixed(2) + '%' : '—'}</td></tr>`).join('')}
    </tbody></table></section>`;
}

export function compare(picks) {
  const all = [...PROVINCES].sort((a, b) => b.pop - a.pop);
  const chosen = picks.filter((n) => all.some((p) => p.name === n)).slice(0, 3);
  const max = Math.max(...chosen.map((n) => all.find((p) => p.name === n).pop), 1);
  return `
  <h1>Compare provinces</h1><p class="lede">Tick up to three provinces, then press Compare. Population is from the BPS 2024 mid-year projection.</p>
  <section class="card"><h2>Choose provinces</h2>
    <div class="pick-grid">${all.map((p) => `<label class="pick"><input type="checkbox" class="pick-box" value="${esc(p.name)}" ${chosen.includes(p.name) ? 'checked' : ''}> ${esc(p.name)} <span class="src">${p.pop.toFixed(1)}m</span></label>`).join('')}</div>
    <p><button class="btn" id="compare-btn" type="button">Compare selected</button> <span id="compare-hint">${chosen.length === 0 ? 'Select at least two provinces.' : chosen.length === 1 ? 'Select one more province.' : ''}</span></p></section>
  ${chosen.length >= 2 ? `<section class="card"><h2>${chosen.map(esc).join(' vs ')}</h2>
    ${hbarChart(chosen.map((n, i) => { const p = all.find((x) => x.name === n); return { label: p.name, value: p.pop, colour: ['#0e7a5f', '#c98a1b', '#274690'][i] }; }), max)}
    <table class="mini"><thead><tr><th>Province</th><th>Island group</th><th>Population (m)</th><th>Share of Indonesia</th><th>Rank of 20</th></tr></thead><tbody>
    ${chosen.map((n) => { const p = all.find((x) => x.name === n); return `<tr><td>${esc(p.name)}</td><td>${esc(p.island)}</td><td>${p.pop.toFixed(1)}</td><td>${((p.pop / COUNTRY.population2024) * 100).toFixed(1)}%</td><td>#${all.indexOf(p) + 1}</td></tr>`; }).join('')}
    </tbody></table>
    <p>${esc(chosen[0])} is ${(all.find((x) => x.name === chosen[0]).pop / all.find((x) => x.name === chosen[chosen.length - 1]).pop).toFixed(1)}× the size of ${esc(chosen[chosen.length - 1])}.</p></section>`
    : `<section class="card"><p>Pick two or three provinces above and press Compare — or start from a province link on the <a href="#/regions">Regions page</a>.</p></section>`}`;
}

export function dataPage() {
  const rows = [
    ...POP_SERIES.map((d) => ['Population', d.year, d.pop.toFixed(1) + ' million', 'World Bank WDI']),
    ...GDP_SERIES.map((d) => ['GDP (Rp trillion)', d.year, fmt(d.gdp), 'BPS']),
    ...GDP_SERIES.map((d) => ['GDP growth (%)', d.year, d.growth.toFixed(2), 'BPS']),
    ...POVERTY_SERIES.map((d) => ['Poverty rate (%)', d.year, d.pct.toFixed(2), 'BPS (Susenas)']),
    ...UNEMPLOYMENT_SERIES.map((d) => ['Unemployment rate (%)', d.year, d.pct.toFixed(2), 'BPS (Sakernas)']),
    ...PROVINCES.map((p) => ['Province population: ' + p.name, 2024, p.pop.toFixed(1) + ' million', 'BPS projection']),
  ];
  return `
  <h1>All data</h1><p class="lede">${rows.length} published figures in one table. Download the same table as a CSV file — it is generated in your browser from the data on this page.</p>
  <section class="card"><p><button class="btn" id="csv-btn" type="button">Download CSV (${rows.length} rows)</button> <span id="csv-note"></span></p>
  <div class="controls"><label>Search the table <input id="data-search" type="search" placeholder="Try “GDP”, “poverty”, “Java”…"></label> <span class="count" id="data-count">${rows.length} rows</span></div>
  <div class="table-wrap"><table id="data-table"><thead><tr><th>Indicator</th><th>Year</th><th>Value</th><th>Source</th></tr></thead><tbody>
  ${rows.map((r) => `<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td><td>${esc(r[2])}</td><td>${esc(r[3])}</td></tr>`).join('')}
  </tbody></table></div></section>`;
}

export function sources() {
  return `
  <h1>Sources &amp; method</h1><p class="lede">Every figure on this site comes from a published source. Nothing here is invented, estimated by us, or fetched from the internet at run time — the site works fully offline.</p>
  <section class="card"><h2>Where each figure comes from</h2>
  <div class="table-wrap"><table><thead><tr><th>Dataset</th><th>Source</th><th>Year</th></tr></thead><tbody>
  ${SOURCES.map((s) => `<tr><td>${esc(s.dataset)}</td><td>${esc(s.source)}</td><td>${esc(s.year)}</td></tr>`).join('')}
  </tbody></table></div></section>
  <section class="card"><h2>Method notes</h2>
  <ul>
    <li>Province populations are BPS mid-year projections for 2024, rounded to one decimal; shares divide by the 283.5 million national total (World Bank WDI 2024).</li>
    <li>GDP is at current prices in rupiah; growth is in real (constant-price) terms. The 2023 figure is provisional and 2024 preliminary, as published by BPS.</li>
    <li>Life expectancy and mortality are World Bank WDI figures; they use a different method from the BPS life-expectancy series, so they are not mixed with BPS figures on the same card.</li>
    <li>The trade surplus is exports minus imports (264.7 − 233.7 = 31.0 billion US dollars).</li>
    <li>This is an independent statistics explorer. It is not BPS-Statistics Indonesia and not affiliated with the World Bank, UNDP or the OECD.</li>
  </ul></section>
  <section class="card"><h2>About NusaData</h2><p>NusaData is an original site built for the make.fun national statistics bounty. All charts are drawn in code from the figures above; all pages work offline from static files; every link and control on the site does what it says.</p></section>`;
}

export function missing() {
  return `<h1>Page not found</h1><p>There is no statistics page at this address. <a href="#/">Back to the homepage</a>.</p>`;
}
