![Creative Computing Lab](assets/banner.svg)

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

Application JavaScript was syntax-checked and active HTML asset references were checked. Full interaction across browsers, touch layouts, audio and visual rendering has not been automated. These are maintained prototypes, not claims of production readiness or a complete official rules engine.

Future improvements: accessible keyboard navigation, responsive canvas sizing, explicit input-state tests, physics parameter documentation and a short demonstration recorded from the running app.


## Source and maintenance

Recovered implementations from Shahzaib Naeem’s project backups, maintained for public review. See [SOURCES.md](SOURCES.md) for origins, third-party components and preparation changes. Run records describe software checks, not independently validated research outcomes.
