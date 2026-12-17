const api = globalThis.browser ?? globalThis.chrome;
const DEFAULT_DOMAINS = ['bbc.co.uk', 'bbc.com', 'bbci.co.uk', 'bbc.net.uk', 'bbc.in'];
const TYPES = ['sub_frame','stylesheet','script','image','font','object','xmlhttprequest','ping','media','websocket','other'];

let chain = Promise.resolve();
const serial = fn => (chain = chain.then(fn).catch(e => console.error(e)));
const settings = async () =>
  ({ mode: 'off', domains: DEFAULT_DOMAINS, ...(await api.storage.local.get(['mode', 'domains'])) });
const host = u => { try { return new URL(u).hostname; } catch { return ''; } };
const match = (h, ds) => ds.some(d => h === d || h.endsWith('.' + d));
const today = () => { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); };

let pending = [], timer = null;
function record(kind, site, n = 1) {
  pending.push({ day: today(), kind, site, n });
  timer ??= setTimeout(() => {
    timer = null;
    const batch = pending.splice(0);
    serial(async () => {
      const { stats = {} } = await api.storage.local.get('stats');
      for (const e of batch) {
        const k = ((stats[e.day] ??= {})[e.kind] ??= {});
        k[e.site] = (k[e.site] || 0) + e.n;
      }
      await api.storage.local.set({ stats });
    });
  }, 400);
}

// Never persist anything from private windows. If we can't tell, and we're allowed in them, don't record.
async function isPrivate(tabId, hint) {
  if (typeof hint === 'boolean') return hint;
  if (tabId >= 0) try { return (await api.tabs.get(tabId)).incognito; } catch {}
  return api.extension.isAllowedIncognitoAccess();
}

// Could our own rule have caused this failure? (Another blocker or a cancelled load still can.)
function ruleApplies(d, mode, domains) {
  if (!match(host(d.url), domains)) return false;
  if (mode === 'all') return true;
  if (mode !== 'embeds' || d.type === 'main_frame') return false;
  return !match(host(d.initiator || d.originUrl || ''), domains);
}

async function topSite(tabId, fallback) {
  if (tabId >= 0) try { const h = host((await api.tabs.get(tabId)).url); if (h) return h; } catch {}
  return host(fallback || '') || '(background)';
}

const counted = new Set(); // redirects (incl. HSTS upgrades) re-fire with the same requestId
api.webRequest.onBeforeRequest.addListener(async d => {
  if (counted.has(d.requestId)) return;
  const { domains } = await settings();
  const h = host(d.url);
  if (!match(h, domains) || counted.has(d.requestId)) return;
  counted.add(d.requestId);
  if (counted.size > 5000) counted.delete(counted.values().next().value);
  if (await isPrivate(d.tabId, d.incognito)) return;
  if (d.type === 'main_frame') return record('visit', h);
  const site = await topSite(d.tabId, d.initiator || d.originUrl);
  if (match(site, domains)) return record('internal', site);
  record(d.type === 'sub_frame' ? 'iframe' : 'resource', site);
}, { urls: ['<all_urls>'] });

api.webRequest.onErrorOccurred.addListener(async d => {
  if (!/ERR_BLOCKED_BY_CLIENT|NS_ERROR_ABORT/.test(d.error)) return;
  const { mode, domains } = await settings();
  if (!ruleApplies(d, mode, domains) || await isPrivate(d.tabId, d.incognito)) return;
  record('blocked', host(d.url));
}, { urls: ['<all_urls>'] });

api.runtime.onMessage.addListener((m, sender) => {
  if (m?.type !== 'links' || !sender.tab || sender.tab.incognito) return;
  settings().then(async ({ domains }) => {
    const n = m.hosts.filter(h => match(h, domains)).length;
    const site = await topSite(sender.tab.id, sender.url);
    if (n && !match(site, domains)) record('link', site, n);
  });
});

function applyRules() {
  return serial(async () => {
    const { mode, domains } = await settings();
    const addRules = [];
    if (mode === 'embeds') addRules.push({ id: 1, action: { type: 'block' },
      condition: { requestDomains: domains, excludedInitiatorDomains: domains, resourceTypes: TYPES } });
    if (mode === 'all') addRules.push({ id: 1, action: { type: 'block' },
      condition: { requestDomains: domains, resourceTypes: ['main_frame', ...TYPES] } });
    await api.declarativeNetRequest.updateDynamicRules({ removeRuleIds: [1], addRules });
  });
}
api.storage.onChanged.addListener(c => { if (c.mode || c.domains) applyRules(); });
api.runtime.onInstalled.addListener(applyRules);
api.runtime.onStartup.addListener(applyRules);
