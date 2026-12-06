# G1123: Geode Pantograph

Phase 8 builds on the responsive, canvas-rendered Crystal Beginning game with
the Level 1 puzzle, a new Level 2 cave, a five-node Level 2 pantograph, four
matching color energy barriers, solid and moving crystal obstacles, and a
final exit-gate challenge.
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
Tideglass / blue, Viridian / green, and Duskstone / purple. Approach each
powered switch and press **E** to open its path. Navigate around solid geodes,
crystal spikes, and a drifting crystal. After all four paths are open, reach
the northern exit gate and press **E** to complete Level 2. Completion unlocks
Level 3's progression status only; its environment is not included. Progress
is saved in this browser. Use **Restart Level 2** to reset an unfinished
challenge, or **Restart Expedition** from Level 1 to clear all saved progress.
