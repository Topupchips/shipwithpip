# pixeltl: pixel-art timeline reels

`python3 core.py specs/ID.json out.mp4 [--sheet sheet.png] [--only-sheet]`

- `core.py`: lens zoom, timestamp tags, callout labels, end card, sound, render (720x1280, 30 fps, about 15 s per reel).
- `kits/`: scene types. Each has an outside (intro/outro) scene and a cross-section world whose elements are switched on and off by beats.
- `specs/`: one JSON per reel. Queue order lives in `state/timeline_queue.json`.
- Font: Press Start 2P (SIL Open Font License, see PressStart2P-LICENSE.txt).
