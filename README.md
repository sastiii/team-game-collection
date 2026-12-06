# G1123: Geode Pantograph

Phase 11 continues the existing canvas game with the completed Level 1 Crystal
Beginning, the Level 2 Crystal Challenge and final gate, and the Level 3 Hidden
Geode cave with moving obstacles, secret chambers, and a crystal collection
inventory. The game runs without a build step or external JavaScript dependencies.

## Run locally

Open `src/index.html` in a modern browser, or serve the project root with VS
Code Live Server.

## Project structure

- `src/index.html` - title, exploration HUD, and level introduction screens
- `src/styles.css` - responsive layout, typography, and game interface
- `src/game.js` - cave environments, explorer, puzzles, and progression

## Controls and progression

Move with **WASD** or the **arrow keys**. Press **E** near a marked node to
activate it, a Level 1 or 2 crystal to attune to it, or a Level 3 crystal to
collect it. Press **E** at a Level 3 secret entrance to reveal its chamber.

In Level 1, activate **Sapphire -> Amethyst -> Jade** to open the exit and
unlock Level 2. In Level 2, activate **Ruby -> Tideglass -> Duskstone ->
Sunshard -> Viridian**, open each matching color barrier, then reach the
northern exit gate and press **E**. Level 2 completion unlocks the Level 3
introduction.

In Level 3, avoid the drifting crystal platforms, swinging shard, rotating
geode, and moving energy barrier. Collisions stop the explorer and show a
nearby hint; wait for moving hazards to pass or move around them. Collect the
glowing pink, blue, purple, green, and gold crystals with **E**. Rare crystals
in hidden chambers award bonus points. The Level 3 HUD shows the inventory,
score, rare finds, and prior attunement progress.

Progress is saved in this browser. **Restart Level 3** returns the explorer to
the cave entrance while keeping discoveries, collected crystals, and score.
**Restart Expedition** from Level 1 clears saved progress.
