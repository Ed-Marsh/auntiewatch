#!/usr/bin/env python3
"""Build Chrome and Firefox packages from src/ into dist/."""
import json, shutil, os
icons = {s: f"icons/{s}.png" for s in ("16", "32", "48", "128")}
home = "https://github.com/Ed-Marsh/auntiewatch"
base = dict(manifest_version=3, name="AuntieWatch", version="1.0.0",
  description="See how often your browser talks to Auntie, and block her if you like. Unofficial, not affiliated with the BBC.",
  homepage_url=home, icons=icons,
  permissions=["storage", "unlimitedStorage", "webRequest", "declarativeNetRequest", "tabs"],
  host_permissions=["<all_urls>"],
  action=dict(default_popup="dashboard.html", default_title="AuntieWatch", default_icon=icons),
  content_scripts=[dict(matches=["http://*/*", "https://*/*"], js=["links.js"], all_frames=True, run_at="document_idle")])
targets = {
  "chrome": dict(background=dict(service_worker="background.js"), minimum_chrome_version="110"),
  "firefox": dict(background=dict(scripts=["background.js"]), browser_specific_settings=dict(gecko=dict(
      id="auntiewatch@ed-marsh.github.io", strict_min_version="142.0",
      data_collection_permissions=dict(required=["none"]))))}
os.chdir(os.path.dirname(os.path.abspath(__file__)))
for name, extra in targets.items():
    out = f"dist/{name}"
    shutil.rmtree(out, ignore_errors=True)
    shutil.copytree("src", out)
    with open(f"{out}/manifest.json", "w") as f:
        json.dump({**base, **extra}, f, indent=2)
    shutil.make_archive(f"dist/auntiewatch-{name}-{base['version']}", "zip", out)
    print(f"dist/auntiewatch-{name}-{base['version']}.zip")
