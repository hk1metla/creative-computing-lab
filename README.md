# Creative Computing Lab

Two interactive browser projects that explore drawing tools, stateful interfaces and 2D physics.

**JavaScript · p5.js · Matter.js · HTML/CSS**

| Project | What it demonstrates | Open locally |
| --- | --- | --- |
| Drawing app | Freehand, lines, spray, symmetry, eraser, geometric shapes, palette and image export | `/drawing-app/` |
| Physics pool | Cue interaction, collision simulation, ball arrangements, keyboard/mouse controls and game timer | `/physics-pool/` |

## Run

```bash
python -m http.server 8000
```

Open `http://localhost:8000/` for the project gallery. The two applications run in the browser. No database, account or server-side processing is required. The bundled p5.js, p5 DOM and Matter.js files retain their upstream headers. External fonts/icons are cosmetic and require internet access.

## Design notes

The drawing app uses one object per tool, a toolbox for selection and a shared palette. The pool application separates ball construction, table/cushion geometry, cue control and timing. These implementations are useful examples of event-driven state, geometry and decomposing interactive programs.

## Verification and limits

The pool timer starts once, stops cleanly and retains elapsed time on screen. The canvas was checked in Chromium at 1280 and 390 pixels wide. At phone width the 1200-pixel physics canvas renders at 366 pixels wide. Both applications loaded without a JavaScript page error. All nine drawing tool buttons were present and a focused tool could be selected with Enter.

![The running pool simulation with cushions, pockets and ball positions](assets/pool-table.jpg)

## Source and maintenance

Recovered implementations from Shahzaib Naeem’s project backups, maintained for public review. See [SOURCES.md](SOURCES.md) for origins, third-party components and preparation changes. Run records describe software checks, not independently validated research outcomes.
