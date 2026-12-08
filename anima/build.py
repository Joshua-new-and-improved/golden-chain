#!/usr/bin/env python3
"""Build Anima: bundle src/*.js into content-hashed packs, wire them into app.js,
version the service worker and cache-bust index.html. Run from the repo root: python3 build.py"""
import hashlib, json, pathlib, re

ROOT = pathlib.Path(__file__).resolve().parent
SRC, PACKS = ROOT / "src", ROOT / "packs"
GROUPS = {"readings": ["readings1.js", "readings2.js", "readings3.js"],
          "academy": ["academy1.js", "academy2.js", "academy3.js", "academy4.js"],
          "series": ["series.js"], "terms": ["terms.js"], "questions": ["questions.js"]}
h8 = lambda b: hashlib.sha256(b).hexdigest()[:10]

PACKS.mkdir(exist_ok=True)
for old in PACKS.glob("*.js"):
    old.unlink()
files = {}
for name, parts in GROUPS.items():
    body = "\n".join((SRC / p).read_text(encoding="utf-8") for p in parts).encode()
    fn = f"packs/{name}.{h8(body)}.js"
    (ROOT / fn).write_bytes(body)
    files[name] = fn

app = (ROOT / "app.js").read_text(encoding="utf-8")
app = re.sub(r"/\*PACKS\*/.*?/\*END\*/", "/*PACKS*/" + json.dumps(files, separators=(",", ":")) + "/*END*/", app, flags=re.S)
(ROOT / "app.js").write_text(app, encoding="utf-8")

css_v, js_v = h8((ROOT / "app.css").read_bytes()), h8(app.encode())
idx = (ROOT / "index.html").read_text(encoding="utf-8")
idx = re.sub(r'href="app\.css(\?v=\w+)?"', f'href="app.css?v={css_v}"', idx)
idx = re.sub(r'src="app\.js(\?v=\w+)?"', f'src="app.js?v={js_v}"', idx)
(ROOT / "index.html").write_text(idx, encoding="utf-8")

fonts = sorted("fonts/" + f.name for f in (ROOT / "fonts").glob("*.woff2"))
pre = ", ".join(json.dumps(x) for x in list(files.values()) + fonts + [f"app.css?v={css_v}", f"app.js?v={js_v}"])
ver = h8((css_v + js_v + "".join(files.values())).encode())
sw = (ROOT / "sw.src.js").read_text(encoding="utf-8").replace("__VER__", ver).replace("__PRECACHE__", pre)
(ROOT / "sw.js").write_text(sw, encoding="utf-8")
print("built", ver, files)
