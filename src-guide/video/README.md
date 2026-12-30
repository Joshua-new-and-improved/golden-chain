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
