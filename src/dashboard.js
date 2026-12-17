const api = globalThis.browser ?? globalThis.chrome;
const $ = id => document.getElementById(id);
const DEFAULT_DOMAINS = ['bbc.co.uk', 'bbc.com', 'bbci.co.uk', 'bbc.net.uk', 'bbc.in'];
const LABELS = { visit: 'BBC pages opened', internal: 'Requests made while on the BBC', iframe: 'BBC iframes on other sites',
  resource: 'Other BBC requests from other sites', link: 'Links to the BBC seen', blocked: 'Failed/blocked BBC requests' };
let stats = {};
const key = d => { const x = new Date(d); x.setMinutes(x.getMinutes() - x.getTimezoneOffset()); return x.toISOString().slice(0, 10); };
function table(el, rows) {
  el.replaceChildren(...(rows.length ? rows : [['Nothing yet', '']]).map(r => {
    const tr = document.createElement('tr');
    for (const v of r) tr.appendChild(document.createElement('td')).textContent = v;
    return tr;
  }));
}
function render() {
  const n = +$('range').value, days = [];
  for (let i = n - 1; i >= 0; i--) { const d = new Date(); d.setHours(12,0,0,0); d.setDate(d.getDate() - i); days.push(key(d)); }
  const tot = {}, sites = {}, links = {}, per = [];
  for (const day of days) {
    let daily = 0;
    for (const [kind, m] of Object.entries(stats[day] || {}))
      for (const [site, c] of Object.entries(m)) {
        tot[kind] = (tot[kind] || 0) + c;
        if (['visit','iframe','resource'].includes(kind)) daily += c;
        if (kind === 'iframe' || kind === 'resource') sites[site] = (sites[site] || 0) + c;
        if (kind === 'link') links[site] = (links[site] || 0) + c;
      }
    per.push(daily);
  }
  table($('totals'), Object.entries(LABELS).map(([k, l]) => [l, tot[k] || 0]));
  const top = o => Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, 15);
  table($('sites'), top(sites)); table($('links'), top(links));
  const max = Math.max(1, ...per);
  $('chart').replaceChildren(...per.map((v, i) => {
    const b = document.createElement('i'); b.style.height = (v / max * 100) + '%'; b.title = days[i] + ': ' + v; return b;
  }));
  $('span').textContent = `${days[0]} to ${days.at(-1)} · visits + requests from other sites · peak ${Math.max(0, ...per)}`;
}
async function load(first) {
  const s = await api.storage.local.get(['stats', 'mode', 'domains']);
  stats = s.stats || {};
  $('mode').value = s.mode || 'off';
  if (first) $('domains').value = (s.domains || DEFAULT_DOMAINS).join('\n');
  render();
}
$('mode').onchange = () => api.storage.local.set({ mode: $('mode').value });
$('range').onchange = render;
$('save').onclick = () => {
  const d = [...new Set($('domains').value.toLowerCase().split(/[\s,]+/).filter(x => /^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(x)))];
  if (!d.length) return alert('Enter at least one valid domain');
  api.storage.local.set({ domains: d }); $('domains').value = d.join('\n');
};
$('clear').onclick = () => { if (confirm('Delete all recorded stats?')) api.storage.local.remove('stats'); };
$('csv').onclick = () => {
  const rows = ['date,type,site,count'];
  for (const [day, kinds] of Object.entries(stats)) for (const [k, m] of Object.entries(kinds))
    for (const [site, c] of Object.entries(m)) rows.push([day, k, site, c].join(','));
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([rows.join('\n')], { type: 'text/csv' }));
  a.download = 'auntiewatch.csv'; a.click();
};
api.storage.onChanged.addListener(() => load(false));
load(true);
