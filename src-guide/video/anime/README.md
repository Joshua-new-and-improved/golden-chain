# Anime look (31 Dec 2026)

- `gen.py` draws the pictures with Animagine XL 4.0 (CreativeML Open RAIL++-M) and the SDXL-Lightning 8-step speed-up, on the processor (about 2 minutes a picture). `fuse.py` merges the speed-up into the model once. `pr.py` holds the prompts; `g4.py name:seed` runs them.
- `prep.py` sharpens a picture (Real-ESRGAN anime, BSD-3) and finds its depth (Depth Anything V2 Small, Apache-2.0).
- `mov.py` makes a picture live: camera depth, drifting clouds, wind, light rays, dust, flying pages.
- `clip.py` is the 17-second test "Without Sunday", timed to the Part 2 voice (`part2/tl.json`) and sound.
- No artist, studio or existing character is named in any prompt.
