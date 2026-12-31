# Anime look (31 Dec 2026)

- `gen.py` draws the pictures with Animagine XL 4.0 (CreativeML Open RAIL++-M) and the SDXL-Lightning 8-step speed-up, on the processor (about 2 minutes a picture). `fuse.py` merges the speed-up into the model once. `pr.py` holds the prompts; `g4.py name:seed` runs them.
- `prep.py` sharpens a picture (Real-ESRGAN anime, BSD-3) and finds its depth (Depth Anything V2 Small, Apache-2.0).
- `mov.py` makes a picture live: camera depth, drifting clouds, wind, light rays, dust, flying pages.
- `clip.py` is the 17-second test "Without Sunday", timed to the Part 2 voice (`part2/tl.json`) and sound.
- No artist, studio or existing character is named in any prompt.

## Part 2 as a full anime film (56 s)

Order of work (each step alone: the machine has 6 GB of memory and 2 cores):

1. `gen.py` + `pr2.py` (`g9.py name:seed`) draw one picture per scene. `g14.py`/`g15.py` repaint a part of a picture (the loaf and the priest's robe).
2. `anim.py jobs.json` makes the people in each picture move: Wan2.1-Fun-V1.1-1.3B-InP with the 4-step change from TurboWan2.1 (both Apache-2.0), 25-33 drawings a scene at 432x768, about 5 minutes each. `dlw.py` fetches the files; `wan.py` holds the model code. Prompts are in `jobs*.json` (`jobs4.json`: the second walk and the judge were kept, the fire and the sky were not).
3. `up.py name[:frames]` sharpens the drawings to phone size. `fixhorn.py` paints out one loose page that looked like a horn.
4. `reel.py` + `shots.py` put the film together at 30 fps: in-between drawings (optical flow), light, dust, burning pages, the breaking of the bread, the judge's mouth (follows the voice), the days and nights over the sea, the real app on the phone, captions and end card. `python3 reel.py t 1.0,2.0 out.png` draws test frames; `python3 reel.py r 0 850 h1.mp4` renders frames 0-849.
5. Sound is the finished Part 2 mix (`aud/final3.wav`), unchanged. `mo.py` measures how much each scene moves.

Paths in the scripts point to the working folder of that day (`/home/claude/vid/...`); the models and drawings are not kept in this repository.
