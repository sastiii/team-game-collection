# G1123: Geode Pantograph

Phase 5 builds on the responsive, canvas-rendered Crystal Beginning game with
a playable Level 1 pantograph puzzle and the newly unlocked Level 2 cave.
Activate Sapphire, Amethyst, then Jade in Level 1 to open the crystal exit and
unlock the Crystal Challenge. It runs without a build step or external
JavaScript dependencies.

## Run locally

Open `src/index.html` directly in a modern browser, or serve the project root
with VS Code Live Server and open `src/index.html`.

## Project structure

- `src/index.html` — title, exploration HUD, and Level 1 and Level 2 screens
- `src/styles.css` — responsive layout, typography, and game interface
- `src/game.js` — both canvas caves, animated explorer, Level 1 puzzle, and exploration

Select **Enter the Cavern** to explore Level 1. Move with **WASD** or the
**arrow keys**; press **E** near a marked node to activate it, or near another
crystal to discover it. Activate the nodes in order **Sapphire → Amethyst →
Jade** to open the exit and unlock the Level 2 introduction. Continue to the
Crystal Challenge and select **Start Level 2** to explore its new cave, glowing
energy streams, and red, cyan, violet, and golden crystals. Press **E** near a
crystal formation to attune to it. Return to Level 1 at any time using the
in-game button. Level 2 puzzles and later levels are not part of this phase.