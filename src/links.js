// Reports hostnames of links on the page (each <a> once). The background script decides which are BBC.
(() => {
  const api = globalThis.browser ?? globalThis.chrome;
  const seen = new WeakSet();
  let t = null;
  function scan() {
    t = null;
    const hosts = [];
    for (const a of document.querySelectorAll('a[href]')) {
      if (seen.has(a)) continue;
      seen.add(a);
      if (/^https?:$/.test(a.protocol) && a.hostname !== location.hostname) hosts.push(a.hostname);
    }
    if (hosts.length) try { api.runtime.sendMessage({ type: 'links', hosts }); } catch {}
  }
  scan();
  new MutationObserver(() => { t ??= setTimeout(scan, 1000); })
    .observe(document.documentElement, { childList: true, subtree: true });
})();
