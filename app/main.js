// NusaData router: hash routes, live search/filter/sort on the Regions and Data
// pages, the province compare picker, and the CSV download (built in-browser).
// window.__shotReady is false while a page renders and true once it is on screen,
// so a screenshot script knows when to capture.

import { PROVINCES } from './data.js';
import { home, population, economy, regions, health, education, labour, compare, dataPage, sources, missing } from './views.js';

const app = document.getElementById('app');
const regionState = { q: '', island: 'All', sort: 'pop' };

function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  const [pathPart, queryPart] = hash.slice(2).split('?');
  const path = '/' + (pathPart || '');
  const query = new URLSearchParams(queryPart || '');
  let html; let title = 'NusaData — Indonesia in Numbers';
  if (path === '/' || path === '') { html = home(); }
  else if (path === '/population') { html = population(); title = 'Population | NusaData'; }
  else if (path === '/economy') { html = economy('gdp'); title = 'Economy | NusaData'; }
  else if (path === '/economy/growth') { html = economy('growth'); title = 'Economy — growth | NusaData'; }
  else if (path === '/regions') { html = regions(regionState); title = 'Regions & provinces | NusaData'; }
  else if (path === '/health') { html = health(); title = 'Health | NusaData'; }
  else if (path === '/education') { html = education(); title = 'Education | NusaData'; }
  else if (path === '/labour') { html = labour(); title = 'Labour & poverty | NusaData'; }
  else if (path === '/compare') {
    const picks = query.getAll('pick');
    html = compare(picks.length ? picks : ['West Java', 'East Java']); title = 'Compare provinces | NusaData';
  }
  else if (path === '/data') { html = dataPage(); title = 'All data | NusaData'; }
  else if (path === '/sources') { html = sources(); title = 'Sources & method | NusaData'; }
  else { html = missing(); title = 'Not found | NusaData'; }
  document.title = title;
  app.innerHTML = html;
  document.querySelectorAll('.nav a').forEach((a) => {
    const href = a.getAttribute('href') || '';
    a.classList.toggle('current', href === '#' + path || (path === '/economy/growth' && href === '#/economy'));
  });
  wirePage(path);
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function wirePage(path) {
  if (path === '/regions') {
    const search = document.getElementById('prov-search');
    const island = document.getElementById('prov-island');
    const sort = document.getElementById('prov-sort');
    const rerender = () => {
      regionState.q = search.value; regionState.island = island.value; regionState.sort = sort.value;
      const keepFocus = document.activeElement === search;
      app.innerHTML = regions(regionState);
      wirePage('/regions');
      if (keepFocus) { const s = document.getElementById('prov-search'); s.focus(); s.setSelectionRange(s.value.length, s.value.length); }
    };
    search.addEventListener('input', rerender);
    island.addEventListener('change', rerender);
    sort.addEventListener('change', rerender);
  }
  if (path === '/compare') {
    const btn = document.getElementById('compare-btn');
    if (btn) btn.addEventListener('click', () => {
      const picked = [...document.querySelectorAll('.pick-box:checked')].map((b) => b.value);
      const hint = document.getElementById('compare-hint');
      if (picked.length < 2) { hint.textContent = 'Select at least two provinces.'; return; }
      if (picked.length > 3) { hint.textContent = 'Pick at most three provinces.'; return; }
      location.hash = '#/compare?' + picked.map((p) => 'pick=' + encodeURIComponent(p)).join('&');
    });
  }
  if (path === '/data') {
    const search = document.getElementById('data-search');
    const table = document.getElementById('data-table');
    const count = document.getElementById('data-count');
    search.addEventListener('input', () => {
      const q = search.value.toLowerCase(); let shown = 0;
      table.querySelectorAll('tbody tr').forEach((tr) => {
        const hit = tr.textContent.toLowerCase().includes(q);
        tr.style.display = hit ? '' : 'none'; if (hit) shown += 1;
      });
      count.textContent = shown + ' rows';
    });
    const csvBtn = document.getElementById('csv-btn');
    csvBtn.addEventListener('click', () => {
      const lines = [['Indicator', 'Year', 'Value', 'Source']];
      table.querySelectorAll('tbody tr').forEach((tr) => {
        lines.push([...tr.querySelectorAll('td')].map((td) => '"' + td.textContent.replace(/"/g, '""') + '"'));
      });
      const blob = new Blob([lines.map((r) => r.join(',')).join('\n')], { type: 'text/csv' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = 'indonesia-statistics.csv'; a.click();
      URL.revokeObjectURL(a.href);
      document.getElementById('csv-note').textContent = 'CSV downloaded — ' + (lines.length - 1) + ' rows.';
    });
  }
  // (Global search is wired once below, outside wirePage, so re-renders
  // never stack duplicate listeners on the header input.)
}

// Header search index: built once from the datasets, shown under the header.
const indexItems = [
  ['Population — 283.5m (2024)', '#/population'],
  ['GDP — US$1.40tn (2024)', '#/economy'],
  ['GDP growth — 5.03% (2024)', '#/economy/growth'],
  ['Poverty — 8.47% (Mar 2025)', '#/labour'],
  ['Unemployment — 4.76% (Feb 2025)', '#/labour'],
  ['Life expectancy — 71.3 years', '#/health'],
  ['Literacy — 96%', '#/education'],
  ['Provinces — West Java 49.9m', '#/regions'],
  ['Compare provinces', '#/compare'],
  ['All data table & CSV', '#/data'],
  ['Sources & method', '#/sources'],
];
const indexBox = document.getElementById('index-box');
if (indexBox) {
  indexBox.innerHTML = '<ul id="index-list">' + indexItems.map(([label, href]) => `<li><a href="${href}">${label}</a></li>`).join('') + '</ul>';
}

// Global search in the header filters the indicator index. Wired once here,
// not in wirePage, so page re-renders never stack duplicate listeners.
const globalSearch = document.getElementById('global-search');
if (globalSearch) {
  globalSearch.addEventListener('input', () => {
    const q = globalSearch.value.toLowerCase();
    document.querySelectorAll('#index-list li').forEach((li) => {
      li.style.display = li.textContent.toLowerCase().includes(q) ? '' : 'none';
    });
  });
}

window.addEventListener('hashchange', render);
render();
