"""Helpers for reading the public-domain Summa JSON (Benziger 1947, via github.com/Jacob-Gray/summa.json)."""
import json, re, os
J = os.environ.get("SUMMA_JSON", "/home/claude/ext/summa.json/json")
P = {"I": "FP", "I-II": "FS", "II-II": "SS", "III": "TP"}
def clean(t):
    t = re.sub(r"\[(\d+)\]", r"\1", t)            # Question [50] -> Question 50
    t = re.sub(r"\s+", " ", t).replace(" ---", "—").replace("---", "—")
    return t.strip()
def question(part, q):
    return json.load(open(f"{J}/{P[part]}/{P[part]}-Question-{q}.json", encoding="utf-8"))
def article_text(part, q, a):
    d = question(part, q)["article"][str(a)]
    segs = [clean(" ".join(d["body"]))] + [clean(" ".join(r["text"])) for r in d.get("replies", {}).values()]
    segs += [clean(" ".join(o["text"])) for o in d.get("objections", {}).values()] + [clean(" ".join(d.get("counter", [])))]
    return " ".join(segs)
def extract(part, q, a, start, end):
    t = article_text(part, q, a)
    i = t.find(start)
    if i < 0: raise ValueError(f"start not found in {part} q.{q} a.{a}: {start!r}")
    j = t.find(end, i)
    if j < 0: raise ValueError(f"end not found in {part} q.{q} a.{a}: {end!r}")
    return t[i:j + len(end)]
