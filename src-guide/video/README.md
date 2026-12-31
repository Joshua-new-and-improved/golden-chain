# Golden Chain video series: how Part 1 was made
Glowing line drawings, all drawn by these scripts. 1080x1920, 30 fps.
- Bodies: MakeHuman base mesh, targets, rig (assets are CC0). mhb.py, poser.py
- Clothes: cloth simulation in Blender (pip install bpy). cloth.py, figs.py, cast.py (`python3 cast.py window read ...` writes fig_*.npz)
- Hair, beards, props: hair.py, props.py; finished figures: actors.py
- Renderer (contours, hidden lines, glow): engine.py
- Part 1 scenes: part1/sc.py, sc2.py, sc3.py; captions, phone, end card, render: part1/make.py (`make.py t 1,2,3 out.png` tests frames, `make.py r 0 440 s1.mp4` renders)
- Voice: Kokoro am_michael through sherpa-onnx (part1/vo.py), word times by speech recognition (align.py). Music and sounds: part1/mus.py
- App screens filmed from the live site: part1/app3.py
Facts in Part 1: Thomas held by his family 1244-45 (sources give one to two years; the film says "about a year"); much of the Bible by heart (tradition); Catena asked for by Urban IV, begun 1263; about eighty Greek and Latin authors; Augustine on John 11:35 as printed in the app.

# Part 2: The Daily Mass (31 December 2026), with a new drawing engine
Everything is in part2/. The files of Part 1 (engine.py, cloth.py, hair.py, props.py, actors.py, poser.py, mhb.py) are still needed next to them.
- ink.py: new renderer. Contours are joined into long strokes, smoothed, tapered and weighted (thick bright outline, thin inner folds); golden glow on dark blue.
- face.py: drawn lids, irises, brows, nose, lips, folds; comma-shaped locks for hair and beards. cloth2.py: embroidery (hems, stripes, roundels, cuffs) that follows the folds.
- cast.py: new figures (reader, bound, priest, orant, orantm, judge, guard, torch; about 1 minute each, `bash q.sh`; the priest then needs `python3 remant.py`). act2.py + t4.py: finished figures. crowd.py: soldiers, light copies for crowds.
- kit.py: friezes, peacocks, mosaic floors, lamps, columns, palms, bread, chalice, eagle, shields, helmets.
- p2.py: the eleven scenes (`python3 p2.py read 2.45 0.2,2.0 0.5` tests one). make2.py: timeline, captions, phone, end card (`make2.py t 1,2,3 out.png` tests frames). r2.sh renders in about 17 minutes.
- Voice: vo2.py (am_michael), align2.py; music and sounds: mus2.py; app filming: app8.py. World map: Natural Earth (public domain).
Sources for the story: Acts of the Abitinian martyrs (Emeritus the reader: "Why did you let them in?", "sine dominico non possumus", Scriptures "in my heart"); Benedict XVI, homily at Bari, 29 May 2005 (year 304, Diocletian's ban on the Scriptures and the Sunday Eucharist, 49 Christians, proconsul Anulinus at Carthage, all killed); Butler's Lives, 11/12 February (Saturninus the priest, Sunday Mass in the house of Octavius Felix). The surviving text of the Acts was edited by Donatists; the martyrs are in the Roman Martyrology on 12 February.

## Part 2, second sound version (31 Dec 2026)

- Narrator: Qwen3-TTS (Apache-2.0), a voice designed from a written description (nobody's real voice). `sound/full.py` makes whole-script takes, `clone2.py` re-records each line four times in that voice, `cj2.py` checks every take (words, phonemes, liveliness), and `pick.json` holds the chosen take per line.
- `sound/tl.py` joins the lines and writes `tl.json`; `p3.py` and `make3.py` draw every scene from it, so the picture follows the voice.
- `sound/mus3.py` is the whole soundtrack: score in MuseScore_General (MIT) through FluidSynth, real choir and recorded effects (all CC0, see `sound/CREDITS.md`), room, ducking, limiter.
- `sound/seg.py` and `sound/lv.py` check quality and levels scene by scene. Render with `r3.sh`.
