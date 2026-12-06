# G1123: Geode Pantograph

Phase 2 builds on the responsive, canvas-rendered Crystal Beginning intro with
a playable cave explorer, keyboard movement, and glowing crystal interactions.
It runs without a build step or external JavaScript dependencies.

## Run locally

Open `src/index.html` directly in a modern browser, or serve the project root
with VS Code Live Server and open `src/index.html`.

## Project structure

- `src/index.html` — accessible title screen, controls, and explorer HUD
- `src/styles.css` — responsive layout, typography, and game interface
- `src/game.js` — canvas cave, animated explorer, movement, and crystal interactions

Select **Enter the Cavern** to explore. Move with **WASD** or the **arrow
keys**; press **E** near a crystal to attune to it. Use **Restart Expedition**
to reset your position and discoveries, or **Return to Title** or **Escape**
to go back to the main menu. Later levels and pantograph mechanics are not
part of this phase.