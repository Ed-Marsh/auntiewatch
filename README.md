# AuntieWatch

<img src="src/icons/128.png" width="96" alt="">

See how often your browser talks to Auntie, and block her if you like. A Manifest V3 extension for Chrome and Firefox.

Unofficial, and not affiliated with or endorsed by the BBC.

- Counts BBC page visits, BBC iframes and requests on other sites, and links to the BBC
- Daily chart and CSV export
- Blocking: off, BBC embeds on other sites only, or everything
- Editable domain list
- Everything stays on your device: see [PRIVACY.md](PRIVACY.md)

## Install

> Coming soon to the Chrome & Firefox stores, when Ed gets a minute to set up accounts.

Until then, grab the zip for your browser from the [latest release](https://github.com/Ed-Marsh/auntiewatch/releases/latest).

- **Chrome:** unzip `auntiewatch-chrome-*.zip`, go to `chrome://extensions`, turn on **Developer mode**, click **Load unpacked** and pick the unzipped folder. Keep the folder where it is, as Chrome loads it from there.
- **Firefox 142+:** go to `about:debugging`, click **This Firefox > Load Temporary Add-on** and pick `auntiewatch-firefox-*.zip` (no need to unzip). Temporary add-ons are removed when Firefox restarts.

To build from source instead, run `python3 build.py` (`py build.py` on Windows). Builds and zips are written to `dist/`.

## Limitations
- Blocking is by domain. BBC material hosted on another site's servers is not detected.
- Client-side navigation is not counted as a new visit.
- Private windows are not covered unless you allow the extension in them.

## Licence
[MIT](LICENSE)

---

And to all the spacemen out there who are going to say this doesn't monitor TV usage... Well duh!
