# G1123: Geode Pantograph

Phase 13 continues the existing canvas game with the completed Level 1 Crystal
Beginning, the Level 2 Crystal Challenge and final gate, and the Level 3 Hidden
Geode cave with moving obstacles, secret chambers, crystal collection, and an
ordered final pantograph. Level 4 adds the Crystal Master vault with elevated
terraces, ancient crystal doors, and rare formations. Phase 14 adds an
eight-node Crystal Master pantograph, two ordered connection patterns, and
pink, blue, purple, and gold crystal offerings. The game runs without a build
step or external JavaScript dependencies.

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
in hidden chambers award bonus points. Discover all three hidden chambers and
keep one available crystal of each color to awaken the final pantograph.
Activate **Rose -> Tide -> Verdant -> Dusk -> Sun** in order; each node spends
one matching crystal. Once the giant geode and exit gate awaken, reach the gate
and press **E** to complete Level 3 and unlock Level 4. The Level 3 HUD shows
available and used crystals, score, rare finds, and puzzle progress.

Completing Level 3 unlocks the Level 4 introduction. In the Crystal Master
vault, explore the elevated paths, ancient doors, wall symbols, and red, gold,
cyan, violet, and white geodes. Activate the eight nodes in the displayed
Crown Arc and Root Arc order to awaken the Master Crystal. Four marked nodes
consume one carried pink, blue, purple, or gold crystal; collect any missing
shards in the Hidden Geode and return. The reset control refunds crystals
offered to the Level 4 puzzle, and node progress is saved.

Progress is saved in this browser. **Restart Level 3** returns the explorer to
the cave entrance while keeping discoveries, collected crystals, spent
crystals, puzzle progress, and score. **Restart Expedition** from Level 1
clears saved progress. Restarting Level 4 returns to its entrance while
preserving the carried score, inventory, and unlock.
