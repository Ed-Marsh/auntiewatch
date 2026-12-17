# AuntieWatch

<img src="src/icons/128.png" width="96" alt="">

See how often your browser talks to Auntie, and block her if you like. A Manifest V3 extension for Chrome and Firefox.

Unofficial, and not affiliated with or endorsed by the BBC.

- Counts BBC page visits, BBC iframes and requests on other sites, and links to the BBC
- Daily chart and CSV export
- Blocking: off, BBC embeds on other sites only, or everything
- Editable domain list
- Everything stays on your device: see [PRIVACY.md](PRIVACY.md)

## Build
```sh
python3 build.py
```
Unpacked builds and store zips are written to `dist/`.

- **Chrome:** `chrome://extensions` > Developer mode > Load unpacked > `dist/chrome`
- **Firefox 142+:** `about:debugging` > This Firefox > Load Temporary Add-on > `dist/firefox/manifest.json`

## Limitations
- Blocking is by domain. BBC material hosted on another site's servers is not detected.
- Client-side navigation is not counted as a new visit.
- Private windows are not covered unless you allow the extension in them.

---

And to all the spacemen out there who are going to say this doesn't monitor TV usage... Well duh!
