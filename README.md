# G1123: Geode Pantograph

Phase 4 builds on the responsive, canvas-rendered Crystal Beginning game with
a playable cave explorer and a complete Level 1 pantograph puzzle. Activate
Sapphire, Amethyst, then Jade to open the crystal exit. It runs without a build
step or external JavaScript dependencies.

## Run locally

Open `src/index.html` directly in a modern browser, or serve the project root
with VS Code Live Server and open `src/index.html`.

## Project structure

- `src/index.html` — accessible title, exploration HUD, and Level 1 victory screen
- `src/styles.css` — responsive layout, typography, and game interface
- `src/game.js` — canvas cave, animated explorer, ordered puzzle, and sound effects

Select **Enter the Cavern** to explore. Move with **WASD** or the **arrow
keys**; press **E** near a marked node to activate it, or near another crystal
to discover it. Activate the marked nodes in the order **Sapphire → Amethyst →
Jade** to connect the pantograph and unlock the exit gate. The Continue button
returns to exploration in the completed Level 1 chamber. Use **Restart
Expedition** to reset your progress, or **Return to Title** or **Escape** to go
back to the main menu. Later levels are not part of this phase.