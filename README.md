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
- Private windows are never counted. Blocking applies in them if you allow the extension to run there.
- The failed/blocked count can include BBC requests stopped by another blocker or cancelled by the browser.

## Disclaimer
AuntieWatch is a free, non-commercial project provided purely in the public interest, to help people see and control how their own browser interacts with the BBC. It is not affiliated with or endorsed by the BBC.

It is provided "as is", without warranty of any kind. Counts may be incomplete or inaccurate and blocking may not catch everything, so don't rely on it as evidence of anything, including whether you need a TV licence. To the fullest extent permitted by law, the author accepts no liability for any loss, damage or other consequence arising from its use or from reliance on it.

## Licence
[MIT](LICENSE)

---

And to all the spacemen out there who are going to say this doesn't monitor TV usage... Well duh!
