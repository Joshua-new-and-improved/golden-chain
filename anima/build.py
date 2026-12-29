#!/usr/bin/env python3
"""Build Anima: bundle src/*.js into content-hashed packs, wire them into app.js,
version the service worker and cache-bust index.html. Run from the repo root: python3 build.py"""
import hashlib, json, pathlib, re, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent / "tools"))
from summa_lib import extract, question, clean, P as SUMMA_PARTS

ROOT = pathlib.Path(__file__).resolve().parent
SRC, PACKS = ROOT / "src", ROOT / "packs"
GROUPS = {"readings": ["readings1.js", "readings2.js", "readings3.js", "deep-advent.js","deep-christmas.js","deep-ordinary.js","deep-lent.js","deep-easter.js","memory.js","theory1.js","theory2.js", "fields.js"],
          "academy": ["academy1.js", "academy2.js", "academy3.js", "academy4.js", "academy-core-deep.js", "academy-core-new.js", "academy-theory1.js", "academy-theory2.js", "academy-depth1.js", "academy-depth2.js", "academy-y1a.js", "academy-y1b.js", "academy-y1c.js", "academy-y1d.js", "academy-y1e.js", "academy-phi1.js", "academy-phi2.js", "academy-phi3.js", "academy-302a.js", "academy-302b.js", "academy-302c.js", "academy-303.js", "academy-305.js", "academy-201a.js", "academy-201b.js", "academy-202.js", "academy-203.js", "academy-203b.js", "academy-304.js", "academy-401.js", "academy-306.js", "academy-301a.js", "academy-301b.js", "academy-figs.js", "programme.js"],
          "series": ["series.js"], "terms": ["terms.js"], "questions": ["questions.js"],
          "heart": sorted(f.name for f in SRC.glob("heart*.js")), "three": ["scene3d.js", "scenes-brain.js", "scenes-cell.js"]}
h8 = lambda b: hashlib.sha256(b).hexdigest()[:10]

# --- exact Summa quotations for the readings (verified against the Benziger text) ---
Q = json.loads((SRC / "quotes.json").read_text(encoding="utf-8"))
gen = {}
for rid, (part, q, a, start, end) in Q.items():
    gen[rid] = {"ref": f"ST {part} q.{q} a.{a}", "text": extract(part, q, a, start, end)}
(SRC / "quotes.gen.js").write_text("A.pack(\"readings\", A => { const Q = " + json.dumps(gen, ensure_ascii=False) +
    "; A.readings.forEach(r => { if (Q[r.id]) r.th.quote = Q[r.id]; }); });\n", encoding="utf-8")
GROUPS["readings"] = GROUPS["readings"] + ["quotes.gen.js"]

PACKS.mkdir(exist_ok=True)
for old in PACKS.glob("*.js"):
    old.unlink()
files = {}
for name, parts in GROUPS.items():
    body = "\n".join((SRC / p).read_text(encoding="utf-8") for p in parts).encode()
    fn = f"packs/{name}.{h8(body)}.js"
    (ROOT / fn).write_bytes(body)
    files[name] = fn
# the 3D brain model (fsaverage/ENIGMA Toolbox, BSD-3; ggseg3d, MIT)
for old in PACKS.glob("brain.*.json"): old.unlink()
brain = (SRC / "brain.json").read_bytes()
files["brain"] = f"packs/brain.{h8(brain)}.json"
(ROOT / files["brain"]).write_bytes(brain)

# --- full Summa questions cited anywhere in the content (public domain, Benziger 1947) ---
STDIR = PACKS / "st"; STDIR.mkdir(exist_ok=True)
for old in STDIR.glob("*.json"): old.unlink()
alltext = "\n".join((SRC / f).read_text(encoding="utf-8") for f in sum(GROUPS.values(), []))
need = set()
for m in re.finditer(r"(?:ST\s+|Summa Theologiae\*\s+)(I-II|II-II|III|I)\b([^\"\n]{0,120})", alltext):
    part = m.group(1)
    for qm in re.finditer(r"qq?\.\s?(\d+)(?:[–-](\d+))?", m.group(2)):
        a, b = int(qm.group(1)), int(qm.group(2) or qm.group(1))
        for q in range(a, b + 1): need.add((part, q))
for rid, (part, q, a, s1, e1) in Q.items(): need.add((part, q))
for lid in re.finditer(r'refs:"ST (I-II|II-II|III|I) qq?\.(\d+)(?:[–-](\d+))?', alltext):
    for q in range(int(lid.group(2)), int(lid.group(3) or lid.group(2)) + 1): need.add((lid.group(1), q))
nst = 0
for part, q in sorted(need):
    try: d = question(part, q)
    except FileNotFoundError: continue
    out = {"p": part, "q": q, "t": d.get("title", ""), "i": clean(" ".join(d.get("outer", {}).get("text", [])[:1])), "a": {}}
    for k, art in d.get("article", {}).items():
        out["a"][k] = {"t": clean((art.get("title") or [""])[0]),
                       "o": [clean(" ".join(o["text"])) for o in art.get("objections", {}).values()],
                       "c": clean(" ".join(art.get("counter", []))),
                       "b": [clean(x) for x in art.get("body", [])],
                       "r": [clean(" ".join(r["text"])) for r in art.get("replies", {}).values()]}
    (STDIR / f"{SUMMA_PARTS[part]}-{q}.json").write_text(json.dumps(out, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    nst += 1
print("summa questions bundled:", nst)

app = (ROOT / "app.js").read_text(encoding="utf-8")
app = re.sub(r"/\*PACKS\*/.*?/\*END\*/", "/*PACKS*/" + json.dumps(files, separators=(",", ":")) + "/*END*/", app, flags=re.S)
(ROOT / "app.js").write_text(app, encoding="utf-8")

css_v, js_v = h8((ROOT / "app.css").read_bytes()), h8(app.encode())
idx = (ROOT / "index.html").read_text(encoding="utf-8")
idx = re.sub(r'href="app\.css(\?v=\w+)?"', f'href="app.css?v={css_v}"', idx)
idx = re.sub(r'src="app\.js(\?v=\w+)?"', f'src="app.js?v={js_v}"', idx)
ncss_v, njs_v = h8((ROOT / "native.css").read_bytes()), h8((ROOT / "native.js").read_bytes())
idx = re.sub(r'href="native\.css(\?v=\w+)?"', f'href="native.css?v={ncss_v}"', idx)
idx = re.sub(r'src="native\.js(\?v=\w+)?"', f'src="native.js?v={njs_v}"', idx)
pcss_v, pjs_v = h8((ROOT / "polish.css").read_bytes()), h8((ROOT / "polish.js").read_bytes())
idx = re.sub(r'href="polish\.css(\?v=\w+)?"', f'href="polish.css?v={pcss_v}"', idx)
idx = re.sub(r'src="polish\.js(\?v=\w+)?"', f'src="polish.js?v={pjs_v}"', idx)
(ROOT / "index.html").write_text(idx, encoding="utf-8")

fonts = sorted("fonts/" + f.name for f in (ROOT / "fonts").glob("*.woff2"))
pre = ", ".join(json.dumps(x) for x in list(files.values()) + fonts + [f"app.css?v={css_v}", f"app.js?v={js_v}", f"native.css?v={ncss_v}", f"native.js?v={njs_v}", f"polish.css?v={pcss_v}", f"polish.js?v={pjs_v}"])
ver = h8((css_v + js_v + "".join(files.values())).encode())
sw = (ROOT / "sw.src.js").read_text(encoding="utf-8").replace("__VER__", ver).replace("__PRECACHE__", pre)
(ROOT / "sw.js").write_text(sw, encoding="utf-8")
print("built", ver, files)
