# Store listing copy

**Name:** AuntieWatch

**Summary:** See how often your browser talks to Auntie, and block her if you like. Unofficial, not affiliated with the BBC.

**Description:**

How much BBC is in your browsing? AuntieWatch counts the pages you open on the BBC, the BBC iframes and files other sites pull in, and the links to the BBC on pages you read, then charts it over time.

If you'd rather not hear from her, you can block BBC content on other sites, or block the BBC altogether.

Everything stays on your device. No accounts, no analytics, nothing transmitted.

AuntieWatch is an independent project and is not affiliated with or endorsed by the BBC. It is not a way to watch iPlayer.

Provided free and purely in the public interest, as is, without warranty. To the fullest extent permitted by law, the author accepts no liability arising from its use.

**Privacy policy:** https://github.com/Ed-Marsh/auntiewatch/blob/main/PRIVACY.md
**Support:** https://github.com/Ed-Marsh/auntiewatch/issues

## Chrome: privacy tab

**Single purpose:** Measure, and optionally block, requests from the user's browser to BBC-owned domains.

**Permission justifications**
- `storage`: saves daily counts, blocking mode and the domain list locally.
- `unlimitedStorage`: daily per-site counts accumulate over years and may exceed the default quota.
- `webRequest`: observes request hostnames to count those going to BBC domains. Not used to modify requests.
- `declarativeNetRequest`: applies the user's optional blocking rule.
- `tabs`: reads the current tab's hostname to attribute an embedded BBC request to the site that loaded it.
- Host permission `<all_urls>`: BBC content can be embedded or linked from any site, so requests and links must be checked on all sites.

**Remote code:** No.

**Data usage:** Review the dashboard's definitions when ticking these. The extension processes and locally stores hostnames ("Web history"); none is transmitted off the device.

## Firefox: notes to reviewer
No minification, bundling or remote code. `build.py` copies `src/` unmodified and writes the manifest. Data collection is declared as `none` because nothing leaves the device. To test: open a page on bbc.co.uk, then open the toolbar popup; switch Blocking to "Block everything" and reload.
