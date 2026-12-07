# G1123: Geode Pantograph

Phase 13 continues the existing canvas game with the completed Level 1 Crystal
Beginning, the Level 2 Crystal Challenge and final gate, and the Level 3 Hidden
Geode cave with moving obstacles, secret chambers, crystal collection, and an
ordered final pantograph. Level 4 adds the Crystal Master vault with elevated
terraces, ancient crystal doors, and rare formations. Phase 14 adds an
eight-node Crystal Master pantograph, two ordered connection patterns, and
pink, blue, purple, and gold crystal offerings. Phase 15 adds a three-minute
timed Level 4 challenge, pause and retry controls, challenge scoring, completion
bonuses, and a saved personal best. The game runs without a build step or
external JavaScript dependencies. Phase 16 adds the awakened Master Crystal
gate, a final Level 4 completion screen, and a saved Level 5 unlock marker
that leads into Phase 17's unlocked Level 5 introduction and final cave
environment. Phase 17 adds the branching Geode Final Challenge cavern. Phase
18 adds its timed, three-stage final pantograph, crystal offerings, scoring,
retry and save support, master geode activation, and openable final gate.
Phase 19 adds saved final win and timeout screens with campaign score and
crystal summaries, retry, full replay, and main-menu actions.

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
offered to the Level 4 puzzle, and node progress is saved. Starting the timed
challenge begins a three-minute countdown. Press **P** or use the pause button
to pause; changing levels or switching browser tabs also pauses the timer.
Attuned nodes award 100 points, each new connection awards 40, rare offered
shards award 150, and completing the pattern awards 500 plus 5 points per
remaining second. The HUD shows the challenge score and personal best. Retry
starts a fresh attempt and returns offered crystals; the best score is retained.
After the challenge, continue to the newly opened central Crystal Gate and
press **E** to complete Level 4. The victory screen shows the final score,
time bonus, and collected/rare/offered crystal totals. Completing Level 4
unlocks Level 5. The victory screen's Continue button returns to the completed
Level 4 vault, while **Enter Level 5** opens the final-level introduction.

After completing Level 4, enter **Level 5 – Geode Final Challenge** from the
victory screen or the Level 4 HUD. The five-minute timer starts when you begin
the level. Activate **Ember -> Verdant -> Tide -> Violet**, then **Sun ->
Emberglass -> Mirror -> Echo**, then **West Anchor -> North Anchor -> East
Anchor -> Master Heart**. Offer one available gold crystal at Sun and one
purple crystal at Echo; rare offered crystals earn extra points. Incorrect
nodes give a sequence hint and do not consume shards. Node activations,
connections, rare crystal offerings, stage clears, completion, and remaining
time all contribute to the Level 5 score. The HUD shows the current stage,
full sequence, node progress, score, timer, and personal best.

Press **P** or use the pause button to pause the timer. Leaving Level 5 or
switching browser tabs pauses countdown progress. The reset button returns
offered crystals and starts a fresh attempt while preserving the Level 5
personal best; progress and remaining time are saved. If a required gold or
purple shard is missing, return to Level 3 to collect another. Completing all
three stages awakens the central geode, opens the northern crystal gate, and
displays **FINAL CHALLENGE COMPLETED!** in the cave, then opens the final
victory screen. If the timer expires, the game-over screen reports the failed
Level 5 challenge and its score. Both results are saved; retry returns offered
crystals and restarts Level 5, **Play Again** resets the complete expedition,
and **Main Menu** returns to the title without deleting saved progress.

Progress is saved in this browser. **Restart Level 3** returns the explorer to
the cave entrance while keeping discoveries, collected crystals, spent
crystals, puzzle progress, and score. **Restart Expedition** from Level 1
clears saved progress. Restarting Level 4 returns to its entrance while
preserving the carried score, inventory, and unlock.
