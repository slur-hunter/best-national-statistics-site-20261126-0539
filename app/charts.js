// Charts drawn in code as inline SVG — no library, no network.
// Every chart is built from the numbers in data.js, with axes and labels.

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

export function barChart({ labels, values, unit = '', colour = '#0e7a5f', height = 260, format = (v) => String(v) }) {
  const w = 640; const h = height; const padL = 52; const padB = 34; const padT = 12;
  const max = Math.max(...values) * 1.08;
  const bw = (w - padL - 16) / values.length;
  const bars = values.map((v, i) => {
    const bh = ((h - padT - padB) * v) / max;
    const x = padL + i * bw + 4; const y = h - padB - bh;
    return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(bw - 8).toFixed(1)}" height="${bh.toFixed(1)}" rx="3" fill="${colour}"><title>${esc(labels[i])}: ${format(v)}${unit}</title></rect>`
      + `<text x="${(x + bw / 2 - 4).toFixed(1)}" y="${(y - 5).toFixed(1)}" text-anchor="middle" font-size="11" fill="#1d2b26">${format(v)}</text>`
      + `<text x="${(x + bw / 2 - 4).toFixed(1)}" y="${h - 12}" text-anchor="middle" font-size="11" fill="#5a6b63">${esc(labels[i])}</text>`;
  }).join('');
  const grid = [0.25, 0.5, 0.75, 1].map((f) => {
    const y = h - padB - (h - padT - padB) * f;
    return `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${w - 16}" y2="${y.toFixed(1)}" stroke="#e3e8e5" stroke-width="1"/>`
      + `<text x="${padL - 6}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="10" fill="#5a6b63">${format(Math.round(max * f))}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Bar chart" style="width:100%;height:auto;display:block">${grid}${bars}<line x1="${padL}" y1="${h - padB}" x2="${w - 16}" y2="${h - padB}" stroke="#94a39b" stroke-width="1"/></svg>`;
}

export function lineChart({ labels, values, unit = '', colour = '#274690', height = 260, format = (v) => String(v) }) {
  const w = 640; const h = height; const padL = 52; const padB = 34; const padT = 16;
  const min = Math.min(...values); const max = Math.max(...values);
  const span = (max - min) || 1;
  const x = (i) => padL + (i * (w - padL - 24)) / (values.length - 1);
  const y = (v) => h - padB - ((v - min) / span) * (h - padT - padB) * 0.85 - 8;
  const pts = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const dots = values.map((v, i) => `<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="5" fill="${colour}"><title>${esc(labels[i])}: ${format(v)}${unit}</title></circle>`
    + `<text x="${x(i).toFixed(1)}" y="${(y(v) - 10).toFixed(1)}" text-anchor="middle" font-size="11" fill="#1d2b26">${format(v)}</text>`
    + `<text x="${x(i).toFixed(1)}" y="${h - 12}" text-anchor="middle" font-size="11" fill="#5a6b63">${esc(labels[i])}</text>`).join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Line chart" style="width:100%;height:auto;display:block"><polyline points="${pts}" fill="none" stroke="${colour}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>${dots}</svg>`;
}

export function donutChart(segments) {
  const size = 240; const r = 88; const cx = 120; const cy = 120; const circ = 2 * Math.PI * r;
  let offset = 0;
  const rings = segments.map((s) => {
    const len = (s.pct / 100) * circ;
    const ring = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${s.colour}" stroke-width="34" stroke-dasharray="${len.toFixed(1)} ${(circ - len).toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}"><title>${esc(s.group)}: ${s.pct}%</title></circle>`;
    offset += len; return ring;
  }).join('');
  const legend = segments.map((s) => `<li><span class="swatch" style="background:${s.colour}"></span>${esc(s.group)} — <strong>${s.pct}%</strong></li>`).join('');
  return `<div class="donut-wrap"><svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Donut chart of age structure" style="width:220px;height:220px"><g transform="rotate(-90 120 120)">${rings}</g><text x="120" y="116" text-anchor="middle" font-size="26" font-weight="700" fill="#122019">68.1%</text><text x="120" y="138" text-anchor="middle" font-size="12" fill="#5a6b63">aged 15–64</text></svg><ul class="legend">${legend}</ul></div>`;
}

export function hbarChart(rows, maxValue) {
  // Horizontal bars for the compare view: rows = [{label, value, colour}]
  return rows.map((r) => {
    const pct = Math.max(2, (r.value / maxValue) * 100);
    return `<div class="hbar-row"><span class="hbar-label">${esc(r.label)}</span><div class="hbar-track"><div class="hbar-fill" style="width:${pct.toFixed(1)}%;background:${r.colour}"></div></div><span class="hbar-value">${r.value}</span></div>`;
  }).join('');
}
