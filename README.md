# G1123: Geode Pantograph

Phase 3 builds on the responsive, canvas-rendered Crystal Beginning intro with
a playable cave explorer, glowing crystal interactions, and a three-node
pantograph mechanism. It runs without a build step or external JavaScript
dependencies.

## Run locally

Open `src/index.html` directly in a modern browser, or serve the project root
with VS Code Live Server and open `src/index.html`.

## Project structure

- `src/index.html` — accessible title screen, controls, and exploration HUD
- `src/styles.css` — responsive layout, typography, and game interface
- `src/game.js` — canvas cave, animated explorer, movement, and pantograph gameplay

Select **Enter the Cavern** to explore. Move with **WASD** or the **arrow
keys**; press **E** near a marked node to activate it, or near another crystal
to discover it. Activate all three pantograph nodes to connect the mechanism.
Use **Restart Expedition** to reset your position and progress, or **Return to
Title** or **Escape** to go back to the main menu. Later levels and the final
pantograph puzzle are not part of this phase.