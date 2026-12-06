# G1123: Geode Pantograph

Phase 7 builds on the responsive, canvas-rendered Crystal Beginning game with
the Level 1 puzzle, a new Level 2 cave, a five-node Level 2 pantograph, and
four matching color energy barriers.
Activate Sapphire, Amethyst, then Jade in Level 1 to unlock the Crystal
Challenge. It runs without a build step or external JavaScript dependencies.

## Run locally

Open `src/index.html` directly in a modern browser, or serve the project root
with VS Code Live Server and open `src/index.html`.

## Project structure

- `src/index.html` — title, exploration HUD, and Level 1 and Level 2 screens
- `src/styles.css` — responsive layout, typography, and game interface
- `src/game.js` — both canvas caves, explorer, and ordered pantograph puzzles

Select **Enter the Cavern** to explore Level 1. Move with **WASD** or the
**arrow keys**; press **E** near a marked node to activate it, or near another
crystal to discover it. Activate the nodes in order **Sapphire → Amethyst →
Jade** to open the exit and unlock the Level 2 introduction. Continue to the
Crystal Challenge and select **Start Level 2** to explore its new cave and
glowing streams. Activate the five nodes in order **Ruby → Tideglass →
Duskstone → Sunshard → Viridian** to connect their colored energy beams to the
central crystal. Each node powers a matching barrier switch: Ruby / red,
Tideglass / blue, Viridian / green, and Duskstone / purple. Approach a powered
switch and press **E** to deactivate its barrier and open the path. Switches
used too early explain which node is still needed. Press **E** near other
crystal formations to attune to them. Use **Restart Level 2** to reset its
nodes, switches, and discoveries, or return to Level 1 at any time. The Level
2 final completion system and later levels are not part of this phase.