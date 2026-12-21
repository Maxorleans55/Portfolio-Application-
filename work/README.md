# 3D Work: spine view

An immersive full-screen view of the portfolio's projects: glass cards spiral around a 3D spine and the camera travels down it as you scroll, drag or use the arrow keys. It opens from **3D Work** in the main nav or **Spine 3D** in the projects section.

Built on [spine-portfolio](https://github.com/qinxinyu0408/spine-portfolio) by qinxinyu0408 (MIT, see `LICENSE`), re-themed to the portfolio's HUD red.

## Updating the cards

The cards are generated from the project cards in `../index.html`:

```bash
python3 work/sync-content.py
```

Set each project's colour and category in `CONFIG` at the top of that script. To give a card a picture, put it in `work/images/`, run `python3 work/pack.py`, and set its image name in `CONFIG`.

## Credits and licences

- Page code: MIT, © 2026 qinxinyu0408 (`LICENSE`)
- three.js r149: MIT (`vendor/LICENSE.txt`)
- Oxanium font: SIL Open Font License 1.1 (`fonts/OFL.txt`)
- Spine model (`model/spine.js`): BodyParts3D, © The Database Center for Life Science, **CC BY-SA 2.1 Japan** (`model/LICENSE.md`). The licence requires the credit line in the corner of the page, so keep it.
