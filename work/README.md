# 3D Work: quantum core view

An immersive full-screen view of the portfolio's projects: glass cards spiral around a quantum-computer core (tiered plates, chips, a lit glass core and two fibre-optic cables) and the camera travels down it as you scroll, drag or use the arrow keys. Open it from **3D Work** in the main nav or **Spine 3D** in the projects section.

The same page also runs as the main portfolio's background: `bg3d.js` loads `work/index.html?bg&nowater`, which hides the cards and UI and follows the parent page's scroll and mouse.

Built on [spine-portfolio](https://github.com/qinxinyu0408/spine-portfolio) by qinxinyu0408 (MIT, see `LICENSE`). Changes: the BodyParts3D spine model was replaced with the procedural quantum core (search `quantum core` in `index.html`), the scene was re-themed to the portfolio's HUD red, card spacing was tightened for 16 cards, and the background mode was added.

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
