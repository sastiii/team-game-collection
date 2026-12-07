(() => {
  'use strict';

  const canvas = document.getElementById('cave-canvas');
  const gameShell = document.querySelector('.game-shell');
  const context = canvas.getContext('2d', { alpha: false });
  const homeScreen = document.getElementById('home-screen');
  const arrivalScreen = document.getElementById('arrival-screen');
  const victoryScreen = document.getElementById('victory-screen');
  const levelTwoVictoryScreen = document.getElementById('level-two-victory-screen');
  const levelThreeVictoryScreen = document.getElementById('level-three-victory-screen');
  const levelTwoIntroScreen = document.getElementById('level-two-intro-screen');
  const levelThreeIntroScreen = document.getElementById('level-three-intro-screen');
  const levelFourIntroScreen = document.getElementById('level-four-intro-screen');
  const levelFourPauseScreen = document.getElementById('level-four-pause-screen');
  const levelFourResultsScreen = document.getElementById('level-four-results-screen');
  const levelFourVictoryScreen = document.getElementById('level-four-victory-screen');
  const levelFiveIntroScreen = document.getElementById('level-five-intro-screen');
  const finalWinScreen = document.getElementById('final-win-screen');
  const finalLoseScreen = document.getElementById('final-lose-screen');
  const startButton = document.getElementById('start-button');
  const returnButton = document.getElementById('return-button');
  const restartButton = document.getElementById('restart-button');
  const continueButton = document.getElementById('continue-button');
  const continueToLevelThreeButton = document.getElementById('continue-to-level-three-button');
  const continueAfterLevelThreeButton = document.getElementById('continue-after-level-three-button');
  const startLevelFourFromVictoryButton = document.getElementById('start-level-four-from-victory-button');
  const returnFromLevelTwoVictoryButton = document.getElementById('return-from-level-two-victory-button');
  const returnFromLevelThreeButton = document.getElementById('return-from-level-three-button');
  const startLevelThreeButton = document.getElementById('start-level-three-button');
  const startLevelFourButton = document.getElementById('start-level-four-button');
  const pauseLevelFourButton = document.getElementById('pause-level-four-button');
  const resumeLevelFourButton = document.getElementById('resume-level-four-button');
  const continueLevelFourButton = document.getElementById('continue-level-four-button');
  const retryLevelFourButton = document.getElementById('retry-level-four-button');
  const returnFromLevelFourResultsButton = document.getElementById('return-from-level-four-results-button');
  const continueAfterLevelFourVictoryButton = document.getElementById('continue-after-level-four-victory-button');
  const enterLevelFiveFromVictoryButton = document.getElementById('enter-level-five-from-victory-button');
  const startLevelFiveButton = document.getElementById('start-level-five-button');
  const returnFromLevelFiveButton = document.getElementById('return-from-level-five-button');
  const playAgainButton = document.getElementById('play-again-button');
  const finalWinMainMenuButton = document.getElementById('final-win-main-menu-button');
  const retryFinalChallengeButton = document.getElementById('retry-final-challenge-button');
  const finalLoseMainMenuButton = document.getElementById('final-lose-main-menu-button');
  const levelFourPauseTitle = document.getElementById('level-four-pause-title');
  const levelFourResultsTitle = document.getElementById('level-four-results-title');
  const levelFourResultsCopy = document.getElementById('level-four-results-copy');
  const levelFourResultsCaption = document.getElementById('level-four-results-caption');
  const levelFourFinalScore = document.getElementById('level-four-final-score');
  const levelFourTimeBonusLabel = document.getElementById('level-four-time-bonus');
  const levelFourResultBestScore = document.getElementById('level-four-result-best-score');
  const levelFourPausedTime = document.getElementById('level-four-paused-time');
  const levelFiveStageStatus = document.getElementById('level-five-stage-status');
  const levelFiveSequence = document.getElementById('level-five-sequence');
  const levelFiveRequirementStatus = document.getElementById('level-five-requirement-status');
  const levelFivePuzzleDetails = document.getElementById('level-five-puzzle-details');
  const resetLevelFivePuzzleButton = document.getElementById('reset-level-five-puzzle-button');
  const levelFourVictoryScore = document.getElementById('level-four-victory-score');
  const levelFourVictoryTimeBonus = document.getElementById('level-four-victory-time-bonus');
  const levelFourVictoryCrystalSummary = document.getElementById('level-four-victory-crystal-summary');
  const levelFourVictoryStatus = document.getElementById('level-four-victory-status');
  const finalWinScore = document.getElementById('final-win-score');
  const finalWinLevelFiveScore = document.getElementById('final-win-level-five-score');
  const finalWinCrystalTotal = document.getElementById('final-win-crystal-total');
  const finalWinHighScore = document.getElementById('final-win-high-score');
  const finalLoseLevel = document.getElementById('final-lose-level');
  const finalLoseChallengeResult = document.getElementById('final-lose-challenge-result');
  const finalLoseScore = document.getElementById('final-lose-score');
  const finalLoseLevelFiveScore = document.getElementById('final-lose-level-five-score');
  const finalLoseCrystalTotal = document.getElementById('final-lose-crystal-total');
  const finalLoseHighScore = document.getElementById('final-lose-high-score');
  const exploreLevelOneButton = document.getElementById('explore-level-one-button');
  const startLevelTwoButton = document.getElementById('start-level-two-button');
  const enterLevelThreeButton = document.getElementById('enter-level-three-button');
  const enterLevelFourButton = document.getElementById('enter-level-four-button');
  const enterLevelFiveButton = document.getElementById('enter-level-five-button');
  const returnFromLevelTwoButton = document.getElementById('return-from-level-two-button');
  const returnFromLevelFourButton = document.getElementById('return-from-level-four-button');
  const enterLevelTwoButton = document.getElementById('enter-level-two-button');
  const returnLevelOneButton = document.getElementById('return-level-one-button');
  const statusLabel = document.getElementById('status-label');
  const playerStatus = document.getElementById('player-status');
  const mechanismStatus = document.getElementById('mechanism-status');
  const arrivalEyebrow = document.getElementById('arrival-eyebrow');
  const arrivalTitleLead = document.getElementById('arrival-title-lead');
  const arrivalTitlePrefix = document.getElementById('arrival-title-prefix');
  const arrivalTitleTail = document.getElementById('arrival-title-tail');
  const arrivalCopy = document.getElementById('arrival-copy');
  const panelLevelNumber = document.getElementById('panel-level-number');
  const panelLevelName = document.getElementById('panel-level-name');
  const chapterNumber = document.getElementById('chapter-number');
  const chapterName = document.getElementById('chapter-name');
  const nodeCountLabel = document.getElementById('node-count-label');
  const nodeCount = document.getElementById('node-count');
  const nodeStatusList = document.getElementById('node-status-list');
  const barrierCountRow = document.getElementById('barrier-count-row');
  const barrierCount = document.getElementById('barrier-count');
  const barrierStatusList = document.getElementById('barrier-status-list');
  const secretCountRow = document.getElementById('secret-count-row');
  const secretCount = document.getElementById('secret-count');
  const secretStatusList = document.getElementById('secret-status-list');
  const mechanismHint = document.getElementById('mechanism-hint');
  const levelTwoControlHint = document.getElementById('level-two-control-hint');
  const crystalCount = document.getElementById('crystal-count');
  const crystalCountLabel = document.getElementById('crystal-count-label');
  const crystalInventory = document.getElementById('crystal-inventory');
  const collectionScoreRow = document.getElementById('collection-score-row');
  const collectionScoreLabel = document.getElementById('collection-score-label');
  const collectionScore = document.getElementById('collection-score');
  const levelFourTimerRow = document.getElementById('level-four-timer-row');
  const levelFourTimer = document.getElementById('level-four-timer');
  const levelFourHighScoreRow = document.getElementById('level-four-high-score-row');
  const levelFourHighScoreLabel = document.getElementById('level-four-high-score');
  const levelFourHighScoreName = document.getElementById('level-four-high-score-name');
  const levelFourScoreFlash = document.getElementById('level-four-score-flash');
  const rareCrystalCountRow = document.getElementById('rare-crystal-count-row');
  const rareCrystalCount = document.getElementById('rare-crystal-count');
  const usedCrystalCountRow = document.getElementById('used-crystal-count-row');
  const usedCrystalCount = document.getElementById('used-crystal-count');
  const usedCrystalCountLabel = document.getElementById('used-crystal-count-label');
  const attunedCrystalCountRow = document.getElementById('attuned-crystal-count-row');
  const attunedCrystalCountLabel = document.getElementById('attuned-crystal-count-label');
  const attunedCrystalCount = document.getElementById('attuned-crystal-count');
  const levelFourPuzzleDetails = document.getElementById('level-four-puzzle-details');
  const levelFourRequirementStatus = document.getElementById('level-four-requirement-status');
  const resetLevelFourPuzzleButton = document.getElementById('reset-level-four-puzzle-button');
  const inventoryTypeCounts = {
    pink: document.getElementById('inventory-pink-count'),
    blue: document.getElementById('inventory-blue-count'),
    purple: document.getElementById('inventory-purple-count'),
    green: document.getElementById('inventory-green-count'),
    gold: document.getElementById('inventory-gold-count'),
  };
  const levelThreeCompletionStatus = document.getElementById('level-three-completion-status');
  const nodeCountRow = document.querySelector('.node-count');
  const interactionMessageLabel = document.getElementById('interaction-message');
  const announcement = document.getElementById('screen-announcement');
  const footerLevelName = document.getElementById('footer-level-name');
  const scene = { width: 1440, height: 900, scale: 1, left: 0, top: 0 };
  const palette = {
    blue: { main: '#6edaff', light: '#d3f8ff', dark: '#176d9c', shadow: '#31c8ff' },
    purple: { main: '#c18bff', light: '#f0d8ff', dark: '#6945ad', shadow: '#a66aff' },
    green: { main: '#84efc1', light: '#dcffeb', dark: '#328d70', shadow: '#5cffc0' },
    orange: { main: '#ffb36b', light: '#ffe2b8', dark: '#a65b3e', shadow: '#ff9954' },
  };
  const levelTwoPalette = {
    red: { main: '#ff7083', light: '#ffd7dc', dark: '#9e354d', shadow: '#ff526e' },
    cyan: { main: '#70e9f4', light: '#d5ffff', dark: '#207b8c', shadow: '#43d9f0' },
    violet: { main: '#c994ff', light: '#f1dfff', dark: '#68459a', shadow: '#ae72ff' },
    gold: { main: '#ffc86b', light: '#fff0bd', dark: '#95602e', shadow: '#ffb84d' },
    viridian: { main: '#86edbb', light: '#e0ffec', dark: '#35785b', shadow: '#59d99d' },
  };
  const levelThreePalette = {
    pink: { main: '#ff8acb', light: '#ffe0f4', dark: '#914b81', shadow: '#ff63c1' },
    blue: { main: '#78b9ff', light: '#d9edff', dark: '#365f9a', shadow: '#5aa7ff' },
    cyan: { main: '#71e9f4', light: '#d9ffff', dark: '#267b8a', shadow: '#4bd8ed' },
    violet: { main: '#bd91ff', light: '#f0dfff', dark: '#65438e', shadow: '#a775ff' },
    green: { main: '#85efae', light: '#e0ffec', dark: '#347c59', shadow: '#5cdb91' },
    gold: { main: '#ffd076', light: '#fff2c9', dark: '#91663a', shadow: '#ffc354' },
  };
  const levelFourPalette = {
    red: { main: '#ff647c', light: '#ffe0e4', dark: '#8f2f47', shadow: '#ff496b' },
    gold: { main: '#ffd16f', light: '#fff2c4', dark: '#96602c', shadow: '#ffc24d' },
    cyan: { main: '#62e8f4', light: '#d9ffff', dark: '#236e87', shadow: '#38d6ed' },
    violet: { main: '#bd8bff', light: '#f0dfff', dark: '#62408f', shadow: '#a66cff' },
    white: { main: '#e8f2ff', light: '#ffffff', dark: '#73849f', shadow: '#b7d9ff' },
  };
  const levelFivePalette = {
    red: { main: '#ff536f', light: '#ffd8de', dark: '#7e243b', shadow: '#ff315e' },
    gold: { main: '#ffd16f', light: '#fff5cb', dark: '#8c5425', shadow: '#ffc04f' },
    blue: { main: '#64cfff', light: '#d9f6ff', dark: '#245b8d', shadow: '#45b8ff' },
    purple: { main: '#c18cff', light: '#f0deff', dark: '#57347f', shadow: '#a267ef' },
    white: { main: '#f1f5ff', light: '#ffffff', dark: '#7f8ca6', shadow: '#c8e5ff' },
  };
  const crystalClusters = [
    { id: 'blue-west', name: 'Azure', x: 144, y: 785, scale: 1.24, colors: palette.blue, seed: 1 },
    { id: 'violet-west', name: 'Amethyst', x: 344, y: 782, scale: 0.63, colors: palette.purple, seed: 2 },
    { id: 'violet-east', name: 'Violet', x: 1264, y: 789, scale: 1.18, colors: palette.purple, seed: 3 },
    { id: 'green-east', name: 'Jade', x: 1072, y: 783, scale: 0.72, colors: palette.green, seed: 4 },
    { id: 'amber-center', name: 'Amber', x: 868, y: 804, scale: 0.46, colors: palette.orange, seed: 5 },
    { id: 'blue-center', name: 'Sapphire', x: 583, y: 791, scale: 0.39, colors: palette.blue, seed: 6 },
  ];
  const levelTwoCrystalClusters = [
    { id: 'ruby-ridge', name: 'Ruby', x: 170, y: 786, scale: 1.38, colors: levelTwoPalette.red, seed: 21 },
    { id: 'cyan-falls', name: 'Tideglass', x: 397, y: 790, scale: 0.68, colors: levelTwoPalette.cyan, seed: 22 },
    { id: 'violet-hollow', name: 'Duskstone', x: 560, y: 798, scale: 0.92, colors: levelTwoPalette.violet, seed: 23 },
    { id: 'golden-shore', name: 'Sunshard', x: 936, y: 792, scale: 1.06, colors: levelTwoPalette.gold, seed: 24 },
    { id: 'red-east', name: 'Emberglass', x: 1152, y: 786, scale: 0.78, colors: levelTwoPalette.red, seed: 25 },
    { id: 'cyan-east', name: 'Frostfire', x: 1320, y: 795, scale: 0.48, colors: levelTwoPalette.cyan, seed: 26 },
  ];
  const levelThreeCrystalClusters = [
    { id: 'pink-veil', name: 'Roseveil', type: 'pink', x: 164, y: 760, scale: 1.22, colors: levelThreePalette.pink, seed: 41 },
    { id: 'cyan-ledge', name: 'Stillwater', type: 'blue', x: 1264, y: 754, scale: 0.92, colors: levelThreePalette.blue, seed: 42 },
    { id: 'violet-spire', name: 'Nightglass', type: 'purple', x: 472, y: 420, scale: 0.86, colors: levelThreePalette.violet, seed: 43 },
    { id: 'golden-heart', name: 'Sunken Gold', type: 'gold', x: 900, y: 776, scale: 0.7, colors: levelThreePalette.gold, seed: 44 },
    { id: 'cyan-crown', name: 'Abyssal Crown', type: 'green', x: 1028, y: 408, scale: 1.02, colors: levelThreePalette.green, seed: 45 },
  ];
  const levelThreeSecretEntrances = [
    { id: 'rose-hollow', name: 'Roseglass Hollow', x: 290, y: 590, colors: levelThreePalette.pink, chamberX: 150, chamberY: 430 },
    { id: 'echo-vault', name: 'Echo Vault', x: 1150, y: 590, colors: levelThreePalette.cyan, chamberX: 1290, chamberY: 430 },
    { id: 'golden-sanctum', name: 'Golden Sanctum', x: 720, y: 292, colors: levelThreePalette.gold, chamberX: 720, chamberY: 150 },
  ];
  const levelThreeHiddenCrystalClusters = [
    { id: 'roseheart-shard', name: 'Roseheart', type: 'pink', rare: true, x: 150, y: 430, scale: 0.94, colors: levelThreePalette.pink, seed: 51, secretId: 'rose-hollow' },
    { id: 'violet-whisper', name: 'Whisperglass', type: 'purple', x: 335, y: 386, scale: 0.56, colors: levelThreePalette.violet, seed: 52, secretId: 'rose-hollow' },
    { id: 'cyan-resonance', name: 'Resonance', type: 'blue', rare: true, x: 1290, y: 430, scale: 0.94, colors: levelThreePalette.blue, seed: 53, secretId: 'echo-vault' },
    { id: 'golden-echo', name: 'Echo Gold', type: 'gold', rare: true, x: 1105, y: 386, scale: 0.6, colors: levelThreePalette.gold, seed: 54, secretId: 'echo-vault' },
    { id: 'deep-lumen', name: 'Deep Lumen', type: 'purple', rare: true, x: 720, y: 150, scale: 0.75, colors: levelThreePalette.violet, seed: 55, secretId: 'golden-sanctum' },
    { id: 'hidden-sun', name: 'Hidden Sun', type: 'gold', rare: true, x: 620, y: 194, scale: 0.52, colors: levelThreePalette.gold, seed: 56, secretId: 'golden-sanctum' },
  ];
  const levelThreeCollectionTypes = [
    { id: 'pink', label: 'Pink', colors: levelThreePalette.pink },
    { id: 'blue', label: 'Blue', colors: levelThreePalette.blue },
    { id: 'purple', label: 'Purple', colors: levelThreePalette.violet },
    { id: 'green', label: 'Green', colors: levelThreePalette.green },
    { id: 'gold', label: 'Gold', colors: levelThreePalette.gold },
  ];
  const levelThreePantographNodes = [
    { id: 'rose-node', name: 'Rose', crystalType: 'pink', x: 360, y: 500, radius: 104, colors: levelThreePalette.pink },
    { id: 'tide-node', name: 'Tide', crystalType: 'blue', x: 580, y: 300, radius: 104, colors: levelThreePalette.blue },
    { id: 'verdant-node', name: 'Verdant', crystalType: 'green', x: 860, y: 300, radius: 104, colors: levelThreePalette.green },
    { id: 'dusk-node', name: 'Dusk', crystalType: 'purple', x: 1080, y: 500, radius: 104, colors: levelThreePalette.violet },
    { id: 'sun-node', name: 'Sun', crystalType: 'gold', x: 720, y: 700, radius: 104, colors: levelThreePalette.gold },
  ];
  const levelThreeFinalGeode = { x: 720, y: 510 };
  const levelThreeExitGate = { x: 720, y: 400, interactionRadius: 110, width: 76, height: 96 };
  const levelThreeGeodeFormations = [
    { x: 92, y: 730, size: 214, colors: levelThreePalette.pink, seed: 61 },
    { x: 1352, y: 714, size: 202, colors: levelThreePalette.cyan, seed: 62 },
    { x: 382, y: 335, size: 154, colors: levelThreePalette.violet, seed: 63 },
    { x: 1062, y: 330, size: 176, colors: levelThreePalette.gold, seed: 64 },
    { x: 720, y: 132, size: 158, colors: levelThreePalette.cyan, seed: 65 },
  ];
  const levelFourCrystalClusters = [
    { x: 136, y: 735, scale: 1.42, colors: levelFourPalette.red, seed: 81 },
    { x: 365, y: 432, scale: 0.94, colors: levelFourPalette.violet, seed: 82 },
    { x: 522, y: 238, scale: 0.76, colors: levelFourPalette.cyan, seed: 83 },
    { x: 720, y: 132, scale: 1.35, colors: levelFourPalette.white, seed: 84 },
    { x: 912, y: 292, scale: 0.82, colors: levelFourPalette.gold, seed: 85 },
    { x: 1074, y: 442, scale: 1.04, colors: levelFourPalette.white, seed: 86 },
    { x: 1292, y: 728, scale: 1.3, colors: levelFourPalette.gold, seed: 87 },
    { x: 1002, y: 786, scale: 0.82, colors: levelFourPalette.cyan, seed: 88 },
    { x: 720, y: 564, scale: 0.64, colors: levelFourPalette.violet, seed: 89 },
  ];
  const levelFiveCrystalClusters = [
    { x: 160, y: 738, scale: 1.18, colors: levelFivePalette.red, seed: 101 },
    { x: 326, y: 532, scale: 0.78, colors: levelFivePalette.purple, seed: 102 },
    { x: 500, y: 354, scale: 0.76, colors: levelFivePalette.blue, seed: 103 },
    { x: 708, y: 246, scale: 0.8, colors: levelFivePalette.white, seed: 104 },
    { x: 942, y: 354, scale: 0.8, colors: levelFivePalette.gold, seed: 105 },
    { x: 1114, y: 532, scale: 0.72, colors: levelFivePalette.blue, seed: 106 },
    { x: 1284, y: 734, scale: 1.08, colors: levelFivePalette.red, seed: 107 },
    { x: 278, y: 382, scale: 0.42, colors: levelFivePalette.gold, seed: 108 },
    { x: 1164, y: 382, scale: 0.46, colors: levelFivePalette.purple, seed: 109 },
    { x: 548, y: 632, scale: 0.44, colors: levelFivePalette.white, seed: 110 },
    { x: 874, y: 632, scale: 0.48, colors: levelFivePalette.red, seed: 111 },
  ];
  const levelFivePantographNodes = [
    { id: 'geode-ember', name: 'Ember', x: 720, y: 730, radius: 78, colors: levelFivePalette.red },
    { id: 'geode-verdant', name: 'Verdant', x: 720, y: 430, radius: 78, colors: levelThreePalette.green },
    { id: 'geode-tide', name: 'Tide', x: 380, y: 500, radius: 78, colors: levelFivePalette.blue },
    { id: 'geode-violet', name: 'Violet', x: 1060, y: 500, radius: 78, colors: levelFivePalette.purple },
    { id: 'geode-sun', name: 'Sun', x: 1120, y: 390, radius: 74, colors: levelFivePalette.gold, crystalType: 'gold' },
    { id: 'geode-emberglass', name: 'Emberglass', x: 930, y: 300, radius: 74, colors: levelFivePalette.red },
    { id: 'geode-mirror', name: 'Mirror', x: 510, y: 300, radius: 74, colors: levelFivePalette.blue },
    { id: 'geode-echo', name: 'Echo', x: 300, y: 420, radius: 74, colors: levelFivePalette.purple, crystalType: 'purple' },
    { id: 'geode-west-anchor', name: 'West Anchor', x: 460, y: 600, radius: 72, colors: levelFivePalette.blue },
    { id: 'geode-north-anchor', name: 'North Anchor', x: 720, y: 250, radius: 72, colors: levelFivePalette.white },
    { id: 'geode-east-anchor', name: 'East Anchor', x: 980, y: 460, radius: 72, colors: levelFivePalette.red },
    { id: 'geode-heart', name: 'Master Heart', x: 720, y: 600, radius: 72, colors: levelFivePalette.gold },
  ];
  const levelFiveStageNames = ['CROWN CIRCUIT', 'RELIC RESONANCE', 'MASTER CONVERGENCE'];
  const levelFiveStageSequences = [
    'EMBER → VERDANT → TIDE → VIOLET',
    'SUN → EMBERGLASS → MIRROR → ECHO',
    'WEST ANCHOR → NORTH ANCHOR → EAST ANCHOR → MASTER HEART',
  ];
  const levelFiveExitGate = { x: 720, y: 112, interactionRadius: 76 };
  const levelFourAncientDoors = [
    { x: 284, y: 421, width: 112, height: 164, color: levelFourPalette.red, symbol: 'ᚱ' },
    { x: 1156, y: 420, width: 112, height: 164, color: levelFourPalette.cyan, symbol: 'ᚲ' },
    { x: 720, y: 206, width: 132, height: 188, color: levelFourPalette.gold, symbol: '✧' },
  ];
  const levelFourMasterCrystal = { x: 720, y: 478 };
  const levelFourExitGate = { x: 720, y: 238, interactionRadius: 112 };
  const levelFourPantographNodes = [
    { id: 'vault-west', name: 'West Gate', x: 380, y: 486, radius: 90, colors: levelFourPalette.violet },
    { id: 'vault-northwest', name: 'Mirror', x: 510, y: 356, radius: 90, colors: levelFourPalette.cyan, crystalType: 'pink' },
    { id: 'vault-north', name: 'Crown', x: 720, y: 300, radius: 90, colors: levelFourPalette.white },
    { id: 'vault-northeast', name: 'Prism', x: 930, y: 356, radius: 90, colors: levelFourPalette.gold, crystalType: 'blue' },
    { id: 'vault-east', name: 'East Gate', x: 1060, y: 486, radius: 90, colors: levelFourPalette.red },
    { id: 'vault-southeast', name: 'Root', x: 930, y: 616, radius: 90, colors: levelFourPalette.cyan, crystalType: 'purple' },
    { id: 'vault-south', name: 'Heart', x: 720, y: 682, radius: 90, colors: levelFourPalette.gold },
    { id: 'vault-southwest', name: 'Echo', x: 510, y: 616, radius: 90, colors: levelFourPalette.violet, crystalType: 'gold' },
  ];
  const pantographNodes = [
    { id: 'sapphire-node', name: 'Sapphire', x: 560, y: 780, radius: 110, colors: palette.blue },
    { id: 'amethyst-node', name: 'Amethyst', x: 720, y: 620, radius: 52, colors: palette.purple },
    { id: 'jade-node', name: 'Jade', x: 880, y: 780, radius: 110, colors: palette.green },
  ];
  const levelTwoPantographNodes = [
    { id: 'ruby-node', name: 'Ruby', x: 335, y: 520, radius: 94, colors: levelTwoPalette.red },
    { id: 'tideglass-node', name: 'Tideglass', x: 720, y: 310, radius: 90, colors: levelTwoPalette.cyan },
    { id: 'duskstone-node', name: 'Duskstone', x: 1105, y: 520, radius: 94, colors: levelTwoPalette.violet },
    { id: 'sunshard-node', name: 'Sunshard', x: 1005, y: 620, radius: 94, colors: levelTwoPalette.gold },
    { id: 'viridian-node', name: 'Viridian', x: 435, y: 620, radius: 94, colors: levelTwoPalette.viridian },
  ];
  const barrierColors = {
    red: levelTwoPalette.red,
    blue: { main: '#6aaaff', light: '#d9eaff', dark: '#3569ad', shadow: '#579bff' },
    green: { main: '#72e99d', light: '#ddffe8', dark: '#347c54', shadow: '#52d982' },
    purple: levelTwoPalette.violet,
  };
  const levelTwoBarriers = [
    { id: 'red', name: 'Red', x: 250, y: 112, width: 18, height: 788, nodeId: 'ruby-node', nodeName: 'Ruby', switchX: 320, switchY: 690, colors: barrierColors.red },
    { id: 'blue', name: 'Blue', x: 570, y: 112, width: 18, height: 788, nodeId: 'tideglass-node', nodeName: 'Tideglass', switchX: 630, switchY: 690, colors: barrierColors.blue },
    { id: 'green', name: 'Green', x: 870, y: 112, width: 18, height: 788, nodeId: 'viridian-node', nodeName: 'Viridian', switchX: 800, switchY: 690, colors: barrierColors.green },
    { id: 'purple', name: 'Purple', x: 1160, y: 112, width: 18, height: 788, nodeId: 'duskstone-node', nodeName: 'Duskstone', switchX: 1090, switchY: 690, colors: barrierColors.purple },
  ];
  const energySource = { x: 720, y: 730 };
  const levelTwoEnergyCore = { x: 720, y: 500 };
  const exitGate = { x: 850, base: 660 };
  const levelTwoExitGate = { x: 1360, y: 242, width: 48, height: 96, interactionRadius: 112 };
  const levelTwoObstacles = [
    { id: 'ruby-geode', type: 'formation', x: 150, y: 388, radius: 34, colors: levelTwoPalette.red, seed: 31 },
    { id: 'tide-spikes', type: 'spikes', x: 452, y: 394, radius: 28, colors: levelTwoPalette.cyan, seed: 32 },
    { id: 'central-geode', type: 'small', x: 748, y: 592, radius: 21, colors: levelTwoPalette.violet, seed: 33 },
    { id: 'golden-geode', type: 'formation', x: 1018, y: 395, radius: 36, colors: levelTwoPalette.gold, seed: 34 },
    { id: 'frost-spikes', type: 'spikes', x: 1292, y: 492, radius: 27, colors: levelTwoPalette.cyan, seed: 35 },
  ];
  const movingLevelTwoObstacle = {
    id: 'drifting-crystal',
    type: 'moving',
    x: 728,
    y: 433,
    radius: 22,
    amplitude: 86,
    speed: 0.72,
    phase: 0,
    colors: levelTwoPalette.viridian,
    seed: 36,
  };
  const levelThreeObstacles = [
    {
      id: 'drifting-platform',
      level: 3,
      type: 'platform',
      shape: 'rect',
      x: 510,
      y: 627,
      amplitudeX: 62,
      amplitudeY: 7,
      speed: 0.56,
      phase: 0.4,
      width: 62,
      height: 14,
      warningRadius: 118,
      colors: levelThreePalette.pink,
      seed: 71,
    },
    {
      id: 'swinging-shard',
      level: 3,
      type: 'swinging',
      pivotX: 474,
      pivotY: 486,
      length: 68,
      swing: 0.48,
      speed: 0.82,
      phase: 0.7,
      radius: 15,
      warningRadius: 122,
      colors: levelThreePalette.violet,
      seed: 72,
    },
    {
      id: 'rotating-geode',
      level: 3,
      type: 'rotating',
      x: 980,
      y: 542,
      amplitudeY: 22,
      speed: 0.6,
      rotationSpeed: 0.92,
      phase: 1.1,
      radius: 23,
      warningRadius: 118,
      colors: levelThreePalette.gold,
      seed: 73,
    },
    {
      id: 'sweeping-energy',
      level: 3,
      type: 'energy',
      shape: 'beam',
      x: 1080,
      y: 610,
      amplitudeX: 34,
      amplitudeY: 18,
      speed: 0.68,
      phase: 2.2,
      angle: Math.PI / 2,
      length: 52,
      thickness: 5,
      warningRadius: 132,
      colors: levelThreePalette.cyan,
      seed: 74,
    },
    {
      id: 'upper-drift-platform',
      level: 3,
      type: 'platform',
      shape: 'rect',
      x: 862,
      y: 405,
      amplitudeX: 42,
      amplitudeY: 9,
      speed: 0.43,
      phase: 1.8,
      width: 52,
      height: 12,
      warningRadius: 112,
      colors: levelThreePalette.cyan,
      seed: 75,
    },
  ];
  const progressStorageKey = 'g1123-geode-pantograph-progress-v1';
  const levelFourTimeLimitSeconds = 180;
  const levelFiveTimeLimitSeconds = 300;
  const levelFourNodePoints = 100;
  const levelFourConnectionPoints = 40;
  const levelFourRareCrystalPoints = 150;
  const levelFourCompletionPoints = 500;
  const levelFourTimeBonusPerSecond = 5;
  const levelFiveNodePoints = 120;
  const levelFiveConnectionPoints = 50;
  const levelFiveRareCrystalPoints = 200;
  const levelFiveStagePoints = 300;
  const levelFiveCompletionPoints = 750;
  const levelFiveTimeBonusPerSecond = 5;
  const movementCodes = new Set([
    'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown',
    'KeyA', 'KeyD', 'KeyW', 'KeyS',
  ]);
  const player = { x: 720, y: 680, vx: 0, vy: 0, facing: 1 };
  const pressedKeys = new Set();
  const discoveredCrystals = new Set();
  const levelTwoDiscoveredCrystals = new Set();
  const levelThreeDiscoveredCrystals = new Set();
  const levelThreeCollectedCrystals = new Set();
  const usedLevelThreeCrystals = new Set();
  const usedLevelFourCrystals = new Set();
  const usedLevelFiveCrystals = new Set();
  const rewardedLevelFourNodes = new Set();
  const rewardedLevelFourRareCrystals = new Set();
  const rewardedLevelFiveNodes = new Set();
  const rewardedLevelFiveRareCrystals = new Set();
  const rewardedLevelFiveStages = new Set();
  const levelThreePuzzleCrystalUsage = new Map();
  const levelFourPuzzleCrystalUsage = new Map();
  const levelFivePuzzleCrystalUsage = new Map();
  const activatedLevelThreeNodes = new Set();
  const activatedLevelFourNodes = new Set();
  const activatedLevelFiveNodes = new Set();
  const discoveredLevelThreeSecrets = new Set();
  const activatedNodes = new Set();
  const activatedLevelTwoNodes = new Set();
  const openedLevelTwoBarriers = new Set();
  let interactionEffects = [];
  let nearbyCrystal = null;
  let nearbyNode = null;
  let nearbyBarrierSwitch = null;
  let nearbySecretEntrance = null;
  let nearbyLevelThreeObstacle = null;
  let nearbyLevelFourExitGate = false;
  let nearbyLevelFiveExitGate = false;
  let nearbyLevelThreeExitGate = false;
  let nearbyLevelTwoExitGate = false;
  let gameActive = false;
  let puzzleComplete = false;
  let levelTwoPuzzleComplete = false;
  let levelTwoComplete = false;
  let levelTwoUnlocked = false;
  let levelThreeUnlocked = false;
  let levelThreePuzzleComplete = false;
  let levelThreeComplete = false;
  let levelFourUnlocked = false;
  let levelFourPuzzleComplete = false;
  let levelFourComplete = false;
  let levelFiveUnlocked = false;
  let levelFiveChallengeStarted = false;
  let levelFiveChallengeFinished = false;
  let levelFiveChallengeFailed = false;
  let levelFivePuzzleComplete = false;
  let levelFiveTimeRemaining = levelFiveTimeLimitSeconds;
  let levelFiveScore = 0;
  let levelFiveHighScore = 0;
  let levelFiveTimeBonus = 0;
  let levelFiveFailedNodeCount = 0;
  let finalGameResult = null;
  let finalGameScore = 0;
  let finalGameHighScore = 0;
  let finalResultDismissed = false;
  let finalResultActionInProgress = false;
  let levelFiveTimerSaveElapsed = 0;
  let levelFourChallengeStarted = false;
  let levelFourChallengeFinished = false;
  let levelFourChallengeFailed = false;
  let levelFourTimeRemaining = levelFourTimeLimitSeconds;
  let levelFourScore = 0;
  let levelFourHighScore = 0;
  let levelFourTimeBonus = 0;
  let gamePaused = false;
  let levelFourPausedByVisibility = false;
  let levelThreeScore = 0;
  let activeLevel = 1;
  let savedLevelOnePosition = null;
  let savedLevelTwoPosition = null;
  let savedLevelThreePosition = null;
  let savedLevelFourPosition = null;
  let savedLevelFivePosition = null;
  let victoryVisible = false;
  let audioContext = null;
  let interactionMessage = 'Approach a marked node or a glowing crystal.';
  let messageUntil = 0;
  let lastPlayerStatus = '';
  let lastInteractionMessage = '';
  let lastCrystalCount = '';
  let lastLevelFourTimerText = '';
  let lastLevelFourScore = -1;
  let lastLevelFourHighScore = -1;
  let lastLevelFourScoreFlash = '';
  let lastCollectionInventory = '';
  let lastNodeCount = '';
  let lastMechanismStatus = '';
  let lastMechanismHint = '';
  let lastTopbarStatus = '';
  let lastActiveLevel = 0;
  let lastNodeStatusText = '';
  let lastBarrierStatusText = '';
  let lastSecretStatusText = '';
  let lastFrame = 0;
  let elapsed = 0;
  let lastObstacleSound = 0;
  let lastLevelFourWarningSecond = 31;
  let levelFourTimerSaveElapsed = 0;
  let lastObstacleMessage = -Infinity;
  let running = true;
  let pixelRatio = 1;
  let frameId = 0;

  function seededRandom(seed) {
    let value = seed >>> 0;
    return () => {
      value = (value * 1664525 + 1013904223) >>> 0;
      return value / 4294967296;
    };
  }

  function playSound(notes, waveform, volume) {
    const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextConstructor) return;
    if (!audioContext) audioContext = new AudioContextConstructor();
    if (audioContext.state === 'suspended') {
      audioContext.resume().catch((error) => console.error('Unable to resume game audio.', error));
    }

    const now = audioContext.currentTime;
    notes.forEach((note) => {
      const start = now + note.delay;
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      oscillator.type = waveform;
      oscillator.frequency.setValueAtTime(note.frequency, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(volume, start + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + note.duration);
      oscillator.connect(gain);
      gain.connect(audioContext.destination);
      oscillator.start(start);
      oscillator.stop(start + note.duration + 0.04);
    });
  }

  function playActivationSound() {
    playSound([
      { frequency: 659.25, delay: 0, duration: 0.28 },
      { frequency: 987.77, delay: 0.08, duration: 0.34 },
    ], 'sine', 0.07);
  }

  function playCrystalCollectionSound(rare) {
    if (rare) {
      playSound([
        { frequency: 523.25, delay: 0, duration: 0.34 },
        { frequency: 783.99, delay: 0.1, duration: 0.44 },
        { frequency: 1046.5, delay: 0.2, duration: 0.58 },
        { frequency: 1318.51, delay: 0.34, duration: 0.65 },
      ], 'sine', 0.075);
      return;
    }
    playSound([
      { frequency: 784, delay: 0, duration: 0.22 },
      { frequency: 1174.66, delay: 0.08, duration: 0.3 },
    ], 'sine', 0.06);
  }

  function playEnergyFlowSound() {
    playSound([
      { frequency: 392, delay: 0, duration: 0.28 },
      { frequency: 587.33, delay: 0.1, duration: 0.34 },
      { frequency: 783.99, delay: 0.2, duration: 0.42 },
    ], 'sine', 0.055);
  }

  function playCentralCrystalSound() {
    playSound([
      { frequency: 261.63, delay: 0, duration: 0.62 },
      { frequency: 392, delay: 0.13, duration: 0.72 },
      { frequency: 587.33, delay: 0.28, duration: 0.78 },
      { frequency: 1046.5, delay: 0.46, duration: 0.92 },
    ], 'triangle', 0.075);
  }

  function playErrorSound() {
    playSound([
      { frequency: 233.08, delay: 0, duration: 0.24 },
      { frequency: 196, delay: 0.12, duration: 0.3 },
    ], 'triangle', 0.055);
  }

  function playVictorySound() {
    playSound([
      { frequency: 523.25, delay: 0, duration: 0.55 },
      { frequency: 659.25, delay: 0.13, duration: 0.55 },
      { frequency: 783.99, delay: 0.26, duration: 0.58 },
      { frequency: 1046.5, delay: 0.39, duration: 0.72 },
    ], 'sine', 0.08);
  }

  function playCrystalMasterArrivalSound() {
    playSound([
      { frequency: 82.41, delay: 0, duration: 1.15 },
      { frequency: 123.47, delay: 0.16, duration: 1.1 },
      { frequency: 185, delay: 0.34, duration: 0.92 },
      { frequency: 277.18, delay: 0.55, duration: 0.8 },
    ], 'sine', 0.024);
  }

  function playObstacleMovementSound() {
    if (!audioContext || audioContext.state !== 'running') return;
    playSound([
      { frequency: 196, delay: 0, duration: 0.18 },
      { frequency: 293.66, delay: 0.09, duration: 0.22 },
    ], 'triangle', 0.018);
  }

  function reportObstacleCollision(obstacle) {
    if (elapsed - lastObstacleMessage < 1.2) return;
    const levelThreeMessages = {
      platform: 'The crystal platform is shifting. Move around it or wait for it to drift clear.',
      swinging: 'A swinging shard sweeps the tunnel. Pause or take the side of the passage.',
      rotating: 'A rotating geode blocks the trail. Circle around it carefully.',
      energy: 'The moving energy barrier is sweeping the trail. Wait for an opening or detour around it.',
    };
    interactionMessage = obstacle.level === 3
      ? levelThreeMessages[obstacle.type]
      : obstacle.type === 'moving'
        ? 'The drifting crystal blocks the way. Find a safe route around it.'
        : 'A crystal formation blocks the way. Find a safe route around it.';
    messageUntil = elapsed + 1.6;
    announcement.textContent = interactionMessage;
    lastObstacleMessage = elapsed;
    if ((obstacle.type === 'moving' || obstacle.level === 3) && elapsed - lastObstacleSound > 1.25) {
      playObstacleMovementSound();
      lastObstacleSound = elapsed;
    }
  }

  function createSceneDetails(seed, rockCount, particleCount, rockStart, rockSpan, particleColors) {
    const random = seededRandom(seed);
    const rocks = Array.from({ length: rockCount }, () => ({
      x: random() * scene.width,
      y: scene.height * (rockStart + random() * rockSpan),
      size: 2 + random() * 9,
      shade: Math.floor(random() * 3),
      angle: random() * Math.PI,
    }));
    const particles = Array.from({ length: particleCount }, () => ({
      x: random() * scene.width,
      y: random() * scene.height,
      radius: 0.7 + random() * 1.8,
      speed: 5 + random() * 15,
      drift: (random() - 0.5) * 10,
      phase: random() * Math.PI * 2,
      color: particleColors[Math.floor(random() * particleColors.length)],
    }));
    return { rocks, particles };
  }
  const levelOneEnvironment = createSceneDetails(
    1123,
    76,
    52,
    0.73,
    0.2,
    ['#a9f9e4', '#cbb4ff'],
  );
  const levelTwoEnvironment = createSceneDetails(
    2125,
    112,
    76,
    0.61,
    0.31,
    ['#ff9b9f', '#72ecf7', '#d2a4ff', '#ffd17d'],
  );
  const levelThreeEnvironment = createSceneDetails(
    3127,
    136,
    92,
    0.6,
    0.34,
    ['#ff9bcc', '#7feaf2', '#c4a0ff', '#ffd987'],
  );
  const levelFourEnvironment = createSceneDetails(
    4129,
    148,
    104,
    0.56,
    0.39,
    ['#ff7b88', '#ffd77d', '#70e9f4', '#c49aff', '#e7f2ff'],
  );
  const levelFiveEnvironment = createSceneDetails(
    5123,
    176,
    128,
    0.5,
    0.46,
    ['#ff6576', '#ffd47a', '#67ceff', '#bd8cff', '#eff6ff'],
  );

  function getActivePantographNodes() {
    if (activeLevel === 1) return pantographNodes;
    if (activeLevel === 2) return levelTwoPantographNodes;
    if (activeLevel === 3) return levelThreePantographNodes;
    if (activeLevel === 4) return levelFourPantographNodes;
    return activeLevel === 5 ? levelFivePantographNodes : [];
  }

  function getActiveNodeSet() {
    if (activeLevel === 1) return activatedNodes;
    if (activeLevel === 2) return activatedLevelTwoNodes;
    if (activeLevel === 3) return activatedLevelThreeNodes;
    if (activeLevel === 4) return activatedLevelFourNodes;
    return activeLevel === 5 ? activatedLevelFiveNodes : new Set();
  }

  function isActivePantographComplete() {
    if (activeLevel === 1) return puzzleComplete;
    if (activeLevel === 2) return levelTwoPuzzleComplete;
    if (activeLevel === 3) return levelThreePuzzleComplete;
    if (activeLevel === 4) return levelFourPuzzleComplete;
    return activeLevel === 5 && levelFivePuzzleComplete;
  }

  function getActiveCrystalClusters() {
    if (activeLevel === 1) return crystalClusters;
    if (activeLevel === 2) return levelTwoCrystalClusters;
    if (activeLevel === 4 || activeLevel === 5) return [];
    return getAllLevelThreeCrystalClusters().filter(
      (cluster) => !cluster.secretId || discoveredLevelThreeSecrets.has(cluster.secretId),
    );
  }

  function getAllLevelThreeCrystalClusters() {
    return levelThreeCrystalClusters.concat(levelThreeHiddenCrystalClusters);
  }

  function getVisibleCrystalClusters() {
    const activeClusters = getActiveCrystalClusters();
    return activeLevel === 3
      ? activeClusters.filter((cluster) => !levelThreeCollectedCrystals.has(cluster.id))
      : activeClusters;
  }

  function getLevelThreeCrystalById(id) {
    return getAllLevelThreeCrystalClusters().find((cluster) => cluster.id === id);
  }

  function getLevelThreeCrystalPoints(cluster) {
    return cluster.rare ? 35 : 10;
  }

  function getLevelThreeInventoryCounts() {
    const counts = { pink: 0, blue: 0, purple: 0, green: 0, gold: 0 };
    levelThreeCollectedCrystals.forEach((id) => {
      if (usedLevelThreeCrystals.has(id) || usedLevelFourCrystals.has(id) || usedLevelFiveCrystals.has(id)) return;
      const cluster = getLevelThreeCrystalById(id);
      if (cluster) counts[cluster.type] += 1;
    });
    return counts;
  }

  function getAvailableLevelThreeCrystal(type, requireRare = false, preferRare = false) {
    let availableCrystal = null;
    for (const id of levelThreeCollectedCrystals) {
      if (usedLevelThreeCrystals.has(id) || usedLevelFourCrystals.has(id) || usedLevelFiveCrystals.has(id)) continue;
      const cluster = getLevelThreeCrystalById(id);
      if (!cluster || cluster.type !== type || (requireRare && !cluster.rare)) continue;
      if (cluster.rare || !preferRare) return cluster;
      if (!availableCrystal) availableCrystal = cluster;
    }
    return availableCrystal;
  }

  function getLevelFourCrystalLabel(type) {
    return levelThreeCollectionTypes.find((crystalType) => crystalType.id === type).label;
  }

  function getLevelFourMissingCrystalTypes() {
    const available = getLevelThreeInventoryCounts();
    return levelThreeCollectionTypes
      .filter((crystalType) => {
        const remaining = levelFourPantographNodes.filter(
          (node) => node.crystalType === crystalType.id && !activatedLevelFourNodes.has(node.id),
        ).length;
        return remaining > available[crystalType.id];
      })
      .map((crystalType) => crystalType.label);
  }

  function getLevelFourCrystalStatusText() {
    const status = levelThreeCollectionTypes
      .filter((crystalType) => levelFourPantographNodes.some((node) => node.crystalType === crystalType.id))
      .map((crystalType) => {
        const required = levelFourPantographNodes.filter((node) => node.crystalType === crystalType.id).length;
        const used = Array.from(levelFourPuzzleCrystalUsage.values()).filter((id) => {
          const cluster = getLevelThreeCrystalById(id);
          return cluster && cluster.type === crystalType.id;
        }).length;
        return `${crystalType.label.toUpperCase()} ${used}/${required}`;
      });
    const missing = getLevelFourMissingCrystalTypes();
    return missing.length
      ? `${status.join(' · ')} · MISSING ${missing.join(', ').toUpperCase()} — RETURN TO LEVEL 3 TO COLLECT`
      : `${status.join(' · ')} · ALL REQUIRED CRYSTALS READY`;
  }

  function isLevelFourFinalGateOpen() {
    return levelFourComplete || (
      levelFourChallengeStarted
      && levelFourChallengeFinished
      && !levelFourChallengeFailed
      && levelFourPuzzleComplete
    );
  }

  function getLevelFourProgressMessage() {
    if (levelFourComplete) return 'Level 4 completed! Level 5 is unlocked for a future expedition.';
    if (levelFourChallengeFailed) return 'The timer expired. Retry the timed challenge to activate the Master Pantograph.';
    if (isLevelFourFinalGateOpen()) return 'Master crystal awakened. Reach the final Crystal Gate and press E to complete Level 4.';
    if (levelFourPuzzleComplete) return 'The old pattern is aligned. Retry the timed challenge to awaken the final Crystal Gate.';
    const nextNode = levelFourPantographNodes[activatedLevelFourNodes.size];
    if (!nextNode) return 'The master pattern is ready to awaken.';
    if (nextNode.crystalType && !getAvailableLevelThreeCrystal(nextNode.crystalType)) {
      return `The ${getLevelFourCrystalLabel(nextNode.crystalType)} crystal is missing for ${nextNode.name}. Return to Level 3 to collect it.`;
    }
    const section = activatedLevelFourNodes.size < 4 ? 'Crown Arc' : 'Root Arc';
    return `${section}: activate ${nextNode.name} next. Follow the numbered sequence and press E at each node.`;
  }

  function getLevelFourNodeMessage(node) {
    const nextNode = levelFourPantographNodes[activatedLevelFourNodes.size];
    if (!nextNode || nextNode.id !== node.id) {
      return `Sequence mismatch. Activate ${nextNode ? nextNode.name : 'the master crystal'} next.`;
    }
    if (node.crystalType && !getAvailableLevelThreeCrystal(node.crystalType)) {
      return `Missing ${getLevelFourCrystalLabel(node.crystalType)} crystal. Return to Level 3 to collect it.`;
    }
    return `Press E to activate ${node.name}${node.crystalType ? ` with a ${getLevelFourCrystalLabel(node.crystalType)} crystal` : ''}.`;
  }

  function getLevelFourPrompt(node) {
    const nextNode = levelFourPantographNodes[activatedLevelFourNodes.size];
    if (nextNode && nextNode.id !== node.id) return `NEXT: ${nextNode.name.toUpperCase()}`;
    if (node.crystalType && !getAvailableLevelThreeCrystal(node.crystalType)) {
      return `NEED ${getLevelFourCrystalLabel(node.crystalType).toUpperCase()} CRYSTAL`;
    }
    return `E - ACTIVATE ${node.name.toUpperCase()}`;
  }

  function getLevelFiveNodeMessage(node) {
    if (levelFiveChallengeFailed) return 'Time expired. Reset the final challenge to retry.';
    if (levelFivePuzzleComplete) return 'The master geode is awake. The northern crystal gate is open.';
    if (activatedLevelFiveNodes.has(node.id)) return `${node.name} is already resonating. ${getLevelFiveProgressMessage()}`;
    const expectedNode = levelFivePantographNodes[activatedLevelFiveNodes.size];
    if (!expectedNode || expectedNode.id !== node.id) {
      return `Out of sequence. Activate ${expectedNode ? expectedNode.name : 'the master heart'} next.`;
    }
    if (node.crystalType && !getAvailableLevelThreeCrystal(node.crystalType)) {
      return `Missing ${getLevelFourCrystalLabel(node.crystalType)} crystal. Return to Level 3 to collect another.`;
    }
    return `Press E to activate ${node.name}${node.crystalType ? ` with a ${getLevelFourCrystalLabel(node.crystalType)} crystal` : ''}.`;
  }

  function getLevelFivePrompt(node) {
    const expectedNode = levelFivePantographNodes[activatedLevelFiveNodes.size];
    if (expectedNode && expectedNode.id !== node.id) return `NEXT: ${expectedNode.name.toUpperCase()}`;
    if (node.crystalType && !getAvailableLevelThreeCrystal(node.crystalType)) {
      return `NEED ${getLevelFourCrystalLabel(node.crystalType).toUpperCase()}`;
    }
    return `E - ACTIVATE ${node.name.toUpperCase()}`;
  }

  function getNearbyNodeMessage(node) {
    if (getActiveNodeSet().has(node.id)) {
      if (isActivePantographComplete()) {
        if (activeLevel === 3) return 'Pantograph complete. Reach the final exit gate and press E.';
        if (activeLevel === 2) return 'Pantograph connected. Use a matching color switch to open a barrier.';
        if (activeLevel === 4) return getLevelFourProgressMessage();
        if (activeLevel === 5) return getLevelFiveProgressMessage();
        return 'Pantograph connected. Explore the cave or restart the level.';
      }
      if (activeLevel === 4) return getLevelFourProgressMessage();
      if (activeLevel === 5) return getLevelFiveProgressMessage();
      return 'Node active. Activate the next crystal in order.';
    }
    if (activeLevel === 3) {
      return `Press E to offer a ${node.crystalType} crystal at the ${node.name} node.`;
    }
    if (activeLevel === 4) return getLevelFourNodeMessage(node);
    if (activeLevel === 5) return getLevelFiveNodeMessage(node);
    return `Press E - Activate Crystal: ${node.name}.`;
  }

  function formatLevelFourTime(seconds) {
    const remaining = Math.max(0, Math.ceil(seconds));
    const minutes = Math.floor(remaining / 60);
    const secondsPart = remaining % 60;
    return `${String(minutes).padStart(2, '0')}:${String(secondsPart).padStart(2, '0')}`;
  }

  function awardLevelFourPoints(points, reason) {
    levelFourScore += points;
    levelFourHighScore = Math.max(levelFourHighScore, levelFourScore);
    levelFourScoreFlash.textContent = `+${points} · ${reason}`;
    levelFourScoreFlash.hidden = false;
    levelFourScoreFlash.classList.remove('is-awarding');
    void levelFourScoreFlash.offsetWidth;
    levelFourScoreFlash.classList.add('is-awarding');
    playEnergyFlowSound();
    saveProgress();
    updateHud(false);
  }

  function awardLevelFivePoints(points, reason) {
    if (points <= 0) return;
    levelFiveScore += points;
    levelFourScoreFlash.textContent = `+${points} · ${reason}`;
    levelFourScoreFlash.hidden = false;
    levelFourScoreFlash.classList.remove('is-awarding');
    void levelFourScoreFlash.offsetWidth;
    levelFourScoreFlash.classList.add('is-awarding');
    playEnergyFlowSound();
    saveProgress();
    updateHud(false);
  }

  function showLevelFourResults() {
    const legacyCompletion = levelFourPuzzleComplete && !levelFourChallengeStarted;
    const finalGateOpen = isLevelFourFinalGateOpen();
    levelFourResultsTitle.textContent = levelFourChallengeFailed
      ? 'TIME IS UP'
      : legacyCompletion ? 'MASTER PATTERN ALREADY ALIGNED' : 'PANTOGRAPH CHALLENGE COMPLETE';
    levelFourResultsCopy.textContent = levelFourChallengeFailed
      ? 'The timer expired. Your score is saved; retry to attempt the pattern again.'
      : legacyCompletion
        ? 'Your previous pattern progress is preserved. Retry to start the timed challenge and awaken the final gate.'
        : 'Both patterns converge. The Master Crystal is awake. Reach the final Crystal Gate to complete Level 4.';
    levelFourFinalScore.textContent = String(levelFourScore);
    levelFourTimeBonusLabel.textContent = `+${levelFourTimeBonus}`;
    levelFourResultBestScore.textContent = String(levelFourHighScore);
    continueLevelFourButton.querySelector('span').textContent = finalGateOpen
      ? 'CONTINUE TO FINAL GATE'
      : 'CONTINUE EXPLORING';
    levelFourResultsCaption.textContent = levelFourChallengeFailed
      ? 'THE MASTER PATTERN IS RESET · RETRY WHEN READY'
      : finalGateOpen
        ? 'MASTER CRYSTAL AWAKENED · FIND THE FINAL GATE'
        : 'RETRY TO BEGIN THE TIMED CRYSTAL MASTER CHALLENGE';
    levelFourResultsScreen.classList.toggle('is-time-up', levelFourChallengeFailed);
    levelFourResultsScreen.hidden = false;
    levelFourPauseScreen.hidden = true;
    levelFourVictoryScreen.hidden = true;
    gamePaused = false;
    gameActive = false;
    victoryVisible = false;
    pressedKeys.clear();
    updateHud(false);
    retryLevelFourButton.focus();
  }

  function completeLevelFourChallenge() {
    if (levelFourChallengeFinished) return;
    levelFourPuzzleComplete = true;
    levelFourChallengeFinished = true;
    levelFourChallengeFailed = false;
    levelFourTimeBonus = Math.floor(levelFourTimeRemaining) * levelFourTimeBonusPerSecond;
    const completionReward = levelFourCompletionPoints + levelFourTimeBonus;
    const bonusText = levelFourTimeBonus
      ? `MASTER +${levelFourCompletionPoints} · TIME +${levelFourTimeBonus}`
      : `MASTER +${levelFourCompletionPoints}`;
    awardLevelFourPoints(completionReward, bonusText);
    interactionMessage = `Master Crystal awakened! Final score ${levelFourScore}; time bonus +${levelFourTimeBonus}.`;
    announcement.textContent = interactionMessage;
    messageUntil = elapsed + 5;
    playCentralCrystalSound();
    saveProgress();
    showLevelFourResults();
  }

  function showLevelFourVictory() {
    const totalCrystals = levelThreeCrystalClusters.length + levelThreeHiddenCrystalClusters.length;
    levelFourVictoryScore.textContent = String(levelFourScore);
    levelFourVictoryTimeBonus.textContent = `+${levelFourTimeBonus}`;
    levelFourVictoryCrystalSummary.textContent =
      `${levelThreeCollectedCrystals.size}/${totalCrystals} collected · ${getLevelThreeRareCount()} rare · ${usedLevelFourCrystals.size} offered`;
    levelFourVictoryStatus.textContent = levelFiveUnlocked
      ? 'LEVEL 5 UNLOCKED · FUTURE EXPEDITION'
      : 'LEVEL 5 REMAINS LOCKED';
    levelFourVictoryScreen.hidden = false;
    levelFourResultsScreen.hidden = true;
    finalWinScreen.hidden = true;
    finalLoseScreen.hidden = true;
    levelFourPauseScreen.hidden = true;
    arrivalScreen.hidden = true;
    gameActive = false;
    gamePaused = false;
    victoryVisible = true;
    pressedKeys.clear();
    updateHud(false);
    continueAfterLevelFourVictoryButton.focus();
  }

  function getFinalGameScore() {
    return levelThreeScore + levelFourScore + levelFiveScore;
  }

  function setFinalResultButtonsDisabled(disabled) {
    [
      playAgainButton,
      finalWinMainMenuButton,
      retryFinalChallengeButton,
      finalLoseMainMenuButton,
    ].forEach((button) => {
      button.disabled = disabled;
    });
  }

  function showFinalGameResult(result) {
    if (result !== 'win' && result !== 'lose') return;
    const won = result === 'win';
    const totalCrystals = levelThreeCrystalClusters.length + levelThreeHiddenCrystalClusters.length;
    const crystalSummary = `${levelThreeCollectedCrystals.size} / ${totalCrystals}`;

    activeLevel = 5;
    gameShell.classList.remove('level-four-active', 'level-four-entering', 'level-five-entering');
    gameShell.classList.add('level-five-active');
    homeScreen.hidden = true;
    arrivalScreen.hidden = true;
    victoryScreen.hidden = true;
    levelTwoVictoryScreen.hidden = true;
    finalWinScreen.hidden = true;
    finalLoseScreen.hidden = true;
    levelThreeVictoryScreen.hidden = true;
    levelFourIntroScreen.hidden = true;
    levelFourPauseScreen.hidden = true;
    levelFourResultsScreen.hidden = true;
    levelFourVictoryScreen.hidden = true;
    levelTwoIntroScreen.hidden = true;
    levelThreeIntroScreen.hidden = true;
    levelFiveIntroScreen.hidden = true;
    finalWinScreen.hidden = !won;
    finalLoseScreen.hidden = won;
    gameActive = false;
    gamePaused = false;
    victoryVisible = false;
    pressedKeys.clear();
    setFinalResultButtonsDisabled(false);
    finalResultActionInProgress = false;
    finalWinScore.textContent = String(finalGameScore);
    finalWinLevelFiveScore.textContent = String(levelFiveScore);
    finalWinCrystalTotal.textContent = crystalSummary;
    finalWinHighScore.textContent = String(finalGameHighScore);
    finalLoseLevel.textContent = 'LEVEL 5 · GEODE FINAL CHALLENGE';
    finalLoseChallengeResult.textContent =
      `TIME EXPIRED · ${levelFiveFailedNodeCount} / ${levelFivePantographNodes.length} NODES`;
    finalLoseScore.textContent = String(finalGameScore);
    finalLoseLevelFiveScore.textContent = String(levelFiveScore);
    finalLoseCrystalTotal.textContent = crystalSummary;
    finalLoseHighScore.textContent = String(finalGameHighScore);
    updateHud(false);
    statusLabel.textContent = won ? 'EXPEDITION COMPLETE' : 'CHALLENGE FAILED';
    lastTopbarStatus = statusLabel.textContent;
    announcement.textContent = won
      ? 'Congratulations! You completed G1123: Geode Pantograph. All five levels are complete.'
      : `Challenge failed in Level 5. Time expired after ${levelFiveFailedNodeCount} of ${levelFivePantographNodes.length} pantograph nodes.`;
    (won ? playAgainButton : retryFinalChallengeButton).focus();
  }

  function performFinalResultAction(action) {
    if (finalResultActionInProgress) return;
    finalResultActionInProgress = true;
    setFinalResultButtonsDisabled(true);
    action();
  }

  function playAgainFromFinalResult() {
    const previousBestScore = finalGameHighScore;
    activeLevel = 1;
    restartExpedition();
    finalGameHighScore = previousBestScore;
    saveProgress();
    setScreen(true);
  }

  function returnToMainMenuFromFinalResult() {
    finalResultDismissed = true;
    setScreen(false);
  }

  function retryFinalChallengeFromResult() {
    restartLevelFiveChallenge();
  }

  function completeLevelFour() {
    if (!isLevelFourFinalGateOpen()) {
      interactionMessage = 'Complete the timed Master Pantograph challenge to open the final gate.';
      messageUntil = elapsed + 4;
      announcement.textContent = interactionMessage;
      playErrorSound();
      updateHud(false);
      return;
    }

    if (!levelFourComplete) {
      levelFourComplete = true;
      levelFiveUnlocked = true;
      interactionMessage = 'Level 4 completed! The final Crystal Gate opens. Level 5 is unlocked for a future expedition.';
      interactionEffects.push({
        x: levelFourExitGate.x,
        y: levelFourExitGate.y - 78,
        start: elapsed,
        color: levelFourPalette.white.light,
        rare: true,
      });
      announcement.textContent = interactionMessage;
      messageUntil = elapsed + 5;
      playVictorySound();
      saveProgress();
    }
    showLevelFourVictory();
  }

  function expireLevelFourChallenge() {
    if (levelFourChallengeFinished) return;
    levelFourTimeRemaining = 0;
    levelFourChallengeFinished = true;
    levelFourChallengeFailed = true;
    levelFourTimeBonus = 0;
    levelFourPuzzleComplete = false;
    activatedLevelFourNodes.clear();
    usedLevelFourCrystals.clear();
    levelFourPuzzleCrystalUsage.clear();
    interactionEffects.push({
      x: levelFourMasterCrystal.x,
      y: levelFourMasterCrystal.y,
      start: elapsed,
      color: '#ff718d',
    });
    interactionMessage = 'Time is up. Offered crystals are returned; retry the challenge to try again.';
    announcement.textContent = interactionMessage;
    messageUntil = elapsed + 5;
    playErrorSound();
    saveProgress();
    showLevelFourResults();
  }

  function completeLevelFiveChallenge() {
    if (levelFiveChallengeFinished) return;
    levelFivePuzzleComplete = true;
    levelFiveChallengeFinished = true;
    levelFiveChallengeFailed = false;
    levelFiveFailedNodeCount = 0;
    levelFiveTimeBonus = Math.floor(levelFiveTimeRemaining) * levelFiveTimeBonusPerSecond;
    const completionReward = levelFiveCompletionPoints + levelFiveTimeBonus;
    const bonusText = levelFiveTimeBonus
      ? `MASTER +${levelFiveCompletionPoints} · TIME +${levelFiveTimeBonus}`
      : `MASTER +${levelFiveCompletionPoints}`;
    awardLevelFivePoints(completionReward, bonusText);
    levelFiveHighScore = Math.max(levelFiveHighScore, levelFiveScore);
    interactionEffects.push({
      x: 720,
      y: 470,
      start: elapsed,
      color: levelFivePalette.white.light,
    });
    interactionEffects.push({
      x: levelFiveExitGate.x,
      y: levelFiveExitGate.y,
      start: elapsed,
      color: levelFivePalette.gold.light,
    });
    interactionMessage = `FINAL CHALLENGE COMPLETED! Master geode awakened. Final score ${levelFiveScore}; time bonus +${levelFiveTimeBonus}.`;
    announcement.textContent = interactionMessage;
    messageUntil = elapsed + 7;
    playCentralCrystalSound();
    playVictorySound();
    finalGameResult = 'win';
    finalGameScore = getFinalGameScore();
    finalGameHighScore = Math.max(finalGameHighScore, finalGameScore);
    finalResultDismissed = false;
    saveProgress();
    updateHud(false);
    showFinalGameResult('win');
  }

  function expireLevelFiveChallenge() {
    if (levelFiveChallengeFinished) return;
    levelFiveFailedNodeCount = activatedLevelFiveNodes.size;
    levelFiveTimeRemaining = 0;
    levelFiveChallengeFinished = true;
    levelFiveChallengeFailed = true;
    levelFivePuzzleComplete = false;
    levelFiveTimeBonus = 0;
    activatedLevelFiveNodes.clear();
    usedLevelFiveCrystals.clear();
    levelFivePuzzleCrystalUsage.clear();
    rewardedLevelFiveNodes.clear();
    rewardedLevelFiveRareCrystals.clear();
    rewardedLevelFiveStages.clear();
    interactionEffects.push({
      x: 720,
      y: 470,
      start: elapsed,
      color: '#ff718d',
    });
    interactionMessage = 'Time is up. Offered crystals are returned; reset the final challenge to try again.';
    announcement.textContent = interactionMessage;
    messageUntil = elapsed + 6;
    playErrorSound();
    finalGameResult = 'lose';
    finalGameScore = getFinalGameScore();
    finalGameHighScore = Math.max(finalGameHighScore, finalGameScore);
    finalResultDismissed = false;
    saveProgress();
    updateHud(false);
    showFinalGameResult('lose');
  }

  function updateLevelFiveTimer(delta) {
    if (
      activeLevel !== 5
      || !gameActive
      || gamePaused
      || !levelFiveChallengeStarted
      || levelFiveChallengeFinished
    ) return;
    const previousSecond = Math.ceil(levelFiveTimeRemaining);
    levelFiveTimeRemaining = Math.max(0, levelFiveTimeRemaining - delta);
    levelFiveTimerSaveElapsed += delta;
    if (levelFiveTimerSaveElapsed >= 1) {
      levelFiveTimerSaveElapsed = 0;
      saveProgress();
    }
    const remainingSecond = Math.ceil(levelFiveTimeRemaining);
    if (previousSecond > 30 && remainingSecond <= 30) {
      playErrorSound();
      lastLevelFourWarningSecond = remainingSecond;
    } else if (
      remainingSecond <= 10
      && remainingSecond > 0
      && remainingSecond !== lastLevelFourWarningSecond
      && remainingSecond % 5 === 0
    ) {
      playErrorSound();
      lastLevelFourWarningSecond = remainingSecond;
    }
    if (levelFiveTimeRemaining <= 0) expireLevelFiveChallenge();
  }

  function updateLevelFourTimer(delta) {
    if (activeLevel === 5) {
      updateLevelFiveTimer(delta);
      return;
    }
    if (
      activeLevel !== 4
      || !gameActive
      || gamePaused
      || !levelFourChallengeStarted
      || levelFourChallengeFinished
      || levelFourPuzzleComplete
    ) return;
    const previousSecond = Math.ceil(levelFourTimeRemaining);
    levelFourTimeRemaining = Math.max(0, levelFourTimeRemaining - delta);
    levelFourTimerSaveElapsed += delta;
    if (levelFourTimerSaveElapsed >= 1) {
      levelFourTimerSaveElapsed = 0;
      saveProgress();
    }
    const remainingSecond = Math.ceil(levelFourTimeRemaining);
    if (previousSecond > 30 && remainingSecond <= 30) {
      playErrorSound();
      lastLevelFourWarningSecond = remainingSecond;
    } else if (
      remainingSecond <= 10
      && remainingSecond > 0
      && remainingSecond !== lastLevelFourWarningSecond
      && remainingSecond % 5 === 0
    ) {
      playErrorSound();
      lastLevelFourWarningSecond = remainingSecond;
    }
    if (levelFourTimeRemaining <= 0) expireLevelFourChallenge();
  }

  function toggleLevelFourPause() {
    const timedChallengeCanPause = activeLevel === 4
      ? levelFourChallengeStarted && !levelFourChallengeFinished
      : activeLevel === 5 && levelFiveChallengeStarted && !levelFiveChallengeFinished;
    if (
      !timedChallengeCanPause
      || !gameActive
    ) return;
    gamePaused = !gamePaused;
    pressedKeys.clear();
    levelFourPauseScreen.hidden = !gamePaused;
    if (gamePaused) {
      levelFourPausedTime.textContent = formatLevelFourTime(
        activeLevel === 5 ? levelFiveTimeRemaining : levelFourTimeRemaining,
      );
      saveProgress();
      resumeLevelFourButton.focus();
    } else {
      pauseLevelFourButton.focus();
    }
    updateHud(false);
  }

  function restartLevelFourChallenge() {
    if (activeLevel !== 4 || !levelFourUnlocked || levelFourComplete) return;
    activatedLevelFourNodes.clear();
    usedLevelFourCrystals.clear();
    levelFourPuzzleCrystalUsage.clear();
    rewardedLevelFourNodes.clear();
    rewardedLevelFourRareCrystals.clear();
    levelFourPuzzleComplete = false;
    levelFourChallengeStarted = true;
    levelFourChallengeFinished = false;
    levelFourChallengeFailed = false;
    levelFourTimeRemaining = levelFourTimeLimitSeconds;
    levelFourScore = 0;
    levelFourTimeBonus = 0;
    lastLevelFourWarningSecond = 31;
    levelFourTimerSaveElapsed = 0;
    levelFourPausedByVisibility = false;
    gamePaused = false;
    gameActive = true;
    pressedKeys.clear();
    player.x = 720;
    player.y = 730;
    player.vx = 0;
    player.vy = 0;
    player.facing = 1;
    nearbyCrystal = null;
    nearbyNode = null;
    nearbyBarrierSwitch = null;
    nearbySecretEntrance = null;
    nearbyLevelThreeObstacle = null;
    nearbyLevelThreeExitGate = false;
    nearbyLevelTwoExitGate = false;
    nearbyLevelFourExitGate = false;
    levelFourPauseScreen.hidden = true;
    levelFourResultsScreen.hidden = true;
    levelFourVictoryScreen.hidden = true;
    interactionEffects = [];
    interactionMessage = 'Challenge restarted: 03:00. Offered crystals have been returned.';
    announcement.textContent = 'The timed Crystal Master challenge has restarted. Your Level 4 best score is preserved.';
    messageUntil = elapsed + 4;
    lastLevelFourTimerText = '';
    lastLevelFourScore = -1;
    lastLevelFourScoreFlash = '';
    saveProgress();
    updateHud(false);
    pauseLevelFourButton.focus();
  }

  function restartLevelFiveChallenge() {
    if (activeLevel !== 5 || !levelFiveUnlocked) return;
    activatedLevelFiveNodes.clear();
    usedLevelFiveCrystals.clear();
    levelFivePuzzleCrystalUsage.clear();
    rewardedLevelFiveNodes.clear();
    rewardedLevelFiveRareCrystals.clear();
    rewardedLevelFiveStages.clear();
    levelFivePuzzleComplete = false;
    levelFiveChallengeStarted = true;
    levelFiveChallengeFinished = false;
    levelFiveChallengeFailed = false;
    levelFiveTimeRemaining = levelFiveTimeLimitSeconds;
    levelFiveScore = 0;
    levelFiveTimeBonus = 0;
    levelFiveFailedNodeCount = 0;
    finalGameResult = null;
    finalGameScore = 0;
    finalResultDismissed = false;
    lastLevelFourWarningSecond = 31;
    levelFiveTimerSaveElapsed = 0;
    levelFourPausedByVisibility = false;
    gamePaused = false;
    gameActive = true;
    pressedKeys.clear();
    player.x = 720;
    player.y = 804;
    player.vx = 0;
    player.vy = 0;
    player.facing = 1;
    nearbyCrystal = null;
    nearbyNode = null;
    nearbyLevelFiveExitGate = false;
    levelFourPauseScreen.hidden = true;
    finalWinScreen.hidden = true;
    finalLoseScreen.hidden = true;
    interactionEffects = [];
    interactionMessage = 'Challenge reset: 05:00. Offered crystals have been returned.';
    announcement.textContent = 'The final pantograph challenge has restarted. Your Level 5 best score is preserved.';
    messageUntil = elapsed + 5;
    lastLevelFourTimerText = '';
    saveProgress();
    updateHud(false);
    pauseLevelFourButton.focus();
  }

  function resetLevelFivePuzzle() {
    if (activeLevel !== 5 || !gameActive) return;
    restartLevelFiveChallenge();
  }

  function continueLevelFourExploration() {
    if (activeLevel !== 4 || !levelFourChallengeFinished) return;
    levelFourResultsScreen.hidden = true;
    gameActive = true;
    gamePaused = false;
    victoryVisible = false;
    pressedKeys.clear();
    interactionMessage = levelFourChallengeFailed
      ? 'The timed challenge is over. Explore the vault or retry the Master Pantograph.'
      : isLevelFourFinalGateOpen()
        ? 'The final Crystal Gate is open. Find it and press E to complete Level 4.'
        : 'Explore the vault or retry the timed Master Pantograph challenge.';
    announcement.textContent = interactionMessage;
    messageUntil = elapsed + 5;
    updateHud(false);
    returnLevelOneButton.focus();
  }

  function continueAfterLevelFourVictory() {
    if (!levelFourComplete) return;
    levelFourVictoryScreen.hidden = true;
    arrivalScreen.hidden = false;
    gameActive = true;
    gamePaused = false;
    victoryVisible = false;
    pressedKeys.clear();
    interactionMessage = 'Level 4 is complete. Level 5 is unlocked for a future expedition; continue exploring the Crystal Master vault.';
    announcement.textContent = interactionMessage;
    messageUntil = elapsed + 5;
    updateHud(false);
    returnLevelOneButton.focus();
  }

  function hasLevelThreePuzzleRequirements() {
    return discoveredLevelThreeSecrets.size === levelThreeSecretEntrances.length
      && levelThreePantographNodes.every(
        (node) => activatedLevelThreeNodes.has(node.id) || Boolean(getAvailableLevelThreeCrystal(node.crystalType)),
      );
  }

  function getLevelThreePuzzleOrderText() {
    return levelThreePantographNodes.map((node) => {
      const type = levelThreeCollectionTypes.find((item) => item.id === node.crystalType);
      return `${node.name} (${type.label})`;
    }).join(' → ');
  }

  function getLevelThreeRareCount() {
    return Array.from(levelThreeCollectedCrystals)
      .filter((id) => {
        const cluster = getLevelThreeCrystalById(id);
        return cluster && cluster.rare;
      })
      .length;
  }

  function getLevelThreeScoreFromCollections() {
    return Array.from(levelThreeCollectedCrystals).reduce((score, id) => {
      const cluster = getLevelThreeCrystalById(id);
      return cluster ? score + getLevelThreeCrystalPoints(cluster) : score;
    }, 0);
  }

  function getActiveCrystalDiscoveries() {
    if (activeLevel === 1) return discoveredCrystals;
    if (activeLevel === 2) return levelTwoDiscoveredCrystals;
    return levelThreeDiscoveredCrystals;
  }

  function getLevelThreeProgressMessage() {
    const found = discoveredLevelThreeSecrets.size;
    if (levelThreeComplete) return 'Level 3 is complete. Level 4 is unlocked; continue exploring the Hidden Geode.';
    if (levelThreePuzzleComplete) return 'All five nodes resonate. Reach the final exit gate and press E.';
    if (found < levelThreeSecretEntrances.length) {
      return `Discover all three hidden chambers (${found}/${levelThreeSecretEntrances.length}) to awaken the final pantograph.`;
    }
    const missingTypes = levelThreePantographNodes
      .filter((node) => (
        !activatedLevelThreeNodes.has(node.id)
        && !getAvailableLevelThreeCrystal(node.crystalType)
      ))
      .map((node) => levelThreeCollectionTypes.find((type) => type.id === node.crystalType).label);
    if (missingTypes.length) {
      return `Collect one available crystal of each color. Still needed: ${missingTypes.join(', ')}.`;
    }
    return `Sequence: ${getLevelThreePuzzleOrderText()}. Press E at each node.`;
  }

  function getLevelThreeObstacleHint(obstacle) {
    if (obstacle.type === 'platform') return 'A floating crystal platform is shifting nearby. Move around it or wait for it to drift clear.';
    if (obstacle.type === 'swinging') return 'A swinging shard sweeps nearby. Pause or take the side of the passage.';
    if (obstacle.type === 'rotating') return 'A rotating geode is moving nearby. Circle around it carefully.';
    return 'A moving energy barrier is sweeping nearby. Wait for an opening or detour around it.';
  }

  function getLevelTwoProgressMessage() {
    if (levelTwoComplete) return 'Level 2 is complete. Explore the cave or continue to the Level 3 unlock status.';
    if (levelTwoPuzzleComplete) {
      const unopenedBarriers = levelTwoBarriers.length - openedLevelTwoBarriers.size;
      return unopenedBarriers
        ? `All five nodes are connected. Open the remaining ${unopenedBarriers} color path${unopenedBarriers === 1 ? '' : 's'}.`
        : 'All paths are open. Reach the final gate and press E to complete Level 2.';
    }
    const nextNode = levelTwoPantographNodes[activatedLevelTwoNodes.size];
    return `Find the ${nextNode.name} node and press E to activate it.`;
  }

  function getLevelFiveProgressMessage() {
    if (!levelFiveChallengeStarted) return 'Begin the final pantograph challenge from the Level 5 introduction.';
    if (levelFiveChallengeFailed) return 'Time expired. Reset the final challenge to return offered crystals and try again.';
    if (levelFivePuzzleComplete) return 'Final challenge complete. The master geode is awake and the northern crystal gate is open.';
    const nextNode = levelFivePantographNodes[activatedLevelFiveNodes.size];
    if (!nextNode) return 'Follow the numbered sequence to awaken the master geode.';
    const stage = Math.floor(activatedLevelFiveNodes.size / 4);
    const requirement = nextNode.crystalType
      ? ` Offer an available ${getLevelFourCrystalLabel(nextNode.crystalType)} crystal${nextNode.crystalType === 'gold' ? ' (rare shards earn a bonus)' : ''}.`
      : '';
    return `Stage ${stage + 1}/3 · ${levelFiveStageNames[stage]}. Next: ${nextNode.name}.${requirement}`;
  }

  function getLevelFiveInteractionMessage() {
    if (levelFiveChallengeFailed) return 'Time expired. Use RESET FINAL CHALLENGE to try the pantograph again.';
    if (levelFivePuzzleComplete) return 'FINAL CHALLENGE COMPLETED! The master geode shines; the northern crystal gate is open.';
    return getLevelFiveProgressMessage();
  }

  function isLevelTwoBarrierPowered(barrier) {
    return activatedLevelTwoNodes.has(barrier.nodeId);
  }

  function isLevelTwoBarrierClosed(barrier) {
    return isLevelTwoBarrierPowered(barrier) && !openedLevelTwoBarriers.has(barrier.id);
  }

  function getBarrierSwitchMessage(barrier) {
    if (openedLevelTwoBarriers.has(barrier.id)) {
      return `${barrier.name} barrier is open. The path is clear.`;
    }
    if (!isLevelTwoBarrierPowered(barrier)) {
      return `Activate the ${barrier.nodeName} node to power the ${barrier.name} switch.`;
    }
    return `Press E - Open the ${barrier.name} barrier.`;
  }

  function getLevelTwoExitMessage() {
    if (levelTwoComplete) return 'The Level 2 exit is open. Crystal Challenge complete!';
    if (!levelTwoPuzzleComplete) return 'Activate all five pantograph nodes in order first.';
    const closedBarriers = levelTwoBarriers.filter((barrier) => !openedLevelTwoBarriers.has(barrier.id));
    if (closedBarriers.length) {
      return `Open all four color barriers first. ${closedBarriers.length} path${closedBarriers.length === 1 ? '' : 's'} remain.`;
    }
    return 'Press E - Open the final exit gate.';
  }

  function loadProgress() {
    let rawProgress;
    try {
      rawProgress = window.localStorage.getItem(progressStorageKey);
    } catch (error) {
      console.error('Unable to read saved expedition progress.', error);
      return;
    }
    if (!rawProgress) return;

    let progress;
    try {
      progress = JSON.parse(rawProgress);
    } catch (error) {
      console.error('Saved expedition progress is not valid JSON.', error);
      return;
    }
    if (!progress || typeof progress !== 'object' || Array.isArray(progress) || progress.version !== 1) {
      console.error('Saved expedition progress has an unsupported format.');
      return;
    }

    const levelOneCrystalIds = new Set(crystalClusters.map((cluster) => cluster.id));
    const levelTwoCrystalIds = new Set(levelTwoCrystalClusters.map((cluster) => cluster.id));
    const levelThreeCrystalIds = new Set([
      ...levelThreeCrystalClusters,
      ...levelThreeHiddenCrystalClusters,
    ].map((cluster) => cluster.id));
    const levelThreeSecretIds = new Set(levelThreeSecretEntrances.map((entrance) => entrance.id));
    if (Array.isArray(progress.levelOneDiscoveries)) {
      progress.levelOneDiscoveries.forEach((id) => {
        if (levelOneCrystalIds.has(id)) discoveredCrystals.add(id);
      });
    }
    if (Array.isArray(progress.levelTwoDiscoveries)) {
      progress.levelTwoDiscoveries.forEach((id) => {
        if (levelTwoCrystalIds.has(id)) levelTwoDiscoveredCrystals.add(id);
      });
    }

    const restoreOrderedNodes = (savedNodes, nodes, activatedSet) => {
      if (!Array.isArray(savedNodes)) return;
      for (let index = 0; index < nodes.length; index += 1) {
        if (savedNodes.includes(nodes[index].id)) {
          activatedSet.add(nodes[index].id);
        } else {
          break;
        }
      }
    };
    restoreOrderedNodes(progress.levelOneNodes, pantographNodes, activatedNodes);
    restoreOrderedNodes(progress.levelTwoNodes, levelTwoPantographNodes, activatedLevelTwoNodes);
    puzzleComplete = activatedNodes.size === pantographNodes.length;
    levelTwoUnlocked = puzzleComplete;
    levelTwoPuzzleComplete = activatedLevelTwoNodes.size === levelTwoPantographNodes.length;

    if (levelTwoPuzzleComplete && Array.isArray(progress.openedBarriers)) {
      progress.openedBarriers.forEach((id) => {
        const barrier = levelTwoBarriers.find((candidate) => candidate.id === id);
        if (barrier && isLevelTwoBarrierPowered(barrier)) openedLevelTwoBarriers.add(id);
      });
    }
    levelTwoComplete = progress.levelTwoComplete === true
      && levelTwoPuzzleComplete
      && openedLevelTwoBarriers.size === levelTwoBarriers.length;
    levelThreeUnlocked = levelTwoComplete;
    if (levelThreeUnlocked && Array.isArray(progress.levelThreeDiscoveries)) {
      progress.levelThreeDiscoveries.forEach((id) => {
        if (levelThreeCrystalIds.has(id)) levelThreeDiscoveredCrystals.add(id);
      });
    }
    if (levelThreeUnlocked && Array.isArray(progress.levelThreeSecrets)) {
      progress.levelThreeSecrets.forEach((id) => {
        if (levelThreeSecretIds.has(id)) discoveredLevelThreeSecrets.add(id);
      });
    }
    if (levelThreeUnlocked && Array.isArray(progress.levelThreeCollections)) {
      progress.levelThreeCollections.forEach((id) => {
        const cluster = getLevelThreeCrystalById(id);
        if (cluster && (!cluster.secretId || discoveredLevelThreeSecrets.has(cluster.secretId))) {
          levelThreeCollectedCrystals.add(cluster.id);
          levelThreeDiscoveredCrystals.add(cluster.id);
        }
      });
    }
    const savedPuzzleUsage = new Map(
      Array.isArray(progress.levelThreePuzzleCrystalUsage)
        ? progress.levelThreePuzzleCrystalUsage.filter(
          (entry) => Array.isArray(entry) && entry.length === 2,
        )
        : [],
    );
    if (levelThreeUnlocked && discoveredLevelThreeSecrets.size === levelThreeSecretEntrances.length) {
      for (let index = 0; index < levelThreePantographNodes.length; index += 1) {
        const node = levelThreePantographNodes[index];
        if (!Array.isArray(progress.levelThreeNodes) || !progress.levelThreeNodes.includes(node.id)) break;
        const crystalId = savedPuzzleUsage.get(node.id);
        const crystal = getLevelThreeCrystalById(crystalId);
        if (
          !crystal
          || crystal.type !== node.crystalType
          || !levelThreeCollectedCrystals.has(crystal.id)
          || usedLevelThreeCrystals.has(crystal.id)
        ) break;
        usedLevelThreeCrystals.add(crystal.id);
        levelThreePuzzleCrystalUsage.set(node.id, crystal.id);
        activatedLevelThreeNodes.add(node.id);
      }
    }
    levelThreePuzzleComplete = activatedLevelThreeNodes.size === levelThreePantographNodes.length;
    levelThreeComplete = progress.levelThreeComplete === true
      && levelThreePuzzleComplete
      && discoveredLevelThreeSecrets.size === levelThreeSecretEntrances.length;
    levelFourUnlocked = levelThreeComplete;
    const savedLevelFourUsage = new Map(
      Array.isArray(progress.levelFourPuzzleCrystalUsage)
        ? progress.levelFourPuzzleCrystalUsage.filter(
          (entry) => Array.isArray(entry) && entry.length === 2,
        )
        : [],
    );
    if (levelFourUnlocked && Array.isArray(progress.levelFourNodes)) {
      for (let index = 0; index < levelFourPantographNodes.length; index += 1) {
        const node = levelFourPantographNodes[index];
        if (!progress.levelFourNodes.includes(node.id)) break;
        if (node.crystalType) {
          const crystalId = savedLevelFourUsage.get(node.id);
          const crystal = getLevelThreeCrystalById(crystalId);
          if (
            !crystal
            || crystal.type !== node.crystalType
            || !levelThreeCollectedCrystals.has(crystal.id)
            || usedLevelThreeCrystals.has(crystal.id)
            || usedLevelFourCrystals.has(crystal.id)
          ) break;
          usedLevelFourCrystals.add(crystal.id);
          levelFourPuzzleCrystalUsage.set(node.id, crystal.id);
        }
        activatedLevelFourNodes.add(node.id);
      }
    }
    levelFourPuzzleComplete = activatedLevelFourNodes.size === levelFourPantographNodes.length;
    levelFourChallengeStarted = progress.levelFourChallengeStarted === true;
    levelFourChallengeFailed = progress.levelFourChallengeFailed === true;
    levelFourChallengeFinished = progress.levelFourChallengeFinished === true
      || levelFourChallengeFailed
      || levelFourPuzzleComplete;
    levelFourComplete = progress.levelFourComplete === true
      && levelFourChallengeStarted
      && levelFourChallengeFinished
      && !levelFourChallengeFailed
      && levelFourPuzzleComplete;
    levelFiveUnlocked = levelFourComplete;
    levelFourTimeRemaining = Number.isFinite(progress.levelFourTimeRemaining)
      && progress.levelFourTimeRemaining >= 0
      && progress.levelFourTimeRemaining <= levelFourTimeLimitSeconds
      ? progress.levelFourTimeRemaining
      : levelFourTimeLimitSeconds;
    if (levelFourChallengeFailed) levelFourTimeRemaining = 0;
    levelFourScore = Number.isSafeInteger(progress.levelFourScore) && progress.levelFourScore >= 0
      ? progress.levelFourScore
      : 0;
    levelFourHighScore = Number.isSafeInteger(progress.levelFourHighScore) && progress.levelFourHighScore >= 0
      ? Math.max(progress.levelFourHighScore, levelFourScore)
      : levelFourScore;
    levelFourTimeBonus = Number.isSafeInteger(progress.levelFourTimeBonus) && progress.levelFourTimeBonus >= 0
      ? progress.levelFourTimeBonus
      : 0;
    if (Array.isArray(progress.levelFourRewardedNodes)) {
      progress.levelFourRewardedNodes.forEach((id) => {
        if (activatedLevelFourNodes.has(id)) rewardedLevelFourNodes.add(id);
      });
    }
    if (Array.isArray(progress.levelFourRewardedRareCrystals)) {
      progress.levelFourRewardedRareCrystals.forEach((id) => {
        const crystal = getLevelThreeCrystalById(id);
        if (crystal && crystal.rare && usedLevelFourCrystals.has(id)) {
          rewardedLevelFourRareCrystals.add(id);
        }
      });
    }
    const savedLevelFiveUsage = new Map(
      Array.isArray(progress.levelFivePuzzleCrystalUsage)
        ? progress.levelFivePuzzleCrystalUsage.filter(
          (entry) => Array.isArray(entry) && entry.length === 2,
        )
        : [],
    );
    if (
      levelFiveUnlocked
      && progress.levelFiveChallengeStarted === true
      && Array.isArray(progress.levelFiveNodes)
    ) {
      for (let index = 0; index < levelFivePantographNodes.length; index += 1) {
        const node = levelFivePantographNodes[index];
        if (!progress.levelFiveNodes.includes(node.id)) break;
        if (node.crystalType) {
          const crystalId = savedLevelFiveUsage.get(node.id);
          const crystal = getLevelThreeCrystalById(crystalId);
          if (
            !crystal
            || crystal.type !== node.crystalType
            || !levelThreeCollectedCrystals.has(crystal.id)
            || usedLevelThreeCrystals.has(crystal.id)
            || usedLevelFourCrystals.has(crystal.id)
            || usedLevelFiveCrystals.has(crystal.id)
          ) break;
          usedLevelFiveCrystals.add(crystal.id);
          levelFivePuzzleCrystalUsage.set(node.id, crystal.id);
        }
        activatedLevelFiveNodes.add(node.id);
      }
    }
    levelFiveChallengeStarted = levelFiveUnlocked && progress.levelFiveChallengeStarted === true;
    levelFiveChallengeFailed = levelFiveChallengeStarted
      && progress.levelFiveChallengeFailed === true;
    levelFivePuzzleComplete = levelFiveChallengeStarted
      && !levelFiveChallengeFailed
      && progress.levelFivePuzzleComplete === true
      && activatedLevelFiveNodes.size === levelFivePantographNodes.length;
    levelFiveChallengeFinished = levelFivePuzzleComplete || levelFiveChallengeFailed;
    levelFiveTimeRemaining = Number.isFinite(progress.levelFiveTimeRemaining)
      && progress.levelFiveTimeRemaining >= 0
      && progress.levelFiveTimeRemaining <= levelFiveTimeLimitSeconds
      ? progress.levelFiveTimeRemaining
      : levelFiveTimeLimitSeconds;
    if (levelFiveChallengeFailed) levelFiveTimeRemaining = 0;
    levelFiveFailedNodeCount = Number.isInteger(progress.levelFiveFailedNodeCount)
      && progress.levelFiveFailedNodeCount >= 0
      && progress.levelFiveFailedNodeCount <= levelFivePantographNodes.length
      ? progress.levelFiveFailedNodeCount
      : 0;
    levelFiveScore = Number.isSafeInteger(progress.levelFiveScore) && progress.levelFiveScore >= 0
      ? progress.levelFiveScore
      : 0;
    levelFiveHighScore = Number.isSafeInteger(progress.levelFiveHighScore)
      && progress.levelFiveHighScore >= 0
      ? progress.levelFiveHighScore
      : 0;
    if (levelFivePuzzleComplete) levelFiveHighScore = Math.max(levelFiveHighScore, levelFiveScore);
    levelFiveTimeBonus = Number.isSafeInteger(progress.levelFiveTimeBonus)
      && progress.levelFiveTimeBonus >= 0
      && progress.levelFiveTimeBonus <= levelFiveTimeLimitSeconds * levelFiveTimeBonusPerSecond
      ? progress.levelFiveTimeBonus
      : 0;
    if (Array.isArray(progress.levelFiveRewardedNodes)) {
      progress.levelFiveRewardedNodes.forEach((id) => {
        if (activatedLevelFiveNodes.has(id)) rewardedLevelFiveNodes.add(id);
      });
    }
    if (Array.isArray(progress.levelFiveRewardedRareCrystals)) {
      progress.levelFiveRewardedRareCrystals.forEach((id) => {
        const crystal = getLevelThreeCrystalById(id);
        if (crystal && crystal.rare && usedLevelFiveCrystals.has(id)) {
          rewardedLevelFiveRareCrystals.add(id);
        }
      });
    }
    if (Array.isArray(progress.levelFiveRewardedStages)) {
      progress.levelFiveRewardedStages.forEach((stage) => {
        if (Number.isInteger(stage) && stage >= 0 && stage < 3 && activatedLevelFiveNodes.size >= (stage + 1) * 4) {
          rewardedLevelFiveStages.add(stage);
        }
      });
    }
    const restoredScore = getLevelThreeScoreFromCollections();
    levelThreeScore = Number.isSafeInteger(progress.levelThreeScore)
      && progress.levelThreeScore === restoredScore
      ? progress.levelThreeScore
      : restoredScore;
    const savedFinalGameResult = progress.finalGameResult;
    finalGameResult = savedFinalGameResult === 'win' && levelFivePuzzleComplete
      ? 'win'
      : savedFinalGameResult === 'lose' && levelFiveChallengeFailed
        ? 'lose'
        : levelFivePuzzleComplete
          ? 'win'
          : levelFiveChallengeFailed
            ? 'lose'
            : null;
    finalGameScore = Number.isSafeInteger(progress.finalGameScore) && progress.finalGameScore >= 0
      ? progress.finalGameScore
      : getFinalGameScore();
    finalGameHighScore = Number.isSafeInteger(progress.finalGameHighScore)
      && progress.finalGameHighScore >= 0
      ? Math.max(progress.finalGameHighScore, finalGameResult ? finalGameScore : 0)
      : finalGameResult ? finalGameScore : 0;
    finalResultDismissed = finalGameResult !== null && progress.finalResultDismissed === true;
  }

  function saveProgress() {
    const progress = {
      version: 1,
      levelOneNodes: Array.from(activatedNodes),
      levelOneDiscoveries: Array.from(discoveredCrystals),
      levelTwoUnlocked,
      levelTwoNodes: Array.from(activatedLevelTwoNodes),
      levelTwoDiscoveries: Array.from(levelTwoDiscoveredCrystals),
      levelThreeDiscoveries: Array.from(levelThreeDiscoveredCrystals),
      levelThreeCollections: Array.from(levelThreeCollectedCrystals),
      levelThreeNodes: Array.from(activatedLevelThreeNodes),
      levelThreePuzzleCrystalUsage: Array.from(levelThreePuzzleCrystalUsage),
      levelThreeScore,
      levelThreeSecrets: Array.from(discoveredLevelThreeSecrets),
      levelFourNodes: Array.from(activatedLevelFourNodes),
      levelFourPuzzleCrystalUsage: Array.from(levelFourPuzzleCrystalUsage),
      levelFourChallengeStarted,
      levelFourChallengeFinished,
      levelFourChallengeFailed,
      levelFourComplete,
      levelFiveUnlocked,
      levelFourTimeRemaining,
      levelFourScore,
      levelFourHighScore,
      levelFourTimeBonus,
      levelFourRewardedNodes: Array.from(rewardedLevelFourNodes),
      levelFourRewardedRareCrystals: Array.from(rewardedLevelFourRareCrystals),
      levelFiveNodes: Array.from(activatedLevelFiveNodes),
      levelFivePuzzleCrystalUsage: Array.from(levelFivePuzzleCrystalUsage),
      levelFiveChallengeStarted,
      levelFiveChallengeFinished,
      levelFiveChallengeFailed,
      levelFivePuzzleComplete,
      levelFiveTimeRemaining,
      levelFiveScore,
      levelFiveHighScore,
      levelFiveTimeBonus,
      levelFiveFailedNodeCount,
      levelFiveRewardedNodes: Array.from(rewardedLevelFiveNodes),
      levelFiveRewardedRareCrystals: Array.from(rewardedLevelFiveRareCrystals),
      levelFiveRewardedStages: Array.from(rewardedLevelFiveStages),
      finalGameResult,
      finalGameScore,
      finalGameHighScore,
      finalResultDismissed,
      openedBarriers: Array.from(openedLevelTwoBarriers),
      levelTwoComplete,
      levelThreeUnlocked,
      levelThreeComplete,
      levelFourUnlocked,
      levelFourPuzzleComplete,
    };
    try {
      window.localStorage.setItem(progressStorageKey, JSON.stringify(progress));
    } catch (error) {
      console.error('Unable to save expedition progress.', error);
    }
  }

  function resizeCanvas() {
    pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    const bounds = canvas.getBoundingClientRect();
    canvas.width = Math.round(bounds.width * pixelRatio);
    canvas.height = Math.round(bounds.height * pixelRatio);
    scene.scale = Math.max(bounds.width / scene.width, bounds.height / scene.height);
    updateSceneCamera();
  }

  function updateSceneCamera() {
    const bounds = canvas.getBoundingClientRect();
    const scaledWidth = scene.width * scene.scale;
    const scaledHeight = scene.height * scene.scale;
    const minLeft = Math.min(0, bounds.width - scaledWidth);
    const minTop = Math.min(0, bounds.height - scaledHeight);
    scene.left = Math.max(minLeft, Math.min(0, bounds.width / 2 - player.x * scene.scale));
    scene.top = Math.max(minTop, Math.min(0, bounds.height / 2 - player.y * scene.scale));
    scene.visibleBounds = {
      left: Math.max(34, -scene.left / scene.scale + 28),
      right: Math.min(scene.width - 34, (bounds.width - scene.left) / scene.scale - 28),
      top: Math.max(150, -scene.top / scene.scale + 105),
      bottom: Math.min(scene.height - 70, (bounds.height - scene.top) / scene.scale - 45),
    };
    player.x = Math.min(scene.visibleBounds.right, Math.max(scene.visibleBounds.left, player.x));
    player.y = Math.min(scene.visibleBounds.bottom, Math.max(scene.visibleBounds.top, player.y));
  }

  function polygon(points, fill, stroke, lineWidth) {
    context.beginPath();
    context.moveTo(points[0][0], points[0][1]);
    for (let index = 1; index < points.length; index += 1) {
      context.lineTo(points[index][0], points[index][1]);
    }
    context.closePath();
    context.fillStyle = fill;
    context.fill();
    if (stroke) {
      context.strokeStyle = stroke;
      context.lineWidth = lineWidth || 1;
      context.stroke();
    }
  }

  function drawBackground(time) {
    if (activeLevel === 2) {
      drawLevelTwoBackground(time);
    } else if (activeLevel === 3) {
      drawLevelThreeBackground(time);
    } else if (activeLevel === 4) {
      drawLevelFourBackground(time);
    } else if (activeLevel === 5) {
      drawLevelFiveBackground(time);
    } else {
      drawLevelOneBackground(time);
    }
  }

  function drawLevelOneBackground(time) {
    const sky = context.createLinearGradient(0, 0, 0, scene.height);
    sky.addColorStop(0, '#111523');
    sky.addColorStop(0.42, '#17182a');
    sky.addColorStop(0.78, '#111820');
    sky.addColorStop(1, '#080d12');
    context.fillStyle = sky;
    context.fillRect(0, 0, scene.width, scene.height);

    const distantGlow = context.createRadialGradient(1010, 440, 10, 1010, 440, 510);
    distantGlow.addColorStop(0, 'rgba(86, 93, 159, 0.28)');
    distantGlow.addColorStop(0.48, 'rgba(56, 71, 126, 0.11)');
    distantGlow.addColorStop(1, 'rgba(16, 20, 35, 0)');
    context.fillStyle = distantGlow;
    context.fillRect(400, 0, 1040, 850);

    for (let index = 0; index < 7; index += 1) {
      const x = 660 + index * 116;
      const top = 80 + Math.sin(index * 2.3) * 45;
      polygon(
        [[x - 9, 0], [x + 5, 0], [x + 21, top], [x + 7, top + 44], [x - 4, top + 28]],
        index % 2 ? '#202033' : '#1c2030',
      );
    }

    polygon(
      [[0, 0], [1440, 0], [1440, 105], [1380, 127], [1320, 109], [1270, 150],
        [1200, 132], [1156, 170], [1095, 134], [1046, 164], [978, 128], [920, 171],
        [857, 139], [793, 176], [733, 145], [674, 181], [610, 146], [560, 185],
        [488, 148], [430, 180], [364, 143], [300, 170], [238, 125], [170, 155],
        [108, 117], [52, 141], [0, 119]],
      '#171a27',
    );

    polygon(
      [[0, 90], [150, 128], [238, 206], [198, 286], [260, 360], [220, 441], [284, 522],
        [230, 614], [271, 710], [218, 796], [154, 900], [0, 900]],
      '#161b25',
    );
    polygon(
      [[1440, 92], [1324, 137], [1266, 223], [1301, 307], [1248, 380], [1290, 468],
        [1228, 552], [1273, 644], [1226, 735], [1300, 824], [1357, 900], [1440, 900]],
      '#151a25',
    );
    polygon(
      [[0, 755], [100, 730], [192, 755], [281, 718], [370, 753], [473, 724],
        [570, 760], [690, 729], [790, 762], [891, 727], [1008, 757], [1104, 724],
        [1205, 761], [1326, 722], [1440, 758], [1440, 900], [0, 900]],
      '#111820',
    );

    drawWallDetails();
    drawStalactites();
    drawFloor(time);
    drawCrystalClusters(time, crystalClusters);
    drawAtmosphere(time, levelOneEnvironment.particles);
  }

  function drawLevelTwoBackground(time) {
    const stone = context.createLinearGradient(0, 0, 0, scene.height);
    stone.addColorStop(0, '#0b0b17');
    stone.addColorStop(0.42, '#171126');
    stone.addColorStop(0.76, '#101725');
    stone.addColorStop(1, '#080d16');
    context.fillStyle = stone;
    context.fillRect(0, 0, scene.width, scene.height);

    const cavernGlow = context.createRadialGradient(744, 437, 22, 744, 437, 510);
    cavernGlow.addColorStop(0, 'rgba(95, 110, 169, 0.2)');
    cavernGlow.addColorStop(0.48, 'rgba(89, 61, 123, 0.11)');
    cavernGlow.addColorStop(1, 'rgba(15, 14, 29, 0)');
    context.fillStyle = cavernGlow;
    context.fillRect(170, 80, 1100, 680);

    drawLevelTwoCaveWalls();
    drawLevelTwoStreams(time);
    drawLevelTwoFloor(time);
    drawCrystalClusters(time, levelTwoCrystalClusters);
    drawAtmosphere(time, levelTwoEnvironment.particles);
  }

  function drawLevelTwoCaveWalls() {
    polygon(
      [[0, 0], [1440, 0], [1440, 105], [1380, 129], [1332, 112], [1266, 164],
        [1208, 131], [1154, 192], [1089, 148], [1030, 198], [968, 150], [906, 208],
        [843, 161], [774, 218], [710, 171], [639, 212], [577, 159], [511, 201],
        [445, 149], [374, 193], [308, 143], [240, 178], [170, 127], [105, 159],
        [48, 119], [0, 146]],
      '#171321',
    );
    polygon(
      [[0, 98], [147, 143], [238, 224], [197, 303], [267, 381], [212, 470],
        [276, 555], [225, 637], [279, 735], [209, 825], [162, 900], [0, 900]],
      '#171821',
    );
    polygon(
      [[1440, 107], [1325, 151], [1255, 237], [1311, 315], [1237, 404], [1304, 482],
        [1222, 570], [1284, 648], [1229, 741], [1308, 831], [1360, 900], [1440, 900]],
      '#171722',
    );
    polygon(
      [[0, 0], [1440, 0], [1440, 78], [1338, 90], [1264, 64], [1171, 96], [1078, 65],
        [984, 105], [897, 72], [805, 103], [710, 70], [609, 103], [517, 66],
        [424, 99], [326, 60], [235, 89], [144, 56], [63, 91], [0, 67]],
      '#0c0e18',
    );

    const ridges = [
      [[0, 236], [148, 181], [210, 261], [165, 346], [83, 370], [0, 329]],
      [[0, 473], [178, 405], [237, 484], [180, 567], [74, 606], [0, 569]],
      [[1440, 227], [1301, 174], [1243, 253], [1286, 342], [1375, 367], [1440, 333]],
      [[1440, 487], [1279, 419], [1218, 501], [1270, 585], [1370, 624], [1440, 583]],
      [[436, 93], [494, 120], [520, 214], [492, 294], [463, 226]],
      [[1008, 94], [1069, 118], [1098, 210], [1067, 283], [1038, 207]],
    ];
    ridges.forEach((ridge, index) => {
      polygon(ridge, index % 2 ? '#20202d' : '#22202d', 'rgba(192, 163, 201, 0.1)', 1);
    });

    const arch = context.createLinearGradient(0, 250, 0, 600);
    arch.addColorStop(0, 'rgba(138, 108, 163, 0.05)');
    arch.addColorStop(1, 'rgba(161, 98, 181, 0.24)');
    context.beginPath();
    context.moveTo(420, 596);
    context.bezierCurveTo(452, 337, 535, 244, 720, 229);
    context.bezierCurveTo(905, 244, 988, 337, 1020, 596);
    context.strokeStyle = arch;
    context.lineWidth = 34;
    context.stroke();
    context.beginPath();
    context.moveTo(432, 597);
    context.bezierCurveTo(464, 354, 550, 274, 720, 258);
    context.bezierCurveTo(890, 274, 976, 354, 1008, 597);
    context.strokeStyle = 'rgba(211, 170, 224, 0.12)';
    context.lineWidth = 2;
    context.stroke();

    levelTwoEnvironment.rocks.forEach((rock) => {
      context.save();
      context.translate(rock.x, rock.y);
      context.rotate(rock.angle);
      const shades = ['#242330', '#1d222d', '#302632'];
      polygon(
        [[-rock.size, 0], [-rock.size * 0.42, -rock.size * 0.74], [rock.size * 0.68, -rock.size * 0.55], [rock.size, rock.size * 0.14], [0, rock.size * 0.75]],
        shades[rock.shade],
      );
      context.restore();
    });
  }

  function drawLevelTwoStreams(time) {
    const streams = [
      { x: 455, color: '#70e9f4', phase: 0.2 },
      { x: 1002, color: '#c994ff', phase: 1.7 },
    ];
    streams.forEach((stream) => {
      const x = stream.x + Math.sin(time * 0.55 + stream.phase) * 5;
      context.save();
      context.lineCap = 'round';
      context.shadowColor = stream.color;
      context.shadowBlur = 28;
      context.strokeStyle = stream.color;
      context.globalAlpha = 0.18;
      context.lineWidth = 38;
      context.beginPath();
      context.moveTo(x - 24, 164);
      context.bezierCurveTo(x + 24, 320, x - 30, 468, x + 8, 718);
      context.stroke();

      context.globalAlpha = 0.56;
      context.shadowBlur = 16;
      context.lineWidth = 6;
      context.beginPath();
      context.moveTo(x - 24, 164);
      context.bezierCurveTo(x + 24, 320, x - 30, 468, x + 8, 718);
      context.stroke();

      context.globalAlpha = 0.82;
      context.shadowBlur = 8;
      context.lineWidth = 2;
      context.setLineDash([12, 19]);
      context.lineDashOffset = -time * 56;
      context.beginPath();
      context.moveTo(x - 24, 164);
      context.bezierCurveTo(x + 24, 320, x - 30, 468, x + 8, 718);
      context.stroke();
      context.setLineDash([]);

      context.globalAlpha = 0.34;
      context.beginPath();
      context.ellipse(x + 8, 722, 62 + Math.sin(time * 2 + stream.phase) * 6, 12, 0, 0, Math.PI * 2);
      context.fillStyle = stream.color;
      context.fill();
      context.restore();
    });
  }

  function drawLevelTwoFloor(time) {
    const floor = context.createLinearGradient(0, 720, 0, scene.height);
    floor.addColorStop(0, 'rgba(16, 20, 32, 0.2)');
    floor.addColorStop(0.26, 'rgba(14, 19, 30, 0.86)');
    floor.addColorStop(1, '#080c14');
    polygon(
      [[0, 742], [113, 721], [239, 751], [370, 727], [507, 754], [644, 726],
        [776, 755], [916, 724], [1056, 752], [1194, 722], [1320, 750], [1440, 726],
        [1440, 900], [0, 900]],
      floor,
    );

    context.beginPath();
    context.moveTo(24, 779);
    context.bezierCurveTo(308, 738, 430, 814, 688, 777);
    context.bezierCurveTo(943, 741, 1137, 817, 1416, 770);
    context.strokeStyle = 'rgba(145, 174, 202, 0.19)';
    context.lineWidth = 2;
    context.stroke();

    context.save();
    context.globalCompositeOperation = 'lighter';
    context.lineCap = 'round';
    context.shadowColor = '#58cce4';
    context.shadowBlur = 18;
    context.globalAlpha = 0.18;
    context.lineWidth = 20;
    context.beginPath();
    context.moveTo(80, 741);
    context.bezierCurveTo(340, 769, 479, 725, 720, 748);
    context.bezierCurveTo(944, 770, 1112, 725, 1360, 748);
    context.strokeStyle = '#54cde3';
    context.stroke();
    context.globalAlpha = 0.7;
    context.shadowBlur = 8;
    context.lineWidth = 2;
    context.setLineDash([8, 17]);
    context.lineDashOffset = -time * 40;
    context.beginPath();
    context.moveTo(80, 741);
    context.bezierCurveTo(340, 769, 479, 725, 720, 748);
    context.bezierCurveTo(944, 770, 1112, 725, 1360, 748);
    context.stroke();
    context.setLineDash([]);
    context.restore();
  }

  function drawLevelThreeBackground(time) {
    const stone = context.createLinearGradient(0, 0, 0, scene.height);
    stone.addColorStop(0, '#100d1c');
    stone.addColorStop(0.38, '#171426');
    stone.addColorStop(0.72, '#111422');
    stone.addColorStop(1, '#080b14');
    context.fillStyle = stone;
    context.fillRect(0, 0, scene.width, scene.height);

    const geodeGlow = context.createRadialGradient(720, 470, 24, 720, 470, 590);
    geodeGlow.addColorStop(0, 'rgba(147, 84, 157, 0.19)');
    geodeGlow.addColorStop(0.48, 'rgba(74, 86, 139, 0.1)');
    geodeGlow.addColorStop(1, 'rgba(9, 10, 21, 0)');
    context.fillStyle = geodeGlow;
    context.fillRect(0, 0, scene.width, scene.height);

    drawLevelThreeCaveWalls();
    drawLevelThreeTunnelFloors(time);
    drawLevelThreeSecretEntrances(time);
    drawLevelThreeGeodes(time);
    drawLevelThreeFinalChamber(time);
    const collectibleClusters = getVisibleCrystalClusters();
    drawCrystalClusters(time, collectibleClusters);
    drawLevelThreeCollectibleMarkers(time, collectibleClusters);
    drawLevelThreeSymbols(time);
    drawAtmosphere(time, levelThreeEnvironment.particles);
  }

  function drawLevelFourBackground(time) {
    const stone = context.createLinearGradient(0, 0, 0, scene.height);
    stone.addColorStop(0, '#0b1321');
    stone.addColorStop(0.38, '#101b2c');
    stone.addColorStop(0.72, '#111827');
    stone.addColorStop(1, '#080d16');
    context.fillStyle = stone;
    context.fillRect(0, 0, scene.width, scene.height);

    const masterGlow = context.createRadialGradient(720, 425, 24, 720, 425, 650);
    masterGlow.addColorStop(0, 'rgba(77, 156, 183, 0.21)');
    masterGlow.addColorStop(0.44, 'rgba(94, 92, 161, 0.13)');
    masterGlow.addColorStop(1, 'rgba(8, 11, 20, 0)');
    context.fillStyle = masterGlow;
    context.fillRect(0, 0, scene.width, scene.height);

    drawLevelFourCaveWalls();
    drawLevelFourTerraces(time);
    drawCrystalClusters(time, levelFourCrystalClusters);
    drawLevelFourAncientDoors(time);
    drawLevelFourWallSymbols(time);
    drawAtmosphere(time, levelFourEnvironment.particles);
  }

  function drawLevelFiveBackground(time) {
    const stone = context.createLinearGradient(0, 0, 0, scene.height);
    stone.addColorStop(0, '#160b19');
    stone.addColorStop(0.38, '#21121e');
    stone.addColorStop(0.72, '#17131f');
    stone.addColorStop(1, '#090d16');
    context.fillStyle = stone;
    context.fillRect(0, 0, scene.width, scene.height);

    const deepGlow = context.createRadialGradient(720, 464, 18, 720, 464, 690);
    deepGlow.addColorStop(0, 'rgba(255, 164, 91, 0.21)');
    deepGlow.addColorStop(0.32, 'rgba(153, 77, 132, 0.19)');
    deepGlow.addColorStop(0.68, 'rgba(57, 91, 145, 0.1)');
    deepGlow.addColorStop(1, 'rgba(5, 8, 17, 0)');
    context.fillStyle = deepGlow;
    context.fillRect(0, 0, scene.width, scene.height);

    drawLevelFiveCaveWalls();
    drawLevelFiveCavePaths(time);
    drawLevelFiveAncientStructures(time);
    drawLevelFiveFinalGate(time);
    drawLevelFiveGrandGeode(time);
    drawCrystalClusters(time, levelFiveCrystalClusters);
    drawLevelFiveWallSymbols(time);
    drawAtmosphere(time, levelFiveEnvironment.particles);
  }

  function drawLevelFiveFinalGate(time) {
    const open = levelFivePuzzleComplete;
    const pulse = (Math.sin(time * 2.2) + 1) * 0.5;
    const shift = open ? 38 + pulse * 7 : 0;
    context.save();
    context.globalCompositeOperation = 'lighter';
    context.strokeStyle = open ? levelFivePalette.gold.light : levelFivePalette.purple.main;
    context.shadowColor = open ? levelFivePalette.gold.shadow : levelFivePalette.purple.shadow;
    context.shadowBlur = open ? 28 : 12;
    context.lineWidth = 5;
    context.beginPath();
    context.arc(levelFiveExitGate.x, levelFiveExitGate.y + 32, 79, Math.PI, 0);
    context.lineTo(levelFiveExitGate.x + 79, levelFiveExitGate.y + 83);
    context.moveTo(levelFiveExitGate.x - 79, levelFiveExitGate.y + 83);
    context.lineTo(levelFiveExitGate.x - 79, levelFiveExitGate.y + 32);
    context.stroke();

    context.fillStyle = 'rgba(27, 21, 39, 0.92)';
    context.fillRect(levelFiveExitGate.x - 68 - shift, levelFiveExitGate.y + 30, 55, 60);
    context.fillRect(levelFiveExitGate.x + 13 + shift, levelFiveExitGate.y + 30, 55, 60);
    context.strokeStyle = open ? levelFivePalette.gold.light : levelFivePalette.purple.main;
    context.lineWidth = 2;
    context.strokeRect(levelFiveExitGate.x - 68 - shift, levelFiveExitGate.y + 30, 55, 60);
    context.strokeRect(levelFiveExitGate.x + 13 + shift, levelFiveExitGate.y + 30, 55, 60);
    context.fillStyle = open ? levelFivePalette.gold.light : levelFivePalette.purple.light;
    context.font = 'bold 9px Consolas, monospace';
    context.textAlign = 'center';
    context.fillText(open ? 'EXIT · OPEN' : 'FINAL GATE · SEALED', levelFiveExitGate.x, levelFiveExitGate.y + 108);
    context.restore();
  }

  function drawLevelFiveCaveWalls() {
    polygon(
      [[0, 0], [1440, 0], [1440, 114], [1368, 149], [1296, 116], [1220, 171],
        [1140, 124], [1058, 181], [974, 124], [892, 179], [808, 126], [720, 190],
        [632, 126], [548, 177], [462, 123], [378, 174], [294, 117], [210, 166],
        [128, 119], [52, 151], [0, 117]],
      '#241522',
    );
    polygon(
      [[0, 92], [148, 139], [222, 226], [181, 309], [248, 393], [184, 476],
        [251, 565], [190, 656], [244, 746], [170, 842], [124, 900], [0, 900]],
      '#211522',
    );
    polygon(
      [[1440, 90], [1301, 142], [1234, 229], [1296, 313], [1228, 398], [1292, 486],
        [1222, 573], [1284, 663], [1228, 755], [1302, 846], [1357, 900], [1440, 900]],
      '#1c1725',
    );
    polygon(
      [[0, 0], [1440, 0], [1440, 76], [1350, 95], [1266, 63], [1171, 103],
        [1083, 64], [992, 104], [900, 67], [810, 108], [720, 70], [630, 108],
        [538, 65], [447, 101], [356, 62], [264, 100], [174, 60], [82, 98], [0, 67]],
      '#0b0c16',
    );
    polygon(
      [[0, 764], [112, 730], [218, 764], [328, 724], [440, 764], [552, 728],
        [664, 766], [776, 727], [888, 765], [1000, 726], [1112, 765], [1224, 726],
        [1332, 762], [1440, 728], [1440, 900], [0, 900]],
      '#12131c',
    );

    const ridges = [
      [[32, 222], [170, 174], [242, 260], [190, 345], [92, 370], [0, 330]],
      [[0, 492], [162, 421], [240, 501], [180, 594], [72, 627], [0, 584]],
      [[1440, 220], [1308, 176], [1234, 258], [1286, 346], [1384, 377], [1440, 335]],
      [[1440, 496], [1284, 423], [1211, 509], [1276, 600], [1375, 633], [1440, 592]],
      [[410, 82], [478, 117], [506, 226], [474, 310], [441, 224]],
      [[1026, 82], [1092, 116], [1123, 224], [1088, 307], [1054, 220]],
    ];
    ridges.forEach((ridge, index) => {
      polygon(ridge, index % 2 ? '#2b1d2b' : '#261b2b', 'rgba(231, 184, 202, 0.11)', 1);
    });

    levelFiveEnvironment.rocks.forEach((rock) => {
      context.save();
      context.translate(rock.x, rock.y);
      context.rotate(rock.angle);
      const shades = ['#2b202c', '#22202d', '#30232e'];
      polygon(
        [[-rock.size, 0], [-rock.size * 0.38, -rock.size * 0.76],
          [rock.size * 0.7, -rock.size * 0.54], [rock.size, rock.size * 0.16],
          [0, rock.size * 0.74]],
        shades[rock.shade],
      );
      context.restore();
    });
  }

  function drawLevelFiveCavePaths(time) {
    const paths = [
      { color: '#ffc36f', draw() {
        context.moveTo(720, 876);
        context.bezierCurveTo(702, 775, 746, 692, 720, 612);
        context.bezierCurveTo(693, 550, 690, 500, 720, 438);
        context.bezierCurveTo(738, 370, 720, 315, 720, 220);
      } },
      { color: '#67ccff', draw() {
        context.moveTo(715, 628);
        context.bezierCurveTo(623, 606, 574, 580, 496, 566);
        context.bezierCurveTo(412, 554, 348, 534, 238, 548);
        context.bezierCurveTo(212, 490, 247, 427, 305, 374);
        context.bezierCurveTo(358, 331, 405, 316, 505, 328);
      } },
      { color: '#bd8cff', draw() {
        context.moveTo(725, 626);
        context.bezierCurveTo(813, 603, 870, 578, 946, 563);
        context.bezierCurveTo(1030, 546, 1104, 533, 1200, 550);
        context.bezierCurveTo(1236, 486, 1202, 420, 1140, 373);
        context.bezierCurveTo(1083, 330, 1031, 314, 935, 326);
      } },
      { color: '#ff647d', draw() {
        context.moveTo(720, 452);
        context.bezierCurveTo(638, 432, 576, 405, 524, 350);
        context.moveTo(720, 452);
        context.bezierCurveTo(802, 432, 866, 405, 918, 350);
      } },
    ];
    paths.forEach((path, index) => {
      context.save();
      context.lineCap = 'round';
      context.globalCompositeOperation = 'lighter';
      context.beginPath();
      path.draw();
      context.globalAlpha = 0.13;
      context.strokeStyle = path.color;
      context.shadowColor = path.color;
      context.shadowBlur = 30;
      context.lineWidth = 34;
      context.stroke();
      context.globalAlpha = 0.3;
      context.shadowBlur = 13;
      context.lineWidth = 6;
      context.stroke();
      context.globalAlpha = 0.66;
      context.shadowBlur = 6;
      context.lineWidth = 1.5;
      context.setLineDash([8, 18]);
      context.lineDashOffset = -time * (28 + index * 6);
      context.stroke();
      context.restore();
    });

    context.save();
    context.globalAlpha = 0.32;
    context.strokeStyle = 'rgba(245, 220, 199, 0.35)';
    context.lineWidth = 1.3;
    [
      [720, 862, 720, 656],
      [722, 613, 494, 570],
      [718, 613, 946, 568],
      [240, 548, 319, 383],
      [1200, 550, 1130, 382],
    ].forEach(([startX, startY, endX, endY]) => {
      context.beginPath();
      context.moveTo(startX, startY);
      context.lineTo(endX, endY);
      context.stroke();
    });
    context.restore();
  }

  function drawLevelFiveAncientStructures(time) {
    const structures = [
      { x: 290, y: 537, color: levelFivePalette.blue, symbol: 'ᚷ' },
      { x: 1152, y: 538, color: levelFivePalette.red, symbol: 'ᛟ' },
      { x: 720, y: 290, color: levelFivePalette.gold, symbol: '✧' },
    ];
    structures.forEach((structure, index) => {
      const pulse = 0.72 + (Math.sin(time * 1.05 + index * 1.7) + 1) * 0.14;
      const left = structure.x - 42;
      const top = structure.y - 112;
      context.save();
      context.globalCompositeOperation = 'lighter';
      context.globalAlpha = 0.13 * pulse;
      context.fillStyle = structure.color.shadow;
      context.shadowColor = structure.color.shadow;
      context.shadowBlur = 28;
      context.fillRect(left - 8, top + 36, 100, 82);
      context.globalAlpha = 0.12 * pulse;
      context.fillStyle = structure.color.main;
      context.fillRect(left + 8, top + 45, 68, 72);
      context.globalAlpha = 0.34 * pulse;
      context.strokeStyle = structure.color.light;
      context.lineWidth = 1.2;
      context.beginPath();
      context.moveTo(structure.x, top + 46);
      context.lineTo(structure.x, structure.y - 8);
      context.moveTo(left + 23, top + 69);
      context.lineTo(left + 61, top + 69);
      context.stroke();
      context.globalAlpha = 0.48 * pulse;
      context.strokeStyle = structure.color.main;
      context.lineWidth = 5;
      context.beginPath();
      context.moveTo(left, structure.y);
      context.lineTo(left, top + 32);
      context.quadraticCurveTo(structure.x, top - 22, left + 84, top + 32);
      context.lineTo(left + 84, structure.y);
      context.stroke();
      context.globalAlpha = 0.7 * pulse;
      context.font = '26px Georgia, serif';
      context.textAlign = 'center';
      context.fillStyle = structure.color.light;
      context.fillText(structure.symbol, structure.x, top + 45);
      context.restore();

      context.save();
      context.strokeStyle = 'rgba(234, 215, 202, 0.22)';
      context.lineWidth = 3;
      context.beginPath();
      context.moveTo(left - 20, structure.y);
      context.lineTo(left - 15, top + 28);
      context.lineTo(structure.x, top - 32);
      context.lineTo(left + 99, top + 28);
      context.lineTo(left + 104, structure.y);
      context.stroke();
      context.restore();
    });
  }

  function drawLevelFiveGrandGeode(time) {
    const center = { x: 720, y: 470 };
    const pulse = (Math.sin(time * 1.1) + 1) * 0.5;
    const awakened = levelFivePuzzleComplete;
    const halo = context.createRadialGradient(center.x, center.y, 36, center.x, center.y, 352);
    halo.addColorStop(0, `rgba(255, 220, 147, ${awakened ? 0.38 + pulse * 0.12 : 0.19 + pulse * 0.09})`);
    halo.addColorStop(0.42, `rgba(158, 95, 183, ${awakened ? 0.24 + pulse * 0.08 : 0.16 + pulse * 0.05})`);
    halo.addColorStop(1, 'rgba(34, 24, 47, 0)');
    context.fillStyle = halo;
    context.fillRect(center.x - 370, center.y - 330, 740, 670);

    context.save();
    context.globalAlpha = awakened ? 0.8 + pulse * 0.15 : 0.44 + pulse * 0.12;
    context.strokeStyle = awakened ? '#ffe5a7' : '#d6a8ff';
    context.shadowColor = awakened ? '#ffce67' : '#b676ff';
    context.shadowBlur = awakened ? 36 : 24;
    context.lineWidth = 2;
    context.setLineDash([14, 11]);
    context.lineDashOffset = -time * 12;
    context.beginPath();
    context.ellipse(center.x, center.y + 42, 287, 174, 0, 0, Math.PI * 2);
    context.stroke();
    context.setLineDash([]);

    context.globalAlpha = 0.35;
    context.strokeStyle = '#ffe0a6';
    context.lineWidth = 1.2;
    for (let index = 0; index < 12; index += 1) {
      const angle = (index / 12) * Math.PI * 2 - Math.PI / 2;
      context.beginPath();
      context.moveTo(center.x + Math.cos(angle) * 194, center.y + 38 + Math.sin(angle) * 116);
      context.lineTo(center.x + Math.cos(angle) * 282, center.y + 42 + Math.sin(angle) * 170);
      context.stroke();
    }
    context.restore();

    context.save();
    context.globalAlpha = 0.6;
    polygon(
      [[720, 232], [793, 318], [842, 418], [827, 526], [770, 606],
        [720, 631], [664, 596], [612, 508], [599, 409], [643, 314]],
      'rgba(33, 25, 45, 0.52)',
      'rgba(236, 199, 245, 0.38)',
      2,
    );
    context.restore();

    drawCrystal(center.x, center.y + 132, 270 + pulse * 9, levelFivePalette.white, 0, time, 121);
    drawCrystal(center.x - 116, center.y + 135, 174, levelFivePalette.blue, -0.14, time, 122);
    drawCrystal(center.x + 123, center.y + 142, 194, levelFivePalette.gold, 0.13, time, 123);
    drawCrystal(center.x - 48, center.y + 157, 145, levelFivePalette.purple, -0.22, time, 124);
    drawCrystal(center.x + 60, center.y + 154, 156, levelFivePalette.red, 0.19, time, 125);

    context.save();
    context.globalCompositeOperation = 'lighter';
    for (let index = 0; index < 20; index += 1) {
      const angle = time * 0.24 + index * Math.PI * 2 / 20;
      const orbit = 150 + Math.sin(time + index) * 18;
      context.globalAlpha = 0.28 + (Math.sin(time * 1.7 + index) + 1) * 0.22;
      context.fillStyle = [levelFivePalette.red, levelFivePalette.gold, levelFivePalette.blue, levelFivePalette.purple, levelFivePalette.white][index % 5].light;
      context.shadowColor = context.fillStyle;
      context.shadowBlur = 14;
      context.beginPath();
      context.arc(center.x + Math.cos(angle) * orbit, center.y + 54 + Math.sin(angle) * orbit * 0.58, 2 + (index % 3) * 0.6, 0, Math.PI * 2);
      context.fill();
    }
    context.restore();
  }

  function drawLevelFiveWallSymbols(time) {
    const symbols = [
      { x: 395, y: 276, color: levelFivePalette.red, phase: 0.2 },
      { x: 1048, y: 276, color: levelFivePalette.blue, phase: 1.4 },
      { x: 180, y: 619, color: levelFivePalette.gold, phase: 2.2 },
      { x: 1264, y: 617, color: levelFivePalette.purple, phase: 3.1 },
    ];
    symbols.forEach((symbol) => {
      const pulse = 0.6 + (Math.sin(time * 1.3 + symbol.phase) + 1) * 0.17;
      context.save();
      context.translate(symbol.x, symbol.y);
      context.globalCompositeOperation = 'lighter';
      context.globalAlpha = pulse;
      context.strokeStyle = symbol.color.main;
      context.shadowColor = symbol.color.shadow;
      context.shadowBlur = 16;
      context.lineWidth = 1.5;
      context.beginPath();
      context.arc(0, 0, 30 + Math.sin(time + symbol.phase) * 2, 0, Math.PI * 2);
      context.moveTo(-17, 0);
      context.lineTo(17, 0);
      context.moveTo(0, -17);
      context.lineTo(0, 17);
      context.moveTo(-12, -12);
      context.lineTo(12, 12);
      context.moveTo(12, -12);
      context.lineTo(-12, 12);
      context.stroke();
      context.restore();
    });
  }

  function drawLevelFourCaveWalls() {
    polygon(
      [[0, 0], [1440, 0], [1440, 106], [1364, 137], [1294, 104], [1218, 157],
        [1140, 112], [1060, 168], [980, 121], [902, 180], [820, 126], [740, 183],
        [660, 127], [580, 174], [500, 118], [418, 169], [337, 114], [256, 158],
        [176, 108], [92, 155], [0, 113]],
      '#131b2b',
    );
    polygon(
      [[0, 90], [142, 135], [206, 214], [170, 303], [246, 383], [184, 470],
        [244, 560], [176, 650], [226, 746], [154, 836], [106, 900], [0, 900]],
      '#121b29',
    );
    polygon(
      [[1440, 98], [1304, 142], [1242, 222], [1298, 310], [1226, 398], [1284, 486],
        [1214, 575], [1270, 664], [1206, 754], [1286, 844], [1342, 900], [1440, 900]],
      '#121a2b',
    );
    polygon(
      [[0, 0], [1440, 0], [1440, 74], [1352, 91], [1266, 60], [1178, 99], [1086, 63],
        [998, 101], [904, 69], [811, 112], [720, 75], [626, 108], [534, 64],
        [438, 98], [344, 60], [250, 96], [162, 58], [70, 95], [0, 64]],
      '#090f1a',
    );

    const facets = [
      [[38, 229], [174, 178], [242, 255], [194, 340], [98, 367], [0, 330]],
      [[0, 502], [165, 431], [235, 505], [176, 596], [72, 633], [0, 590]],
      [[1440, 222], [1304, 174], [1234, 251], [1288, 341], [1380, 374], [1440, 334]],
      [[1440, 508], [1286, 438], [1215, 514], [1274, 606], [1375, 638], [1440, 600]],
      [[405, 86], [464, 112], [501, 215], [471, 302], [439, 214]],
      [[1005, 82], [1072, 112], [1110, 216], [1076, 302], [1042, 210]],
    ];
    facets.forEach((facet, index) => {
      polygon(facet, index % 2 ? '#202638' : '#1c2637', 'rgba(190, 218, 237, 0.12)', 1);
    });

    levelFourEnvironment.rocks.forEach((rock) => {
      context.save();
      context.translate(rock.x, rock.y);
      context.rotate(rock.angle);
      const shades = ['#1d2938', '#222739', '#2a2a3c'];
      polygon(
        [[-rock.size, 0], [-rock.size * 0.38, -rock.size * 0.76], [rock.size * 0.7, -rock.size * 0.54], [rock.size, rock.size * 0.16], [0, rock.size * 0.74]],
        shades[rock.shade],
      );
      context.restore();
    });
  }

  function drawLevelFourTerraces(time) {
    const terraces = [
      [[46, 712], [184, 673], [313, 695], [418, 667], [495, 704], [453, 746], [274, 765], [106, 751]],
      [[945, 707], [1050, 671], [1178, 694], [1315, 659], [1424, 704], [1360, 756], [1196, 772], [1030, 750]],
      [[290, 521], [388, 493], [497, 508], [552, 543], [508, 570], [394, 561], [306, 582]],
      [[886, 535], [962, 498], [1065, 505], [1153, 478], [1201, 516], [1127, 553], [1000, 573], [914, 563]],
      [[562, 266], [653, 245], [785, 249], [880, 222], [952, 251], [902, 281], [752, 297], [634, 285]],
    ];
    terraces.forEach((points, index) => {
      polygon(points, index % 2 ? 'rgba(31, 40, 59, 0.88)' : 'rgba(27, 38, 55, 0.91)', 'rgba(181, 210, 230, 0.12)', 1);
      context.beginPath();
      context.moveTo(points[0][0], points[0][1]);
      points.slice(1, 5).forEach(([x, y]) => context.lineTo(x, y));
      context.strokeStyle = index % 2 ? 'rgba(108, 225, 238, 0.26)' : 'rgba(255, 202, 111, 0.24)';
      context.lineWidth = 2;
      context.stroke();
    });

    const floor = context.createLinearGradient(0, 720, 0, scene.height);
    floor.addColorStop(0, 'rgba(14, 22, 35, 0.08)');
    floor.addColorStop(0.36, 'rgba(12, 18, 30, 0.66)');
    floor.addColorStop(1, '#080c14');
    polygon(
      [[0, 767], [124, 735], [264, 765], [404, 732], [544, 768], [684, 737],
        [824, 771], [964, 734], [1104, 770], [1240, 733], [1360, 762], [1440, 744],
        [1440, 900], [0, 900]],
      floor,
    );

    const paths = [
      { color: '#6be6f3', phase: 0.3, draw() {
        context.moveTo(720, 829);
        context.bezierCurveTo(702, 698, 492, 666, 392, 552);
        context.bezierCurveTo(293, 443, 394, 337, 563, 279);
        context.bezierCurveTo(657, 247, 786, 251, 878, 264);
      } },
      { color: '#ffd076', phase: 1.8, draw() {
        context.moveTo(720, 829);
        context.bezierCurveTo(760, 701, 969, 666, 1068, 548);
        context.bezierCurveTo(1162, 438, 1055, 342, 878, 264);
      } },
    ];
    paths.forEach((path) => {
      context.save();
      context.globalCompositeOperation = 'lighter';
      context.lineCap = 'round';
      context.beginPath();
      path.draw();
      context.strokeStyle = path.color;
      context.globalAlpha = 0.11;
      context.shadowColor = path.color;
      context.shadowBlur = 28;
      context.lineWidth = 34;
      context.stroke();
      context.globalAlpha = 0.35;
      context.shadowBlur = 10;
      context.lineWidth = 5;
      context.stroke();
      context.globalAlpha = 0.82;
      context.setLineDash([9, 18]);
      context.lineDashOffset = -time * 36 + path.phase * 20;
      context.lineWidth = 1.5;
      context.stroke();
      context.restore();
    });
  }

  function drawLevelFourAncientDoors(time) {
    levelFourAncientDoors.forEach((door, index) => {
      const pulse = 0.76 + (Math.sin(time * 1.35 + index * 1.6) + 1) * 0.12;
      const left = door.x - door.width / 2;
      const top = door.y - door.height;
      context.save();
      context.globalCompositeOperation = 'lighter';
      context.globalAlpha = 0.24 * pulse;
      context.fillStyle = door.color.shadow;
      context.shadowColor = door.color.shadow;
      context.shadowBlur = 30;
      context.fillRect(left - 14, top + 28, door.width + 28, door.height - 28);
      context.globalAlpha = 0.5 * pulse;
      context.lineWidth = 8;
      context.beginPath();
      context.moveTo(left, door.y);
      context.lineTo(left, top + 48);
      context.quadraticCurveTo(door.x, top - 22, left + door.width, top + 48);
      context.lineTo(left + door.width, door.y);
      context.strokeStyle = door.color.main;
      context.stroke();
      context.globalAlpha = 0.18 + pulse * 0.12;
      context.fillStyle = door.color.main;
      context.fillRect(left + 8, top + 54, door.width - 16, door.height - 58);
      context.restore();

      context.save();
      context.strokeStyle = door.color.light;
      context.globalAlpha = 0.55 * pulse;
      context.lineWidth = 1.2;
      context.beginPath();
      context.moveTo(door.x, top + 62);
      context.lineTo(door.x, door.y - 22);
      context.moveTo(door.x - 22, top + 90);
      context.lineTo(door.x + 22, top + 90);
      context.stroke();
      context.fillStyle = door.color.light;
      context.font = `${Math.round(22 * pulse)}px Georgia, serif`;
      context.textAlign = 'center';
      context.fillText(door.symbol, door.x, top + 48);
      context.textAlign = 'start';
      context.restore();
    });
  }

  function drawLevelFourWallSymbols(time) {
    const symbols = [
      { x: 478, y: 339, color: levelFourPalette.violet, phase: 0.7 },
      { x: 964, y: 344, color: levelFourPalette.cyan, phase: 1.9 },
      { x: 720, y: 624, color: levelFourPalette.white, phase: 2.8 },
    ];
    symbols.forEach((symbol) => {
      const pulse = 0.58 + (Math.sin(time * 1.6 + symbol.phase) + 1) * 0.18;
      context.save();
      context.translate(symbol.x, symbol.y);
      context.globalCompositeOperation = 'lighter';
      context.globalAlpha = pulse;
      context.strokeStyle = symbol.color.main;
      context.shadowColor = symbol.color.shadow;
      context.shadowBlur = 14;
      context.lineWidth = 1.4;
      context.beginPath();
      context.arc(0, 0, 26 + Math.sin(time + symbol.phase) * 2, 0, Math.PI * 2);
      context.moveTo(-14, 0);
      context.lineTo(14, 0);
      context.moveTo(0, -15);
      context.lineTo(0, 15);
      context.moveTo(-10, -10);
      context.lineTo(10, 10);
      context.moveTo(10, -10);
      context.lineTo(-10, 10);
      context.stroke();
      context.restore();
    });
  }

  function drawLevelThreeFinalChamber(time) {
    const awake = discoveredLevelThreeSecrets.size === levelThreeSecretEntrances.length;
    const complete = levelThreePuzzleComplete;
    const pulse = (Math.sin(time * 1.8) + 1) * 0.5;
    const center = levelThreeFinalGeode;
    const chamberGlow = context.createRadialGradient(center.x, center.y, 30, center.x, center.y, 470);
    chamberGlow.addColorStop(0, `rgba(126, 87, 190, ${awake ? 0.24 + pulse * 0.08 : 0.1})`);
    chamberGlow.addColorStop(0.58, `rgba(72, 81, 137, ${awake ? 0.13 : 0.06})`);
    chamberGlow.addColorStop(1, 'rgba(25, 21, 43, 0)');
    context.fillStyle = chamberGlow;
    context.fillRect(center.x - 480, center.y - 330, 960, 660);

    context.save();
    context.globalAlpha = awake ? 0.7 : 0.3;
    context.strokeStyle = complete ? '#d9ffff' : '#9d89cb';
    context.shadowColor = complete ? '#9aebff' : '#b47de3';
    context.shadowBlur = complete ? 25 : 10;
    context.lineWidth = 2;
    context.setLineDash([12, 9]);
    context.lineDashOffset = -time * 9;
    context.beginPath();
    context.ellipse(center.x, center.y, 414, 263, 0, 0, Math.PI * 2);
    context.stroke();
    context.setLineDash([]);

    context.globalAlpha = awake ? 0.25 + pulse * 0.13 : 0.1;
    context.lineWidth = 1;
    for (let index = 0; index < 12; index += 1) {
      const angle = (index / 12) * Math.PI * 2 - Math.PI / 2;
      context.beginPath();
      context.moveTo(center.x + Math.cos(angle) * 250, center.y + Math.sin(angle) * 160);
      context.lineTo(center.x + Math.cos(angle) * 402, center.y + Math.sin(angle) * 253);
      context.stroke();
    }

    const heartGlow = context.createRadialGradient(center.x, center.y + 24, 4, center.x, center.y + 24, 185);
    heartGlow.addColorStop(0, `rgba(167, 229, 255, ${complete ? 0.62 : awake ? 0.28 + pulse * 0.12 : 0.12})`);
    heartGlow.addColorStop(0.45, `rgba(180, 125, 232, ${complete ? 0.3 : 0.15})`);
    heartGlow.addColorStop(1, 'rgba(118, 102, 210, 0)');
    context.globalAlpha = 1;
    context.fillStyle = heartGlow;
    context.beginPath();
    context.ellipse(center.x, center.y + 24, 190, 108, 0, 0, Math.PI * 2);
    context.fill();
    context.restore();

    context.save();
    context.globalAlpha = awake ? 1 : 0.68;
    drawCrystal(center.x, center.y + 88, complete ? 192 : 166, levelThreePalette.cyan, 0, time, 91);
    drawCrystal(center.x - 91, center.y + 74, 64, levelThreePalette.pink, -0.12, time, 92);
    drawCrystal(center.x + 98, center.y + 78, 70, levelThreePalette.gold, 0.13, time, 93);
    context.restore();

    if (complete) {
      context.save();
      context.globalCompositeOperation = 'lighter';
      for (let index = 0; index < 16; index += 1) {
        const angle = time * 0.42 + (index / 16) * Math.PI * 2;
        const radiusX = 102 + Math.sin(time + index) * 11;
        const radiusY = 76 + Math.cos(time * 1.2 + index) * 9;
        context.globalAlpha = 0.5 + (Math.sin(time * 2 + index) + 1) * 0.22;
        context.fillStyle = index % 2 ? '#f5dcff' : '#baf8ff';
        context.shadowColor = context.fillStyle;
        context.shadowBlur = 14;
        context.beginPath();
        context.arc(
          center.x + Math.cos(angle) * radiusX,
          center.y + Math.sin(angle) * radiusY,
          2 + (index % 3) * 0.5,
          0,
          Math.PI * 2,
        );
        context.fill();
      }
      context.restore();
    }
  }

  function drawLevelThreeCaveWalls() {
    polygon(
      [[0, 0], [1440, 0], [1440, 100], [1375, 135], [1312, 112], [1246, 164],
        [1178, 118], [1117, 172], [1041, 126], [976, 173], [903, 127], [831, 180],
        [757, 130], [685, 177], [611, 123], [542, 176], [466, 126], [392, 171],
        [312, 121], [239, 167], [161, 119], [88, 153], [34, 121], [0, 146]],
      '#191525',
    );
    polygon(
      [[0, 86], [123, 123], [198, 208], [161, 290], [226, 376], [172, 460],
        [239, 548], [184, 636], [240, 727], [171, 826], [130, 900], [0, 900]],
      '#1a1725',
    );
    polygon(
      [[1440, 90], [1320, 131], [1253, 216], [1304, 302], [1238, 385], [1292, 470],
        [1222, 556], [1284, 646], [1218, 736], [1291, 829], [1355, 900], [1440, 900]],
      '#191624',
    );
    polygon(
      [[0, 0], [1440, 0], [1440, 77], [1347, 91], [1266, 62], [1171, 100], [1078, 61],
        [981, 103], [886, 66], [792, 106], [698, 68], [600, 105], [503, 65],
        [412, 102], [317, 61], [222, 98], [131, 57], [56, 90], [0, 67]],
      '#0b0c18',
    );
    polygon(
      [[0, 752], [106, 724], [208, 758], [318, 721], [431, 755], [547, 724],
        [660, 760], [776, 724], [891, 760], [1004, 726], [1115, 758], [1236, 720],
        [1347, 751], [1440, 728], [1440, 900], [0, 900]],
      '#10121e',
    );

    const ridges = [
      [[0, 208], [128, 164], [212, 247], [155, 332], [68, 356], [0, 322]],
      [[0, 477], [164, 403], [231, 478], [166, 566], [67, 603], [0, 562]],
      [[1440, 208], [1310, 163], [1239, 249], [1290, 332], [1378, 362], [1440, 324]],
      [[1440, 484], [1280, 405], [1215, 488], [1272, 572], [1372, 609], [1440, 567]],
      [[389, 100], [450, 122], [480, 211], [451, 283], [421, 216]],
      [[1048, 91], [1113, 119], [1145, 210], [1114, 280], [1080, 210]],
    ];
    ridges.forEach((ridge, index) => {
      polygon(ridge, index % 2 ? '#211e2c' : '#24202f', 'rgba(201, 168, 210, 0.1)', 1);
    });

    levelThreeEnvironment.rocks.forEach((rock) => {
      context.save();
      context.translate(rock.x, rock.y);
      context.rotate(rock.angle);
      const shades = ['#24202f', '#1d202c', '#302634'];
      polygon(
        [[-rock.size, 0], [-rock.size * 0.42, -rock.size * 0.74], [rock.size * 0.68, -rock.size * 0.55], [rock.size, rock.size * 0.14], [0, rock.size * 0.75]],
        shades[rock.shade],
      );
      context.restore();
    });
  }

  function drawLevelThreeTunnelFloors(time) {
    const paths = [
      { start: [720, 900], control1: [720, 790], control2: [720, 746], end: [720, 632] },
      { start: [720, 675], control1: [573, 652], control2: [455, 591], end: [290, 590] },
      { start: [720, 675], control1: [867, 652], control2: [985, 591], end: [1150, 590] },
      { start: [720, 632], control1: [720, 532], control2: [720, 408], end: [720, 292] },
    ];
    paths.forEach((path, index) => {
      context.save();
      context.lineCap = 'round';
      context.beginPath();
      context.moveTo(path.start[0], path.start[1]);
      context.bezierCurveTo(
        path.control1[0], path.control1[1],
        path.control2[0], path.control2[1],
        path.end[0], path.end[1],
      );
      context.strokeStyle = '#090c17';
      context.lineWidth = index === 0 ? 116 : 98;
      context.stroke();
      context.strokeStyle = index % 2 ? 'rgba(39, 31, 51, 0.96)' : 'rgba(29, 34, 49, 0.96)';
      context.lineWidth = index === 0 ? 78 : 66;
      context.stroke();
      context.shadowColor = '#9876b2';
      context.shadowBlur = 12;
      context.strokeStyle = 'rgba(177, 139, 204, 0.24)';
      context.lineWidth = 2;
      context.setLineDash([6, 18]);
      context.lineDashOffset = -time * 9;
      context.stroke();
      context.restore();
    });

    levelThreeSecretEntrances.forEach((entrance) => {
      if (!discoveredLevelThreeSecrets.has(entrance.id)) return;
      context.save();
      context.beginPath();
      context.moveTo(entrance.x, entrance.y);
      if (entrance.id === 'rose-hollow') {
        context.bezierCurveTo(entrance.x - 30, entrance.y - 42, entrance.chamberX + 80, entrance.chamberY + 45, entrance.chamberX, entrance.chamberY);
      } else if (entrance.id === 'echo-vault') {
        context.bezierCurveTo(entrance.x + 30, entrance.y - 42, entrance.chamberX - 80, entrance.chamberY + 45, entrance.chamberX, entrance.chamberY);
      } else {
        context.bezierCurveTo(entrance.x + 54, entrance.y - 40, entrance.chamberX + 56, entrance.chamberY + 58, entrance.chamberX, entrance.chamberY);
      }
      context.lineCap = 'round';
      context.shadowColor = entrance.colors.shadow;
      context.shadowBlur = 22;
      context.strokeStyle = 'rgba(170, 127, 207, 0.28)';
      context.lineWidth = 18;
      context.stroke();
      context.shadowBlur = 12;
      context.strokeStyle = entrance.colors.main;
      context.globalAlpha = 0.62;
      context.lineWidth = 2;
      context.setLineDash([8, 14]);
      context.lineDashOffset = -time * 32;
      context.stroke();
      context.restore();
    });
  }

  function drawLevelThreeSecretEntrances(time) {
    levelThreeSecretEntrances.forEach((entrance) => {
      const found = discoveredLevelThreeSecrets.has(entrance.id);
      const nearby = nearbySecretEntrance && nearbySecretEntrance.id === entrance.id;
      const alpha = found || nearby ? 0.92 : 0.34;
      const pulse = 0.75 + (Math.sin(time * 2.2 + entrance.x) + 1) * 0.12;
      context.save();
      context.translate(entrance.x, entrance.y);
      context.globalAlpha = alpha;
      context.shadowColor = entrance.colors.shadow;
      context.shadowBlur = found || nearby ? 23 : 8;
      context.strokeStyle = entrance.colors.main;
      context.lineWidth = found ? 5 : 3;
      context.beginPath();
      context.moveTo(-44, 26);
      context.lineTo(-44, -7);
      context.bezierCurveTo(-44, -49, 44, -49, 44, -7);
      context.lineTo(44, 26);
      context.stroke();
      context.globalAlpha = alpha * 0.55;
      context.fillStyle = entrance.colors.shadow;
      context.beginPath();
      context.ellipse(0, 20, 42 * pulse, 8 * pulse, 0, 0, Math.PI * 2);
      context.fill();
      context.restore();
    });
  }

  function drawLevelThreeGeodes(time) {
    levelThreeGeodeFormations.forEach((formation, index) => {
      const pulse = 1 + Math.sin(time * 1.15 + index) * 0.025;
      const size = formation.size * pulse;
      const shards = [
        [-0.31, 0.24, 0.64, -0.15],
        [0, 0, 1, -0.02],
        [0.29, 0.19, 0.78, 0.13],
        [-0.58, 0.38, 0.45, -0.24],
        [0.55, 0.42, 0.5, 0.22],
      ];
      shards.forEach(([x, y, height, tilt], shardIndex) => {
        drawCrystal(
          formation.x + x * size,
          formation.y + y * size,
          size * height,
          formation.colors,
          tilt,
          time,
          formation.seed + shardIndex,
        );
      });
    });
  }

  function drawLevelThreeCollectibleMarkers(time, clusters) {
    clusters.forEach((cluster) => {
      const markerX = cluster.x + 68 * cluster.scale;
      const markerY = cluster.y < 240
        ? cluster.y + 32
        : cluster.y - Math.max(38, 128 * cluster.scale);
      const pulse = (Math.sin(time * 2.4 + cluster.seed) + 1) * 0.5;
      const sides = cluster.type === 'blue' ? 4
        : cluster.type === 'purple' ? 6
          : cluster.type === 'gold' ? 8
            : cluster.type === 'green' ? 3
              : 5;
      context.save();
      context.globalCompositeOperation = 'lighter';
      context.globalAlpha = 0.72 + pulse * 0.2;
      context.shadowColor = cluster.colors.shadow;
      context.shadowBlur = cluster.rare ? 19 : 12;
      context.strokeStyle = cluster.colors.main;
      context.lineWidth = 1.2;
      context.beginPath();
      context.arc(markerX, markerY, 12 + pulse * 2, 0, Math.PI * 2);
      context.stroke();

      context.translate(markerX, markerY);
      context.rotate(time * (cluster.rare ? 0.42 : 0.28) + cluster.seed);
      const points = [];
      for (let index = 0; index < sides; index += 1) {
        const angle = (index / sides) * Math.PI * 2 - Math.PI / 2;
        const outerRadius = cluster.type === 'gold' && index % 2 ? 5 : 8;
        points.push([
          Math.cos(angle) * outerRadius,
          Math.sin(angle) * outerRadius,
        ]);
      }
      polygon(points, cluster.colors.dark, cluster.colors.light, 1);
      context.restore();

      context.save();
      context.fillStyle = cluster.rare ? cluster.colors.light : 'rgba(230, 238, 255, 0.82)';
      context.shadowColor = cluster.colors.shadow;
      context.shadowBlur = 7;
      context.font = '7px Consolas, monospace';
      context.textAlign = 'center';
      context.fillText(cluster.rare ? 'RARE' : 'E', markerX, markerY + 22);
      context.restore();
    });
  }

  function drawLevelThreeSymbols(time) {
    levelThreeSecretEntrances.forEach((entrance, index) => {
      const active = discoveredLevelThreeSecrets.has(entrance.id)
        || (nearbySecretEntrance && nearbySecretEntrance.id === entrance.id);
      const pulse = 0.68 + (Math.sin(time * 2.6 + index * 1.7) + 1) * 0.13;
      context.save();
      context.translate(entrance.x, entrance.y - 62);
      context.globalAlpha = active ? pulse : pulse * 0.42;
      context.strokeStyle = entrance.colors.light;
      context.shadowColor = entrance.colors.shadow;
      context.shadowBlur = active ? 16 : 6;
      context.lineWidth = 1.6;
      context.beginPath();
      context.moveTo(0, -13);
      context.lineTo(11, 0);
      context.lineTo(0, 13);
      context.lineTo(-11, 0);
      context.closePath();
      context.moveTo(0, -25);
      context.lineTo(0, 25);
      context.moveTo(-19, 0);
      context.lineTo(19, 0);
      context.moveTo(-8, -8);
      context.lineTo(8, 8);
      context.moveTo(8, -8);
      context.lineTo(-8, 8);
      context.stroke();
      context.beginPath();
      context.arc(0, 0, 30 + Math.sin(time * 1.9 + index) * 2, 0, Math.PI * 2);
      context.strokeStyle = entrance.colors.main;
      context.globalAlpha *= 0.42;
      context.stroke();
      context.restore();
    });
  }

  function drawWallDetails() {
    const leftFacets = [
      [[0, 161], [150, 217], [201, 286], [115, 264], [0, 310]],
      [[17, 352], [221, 404], [264, 483], [164, 461], [0, 516]],
      [[0, 606], [235, 570], [265, 654], [183, 703], [0, 748]],
      [[1440, 177], [1320, 218], [1273, 289], [1360, 270], [1440, 325]],
      [[1440, 394], [1274, 429], [1237, 505], [1347, 482], [1440, 541]],
      [[1440, 635], [1261, 596], [1230, 679], [1345, 727], [1440, 765]],
    ];
    leftFacets.forEach((facet, index) => {
      polygon(facet, index % 2 ? 'rgba(53, 58, 77, 0.24)' : 'rgba(76, 70, 91, 0.16)');
      context.beginPath();
      context.moveTo(facet[0][0], facet[0][1]);
      context.lineTo(facet[2][0], facet[2][1]);
      context.strokeStyle = 'rgba(170, 175, 197, 0.09)';
      context.lineWidth = 1;
      context.stroke();
    });

    levelOneEnvironment.rocks.forEach((rock) => {
      context.save();
      context.translate(rock.x, rock.y);
      context.rotate(rock.angle);
      const shades = ['#252a35', '#1b222c', '#30313d'];
      polygon(
        [[-rock.size, 0], [-rock.size * 0.42, -rock.size * 0.74], [rock.size * 0.68, -rock.size * 0.55], [rock.size, rock.size * 0.14], [0, rock.size * 0.75]],
        shades[rock.shade],
      );
      context.restore();
    });
  }

  function drawStalactites() {
    const formations = [
      { x: 265, y: 112, width: 75, height: 116 },
      { x: 461, y: 137, width: 49, height: 84 },
      { x: 1008, y: 124, width: 55, height: 94 },
      { x: 1193, y: 125, width: 87, height: 139 },
    ];
    formations.forEach((form, index) => {
      const points = [
        [form.x - form.width * 0.5, form.y],
        [form.x - form.width * 0.3, form.y + form.height * 0.48],
        [form.x - form.width * 0.06, form.y + form.height * 0.76],
        [form.x + form.width * 0.07, form.y + form.height],
        [form.x + form.width * 0.22, form.y + form.height * 0.56],
        [form.x + form.width * 0.5, form.y],
      ];
      polygon(points, index % 2 ? '#252532' : '#222431', 'rgba(164, 169, 191, 0.12)');
      context.beginPath();
      context.moveTo(form.x - form.width * 0.3, form.y + 5);
      context.lineTo(form.x - form.width * 0.06, form.y + form.height * 0.76);
      context.strokeStyle = 'rgba(198, 197, 214, 0.11)';
      context.lineWidth = 1.2;
      context.stroke();
    });
  }

  function drawCrystal(x, base, size, colors, tilt, time, phase) {
    const tipX = x + tilt * size;
    const tipY = base - size;
    const shoulderY = base - size * 0.62;
    const lowerY = base - size * 0.24;
    const left = x - size * 0.32;
    const right = x + size * 0.34;
    const glow = 0.18 + (Math.sin(time * 1.4 + phase) + 1) * 0.08;

    context.save();
    context.globalAlpha = 0.78 + glow * 0.65;
    context.shadowColor = colors.shadow;
    context.shadowBlur = size * 0.42;
    context.beginPath();
    context.ellipse(x, base - size * 0.13, size * 0.7, size * 0.23, 0, 0, Math.PI * 2);
    context.fillStyle = colors.shadow;
    context.fill();
    context.restore();

    polygon(
      [[x, tipY], [right, shoulderY], [x + size * 0.3, base], [x - size * 0.26, base], [left, shoulderY]],
      colors.dark,
      'rgba(228, 247, 255, 0.44)',
      1.1,
    );
    polygon(
      [[x, tipY], [x + size * 0.04, shoulderY], [x - size * 0.02, base - size * 0.05], [left, shoulderY]],
      colors.main,
    );
    polygon(
      [[x, tipY], [right, shoulderY], [x + size * 0.04, shoulderY]],
      colors.light,
    );
    polygon(
      [[x + size * 0.04, shoulderY], [right, shoulderY], [x + size * 0.3, base], [x + size * 0.04, base - size * 0.05]],
      colors.dark,
    );

    context.beginPath();
    context.moveTo(tipX + size * 0.035, tipY + size * 0.16);
    context.lineTo(x + size * 0.18, shoulderY - size * 0.02);
    context.strokeStyle = `rgba(255, 255, 255, ${0.2 + glow * 0.5})`;
    context.lineWidth = Math.max(0.8, size * 0.012);
    context.stroke();
  }

  function drawCrystalClusters(time, clusters) {
    clusters.forEach((cluster) => {
      const s = cluster.scale;
      const positions = [
        [-34, 46, 74, -0.14],
        [0, 0, 128, -0.02],
        [37, 38, 91, 0.15],
        [-68, 61, 43, -0.28],
        [72, 64, 51, 0.21],
      ];
      positions.forEach(([offset, depth, height, tilt], index) => {
        drawCrystal(
          cluster.x + offset * s,
          cluster.y + depth * s,
          height * s,
          cluster.colors,
          tilt,
          time,
          cluster.seed + index,
        );
      });
    });
  }

  function drawFloor(time) {
    const floorGlow = context.createLinearGradient(0, 740, 0, 890);
    floorGlow.addColorStop(0, 'rgba(72, 86, 114, 0)');
    floorGlow.addColorStop(0.58, 'rgba(28, 37, 48, 0.56)');
    floorGlow.addColorStop(1, 'rgba(7, 11, 15, 0.94)');
    context.fillStyle = floorGlow;
    context.fillRect(0, 730, scene.width, 170);

    context.beginPath();
    context.moveTo(0, 779);
    context.bezierCurveTo(270, 730, 390, 824, 630, 783);
    context.bezierCurveTo(906, 742, 1085, 825, 1440, 767);
    context.strokeStyle = 'rgba(147, 155, 176, 0.2)';
    context.lineWidth = 2;
    context.stroke();

    context.beginPath();
    context.moveTo(0, 809);
    context.bezierCurveTo(350, 765, 470, 859, 764, 816);
    context.bezierCurveTo(1070, 779, 1190, 846, 1440, 804);
    context.strokeStyle = 'rgba(137, 147, 164, 0.1)';
    context.lineWidth = 1;
    context.stroke();

    context.globalAlpha = 0.42;
    levelOneEnvironment.rocks.slice(0, 22).forEach((rock) => {
      const y = Math.max(760, rock.y);
      context.beginPath();
      context.ellipse(rock.x, y, rock.size * 1.5, rock.size * 0.55, 0, 0, Math.PI * 2);
      context.fillStyle = rock.shade ? '#333744' : '#252c36';
      context.fill();
    });
    context.globalAlpha = 1;

    const centerGlow = context.createRadialGradient(1010, 742, 6, 1010, 742, 190);
    centerGlow.addColorStop(0, `rgba(131, 175, 208, ${0.1 + (Math.sin(time) + 1) * 0.025})`);
    centerGlow.addColorStop(1, 'rgba(131, 175, 208, 0)');
    context.fillStyle = centerGlow;
    context.fillRect(790, 600, 440, 290);
  }

  function drawAtmosphere(time, particles) {
    particles.forEach((particle) => {
      const driftX = Math.sin(time * 0.45 + particle.phase) * particle.drift;
      const rise = (time * particle.speed + particle.phase * 21) % (scene.height + 80);
      const y = scene.height + 30 - rise;
      const x = (particle.x + driftX + scene.width) % scene.width;
      const opacity = 0.25 + (Math.sin(time * 1.25 + particle.phase) + 1) * 0.24;
      context.beginPath();
      context.arc(x, y, particle.radius, 0, Math.PI * 2);
      context.fillStyle = particle.color;
      context.globalAlpha = opacity;
      context.shadowColor = particle.color;
      context.shadowBlur = particle.radius * 5;
      context.fill();
      context.shadowBlur = 0;
    });
    context.globalAlpha = 1;
  }

  function drawEnergyLink(start, end, time, offset, connectionColors) {
    const energy = context.createLinearGradient(start.x, start.y, end.x, end.y);
    energy.addColorStop(0, connectionColors ? connectionColors.shadow : '#58ddff');
    energy.addColorStop(0.52, connectionColors ? connectionColors.light : '#a9a7ff');
    energy.addColorStop(1, connectionColors ? connectionColors.main : '#c58aff');
    context.save();
    context.globalCompositeOperation = 'lighter';
    context.lineCap = 'round';
    context.globalAlpha = 0.38;
    context.strokeStyle = energy;
    context.shadowColor = connectionColors ? connectionColors.shadow : '#91baff';
    context.shadowBlur = 19;
    context.lineWidth = 9;
    context.beginPath();
    context.moveTo(start.x, start.y);
    context.lineTo(end.x, end.y);
    context.stroke();

    context.globalAlpha = 0.95;
    context.shadowBlur = 8;
    context.lineWidth = 2;
    context.setLineDash([10, 14]);
    context.lineDashOffset = -time * 48;
    context.beginPath();
    context.moveTo(start.x, start.y);
    context.lineTo(end.x, end.y);
    context.stroke();

    const flow = (time * 0.32 + offset * 0.27) % 1;
    context.globalAlpha = 1;
    context.fillStyle = connectionColors
      ? flow < 0.5 ? connectionColors.light : '#ffffff'
      : flow < 0.5 ? '#d9fbff' : '#f0d8ff';
    context.shadowBlur = 16;
    context.beginPath();
    context.arc(
      start.x + (end.x - start.x) * flow,
      start.y + (end.y - start.y) * flow,
      3.2,
      0,
      Math.PI * 2,
    );
    context.fill();
    context.restore();
  }

  function drawLevelThreePantographConnections(time) {
    const center = levelThreeFinalGeode;
    levelThreePantographNodes.forEach((node, index) => {
      const start = index === 0 ? center : levelThreePantographNodes[index - 1];
      context.save();
      context.globalAlpha = discoveredLevelThreeSecrets.size === levelThreeSecretEntrances.length ? 0.26 : 0.12;
      context.strokeStyle = node.colors.main;
      context.lineWidth = 1;
      context.setLineDash([4, 12]);
      context.beginPath();
      context.moveTo(start.x, start.y);
      context.lineTo(node.x, node.y);
      context.stroke();
      context.restore();
      if (activatedLevelThreeNodes.has(node.id)) {
        drawEnergyLink(start, node, time, index, node.colors);
      }
    });

    if (levelThreePuzzleComplete) {
      const lastNode = levelThreePantographNodes[levelThreePantographNodes.length - 1];
      drawEnergyLink(lastNode, center, time, levelThreePantographNodes.length, levelThreePalette.cyan);
    }
  }

  function drawLevelFourPantographConnections(time) {
    const nodes = levelFourPantographNodes;
    nodes.forEach((node, index) => {
      const next = nodes[(index + 1) % nodes.length];
      context.save();
      context.globalAlpha = 0.09;
      context.strokeStyle = node.colors.main;
      context.lineWidth = 1;
      context.setLineDash([4, 12]);
      context.beginPath();
      context.moveTo(node.x, node.y);
      context.lineTo(next.x, next.y);
      context.stroke();
      context.restore();
    });

    for (let index = 0; index < activatedLevelFourNodes.size; index += 1) {
      const start = index === 0 ? levelFourMasterCrystal : nodes[index - 1];
      drawEnergyLink(start, nodes[index], time, index, nodes[index].colors);
    }

    if (activatedLevelFourNodes.size >= 4) {
      drawEnergyLink(nodes[0], nodes[2], time, 8, levelFourPalette.cyan);
      drawEnergyLink(nodes[1], nodes[3], time, 9, levelFourPalette.gold);
    }

    if (levelFourPuzzleComplete) {
      nodes.forEach((node, index) => {
        drawEnergyLink(node, nodes[(index + 1) % nodes.length], time, index + 10, node.colors);
      });
      for (let index = 0; index < nodes.length / 2; index += 1) {
        drawEnergyLink(nodes[index], nodes[index + nodes.length / 2], time, index + 20, levelFourPalette.white);
      }
    }
  }

  function drawLevelFivePantographConnections(time) {
    const center = { x: 720, y: 470 };
    levelFivePantographNodes.forEach((node, index) => {
      const start = index === 0 ? center : levelFivePantographNodes[index - 1];
      context.save();
      context.globalAlpha = activatedLevelFiveNodes.has(node.id) ? 0.18 : 0.08;
      context.strokeStyle = node.colors.main;
      context.lineWidth = 1;
      context.setLineDash([4, 12]);
      context.beginPath();
      context.moveTo(start.x, start.y);
      context.lineTo(node.x, node.y);
      context.stroke();
      context.restore();
      if (activatedLevelFiveNodes.has(node.id)) {
        drawEnergyLink(start, node, time, index, node.colors);
      }
    });

    if (levelFivePuzzleComplete) {
      const lastNode = levelFivePantographNodes[levelFivePantographNodes.length - 1];
      drawEnergyLink(lastNode, center, time, levelFivePantographNodes.length, levelFivePalette.gold);
    }
  }

  function drawLevelFourMasterCrystal(time) {
    const center = levelFourMasterCrystal;
    const pulse = (Math.sin(time * 2.2) + 1) * 0.5;
    const awakened = levelFourPuzzleComplete;
    const colors = awakened ? levelFourPalette.white : levelFourPalette.violet;
    const glow = context.createRadialGradient(center.x, center.y, 4, center.x, center.y, awakened ? 184 : 142);
    glow.addColorStop(0, awakened
      ? `rgba(218, 247, 255, ${0.38 + pulse * 0.18})`
      : `rgba(179, 132, 255, ${0.19 + pulse * 0.08})`);
    glow.addColorStop(1, 'rgba(9, 14, 25, 0)');
    context.save();
    context.globalCompositeOperation = 'lighter';
    context.fillStyle = glow;
    context.fillRect(center.x - 190, center.y - 190, 380, 380);
    context.strokeStyle = awakened ? levelFourPalette.white.light : levelFourPalette.violet.main;
    context.globalAlpha = awakened ? 0.72 : 0.36 + pulse * 0.14;
    context.shadowColor = colors.shadow;
    context.shadowBlur = awakened ? 28 : 15;
    context.lineWidth = 1.5;
    context.beginPath();
    context.arc(center.x, center.y, 74 + pulse * (awakened ? 9 : 4), 0, Math.PI * 2);
    context.stroke();
    context.setLineDash([5, 11]);
    context.beginPath();
    context.arc(center.x, center.y, 91, time * 0.18, time * 0.18 + Math.PI * 1.7);
    context.stroke();
    context.setLineDash([]);
    context.restore();

    drawCrystal(center.x, center.y + 69, 108 + (awakened ? pulse * 8 : 0), colors, 0, time, 94);
    drawCrystal(center.x - 33, center.y + 72, 59, levelFourPalette.cyan, -0.16, time, 95);
    drawCrystal(center.x + 34, center.y + 72, 62, levelFourPalette.gold, 0.14, time, 96);
    context.save();
    context.globalAlpha = 0.9;
    context.fillStyle = awakened ? '#effcff' : '#eadfff';
    context.shadowColor = colors.shadow;
    context.shadowBlur = awakened ? 18 : 8;
    context.font = '9px Consolas, monospace';
    context.textAlign = 'center';
    context.fillText(awakened ? 'MASTER CRYSTAL · AWAKENED' : 'MASTER CRYSTAL · DORMANT', center.x, center.y + 113);
    context.restore();
  }

  function drawLevelFourExitGate(time) {
    const open = isLevelFourFinalGateOpen();
    const pulse = (Math.sin(time * 2.4) + 1) * 0.5;
    const portalX = levelFourExitGate.x;
    const portalY = levelFourExitGate.y - 98;
    const glow = context.createRadialGradient(portalX, portalY, 8, portalX, portalY, open ? 118 : 76);
    glow.addColorStop(0, open
      ? `rgba(218, 249, 255, ${0.42 + pulse * 0.2})`
      : `rgba(183, 142, 255, ${0.12 + pulse * 0.06})`);
    glow.addColorStop(1, 'rgba(9, 14, 25, 0)');
    context.save();
    context.globalCompositeOperation = 'lighter';
    context.fillStyle = glow;
    context.fillRect(portalX - 124, portalY - 112, 248, 224);
    context.globalAlpha = open ? 0.7 + pulse * 0.2 : 0.3 + pulse * 0.1;
    context.strokeStyle = open ? levelFourPalette.white.light : levelFourPalette.violet.main;
    context.shadowColor = open ? levelFourPalette.cyan.shadow : levelFourPalette.violet.shadow;
    context.shadowBlur = open ? 28 : 12;
    context.lineWidth = open ? 3 : 1.5;
    context.beginPath();
    context.ellipse(portalX, portalY, 42 + pulse * (open ? 5 : 2), 66 + pulse * (open ? 7 : 3), 0, 0, Math.PI * 2);
    context.stroke();
    if (open) {
      context.globalAlpha = 0.32 + pulse * 0.2;
      context.fillStyle = '#b8f2ff';
      context.beginPath();
      context.ellipse(portalX, portalY, 35, 57, 0, 0, Math.PI * 2);
      context.fill();
      drawEnergyLink(levelFourMasterCrystal, { x: portalX, y: portalY + 68 }, time, 30, levelFourPalette.white);
    }
    context.globalAlpha = 0.92;
    context.fillStyle = open ? '#effcff' : '#cbb8f2';
    context.font = '9px Consolas, monospace';
    context.textAlign = 'center';
    context.fillText(
      open ? 'FINAL CRYSTAL GATE · OPEN · E TO ENTER' : 'FINAL CRYSTAL GATE · SEALED',
      portalX,
      levelFourExitGate.y + 10,
    );
    context.restore();
  }

  function drawLevelThreeExitGate(time) {
    const gate = levelThreeExitGate;
    const open = levelThreePuzzleComplete;
    const pulse = (Math.sin(time * 2.2) + 1) * 0.5;
    const frameColor = open ? '#aef7ff' : '#9d84be';
    const portal = context.createRadialGradient(gate.x, gate.y, 3, gate.x, gate.y, 76);
    portal.addColorStop(0, open ? `rgba(144, 236, 255, ${0.62 + pulse * 0.2})` : 'rgba(95, 69, 132, 0.55)');
    portal.addColorStop(0.6, open ? 'rgba(107, 124, 225, 0.46)' : 'rgba(25, 21, 41, 0.88)');
    portal.addColorStop(1, 'rgba(10, 12, 24, 0.96)');

    context.save();
    context.globalCompositeOperation = 'lighter';
    context.globalAlpha = open ? 0.8 : 0.48;
    context.shadowColor = open ? '#87e7ff' : '#ae70db';
    context.shadowBlur = open ? 25 : 11;
    context.lineWidth = 2;
    context.beginPath();
    context.ellipse(gate.x, gate.y + 35, 54, 17 + pulse * 3, 0, 0, Math.PI * 2);
    context.strokeStyle = frameColor;
    context.stroke();
    polygon(
      [[gate.x - 38, gate.y + 42], [gate.x - 38, gate.y - 16], [gate.x - 25, gate.y - 48],
        [gate.x, gate.y - 65], [gate.x + 25, gate.y - 48], [gate.x + 38, gate.y - 16], [gate.x + 38, gate.y + 42]],
      portal,
      frameColor,
      1.8,
    );
    context.strokeStyle = frameColor;
    context.lineWidth = 1.2;
    context.beginPath();
    context.moveTo(gate.x, gate.y - 48);
    context.lineTo(gate.x, gate.y + 34);
    if (!open) {
      context.moveTo(gate.x - 28, gate.y - 6);
      context.lineTo(gate.x + 28, gate.y - 6);
      context.moveTo(gate.x - 28, gate.y + 17);
      context.lineTo(gate.x + 28, gate.y + 17);
    }
    context.stroke();
    context.restore();

    context.fillStyle = open ? '#d9fbff' : 'rgba(230, 225, 250, 0.8)';
    context.font = '9px Consolas, monospace';
    context.textAlign = 'center';
    context.fillText(levelThreeComplete ? 'LEVEL 4 · UNLOCKED' : open ? 'EXIT · OPEN' : 'EXIT · SEALED', gate.x, gate.y - 79);
    context.textAlign = 'start';
  }

  function drawPantographConnections(time) {
    const links = [[0, 1], [1, 2], [2, 0]];
    context.save();
    context.lineCap = 'round';
    context.lineJoin = 'round';

    links.forEach(([startIndex, endIndex]) => {
      const start = pantographNodes[startIndex];
      const end = pantographNodes[endIndex];
      context.globalAlpha = 0.2;
      context.strokeStyle = '#9b91d8';
      context.lineWidth = 1;
      context.setLineDash([4, 10]);
      context.beginPath();
      context.moveTo(start.x, start.y);
      context.lineTo(end.x, end.y);
      context.stroke();
      context.setLineDash([]);
    });

    context.restore();

    links.forEach(([startIndex, endIndex], index) => {
      const start = pantographNodes[startIndex];
      const end = pantographNodes[endIndex];
      if (activatedNodes.has(start.id) && activatedNodes.has(end.id)) {
        drawEnergyLink(start, end, time, index);
      }
    });
    pantographNodes.forEach((node, index) => {
      if (activatedNodes.has(node.id)) drawEnergyLink(node, energySource, time, index + links.length);
    });
  }

  function drawEnergySource(time) {
    const charge = activatedNodes.size / pantographNodes.length;
    const pulse = (Math.sin(time * 2.2) + 1) * 0.5;
    const glow = context.createRadialGradient(energySource.x, energySource.y, 3, energySource.x, energySource.y, 104);
    glow.addColorStop(0, `rgba(154, 223, 255, ${0.24 + charge * 0.32 + pulse * 0.08})`);
    glow.addColorStop(0.35, `rgba(155, 129, 255, ${0.12 + charge * 0.2})`);
    glow.addColorStop(1, 'rgba(95, 119, 255, 0)');
    context.fillStyle = glow;
    context.fillRect(energySource.x - 110, energySource.y - 110, 220, 220);

    context.save();
    context.globalCompositeOperation = 'lighter';
    context.strokeStyle = puzzleComplete ? '#d6faff' : '#8dbdff';
    context.shadowColor = '#9b8cff';
    context.shadowBlur = 12 + charge * 15;
    context.lineWidth = 1.5 + charge;
    context.beginPath();
    context.ellipse(energySource.x, energySource.y, 27 + pulse * 3, 10 + pulse, 0, 0, Math.PI * 2);
    context.stroke();
    context.beginPath();
    context.ellipse(energySource.x, energySource.y, 19, 7, time * 0.35, 0, Math.PI * 2);
    context.stroke();

    const core = context.createLinearGradient(
      energySource.x - 13,
      energySource.y - 20,
      energySource.x + 13,
      energySource.y + 20,
    );
    core.addColorStop(0, '#e5ffff');
    core.addColorStop(0.48, '#79dfff');
    core.addColorStop(1, '#b590ff');
    polygon(
      [
        [energySource.x, energySource.y - 22 - charge * 4],
        [energySource.x + 14, energySource.y],
        [energySource.x, energySource.y + 22 + charge * 4],
        [energySource.x - 14, energySource.y],
      ],
      core,
      '#e2faff',
      1.2,
    );
    context.restore();

    context.fillStyle = 'rgba(230, 239, 255, 0.7)';
    context.font = '9px Consolas, monospace';
    context.textAlign = 'center';
    context.fillText('PANTOGRAPH CORE', energySource.x, energySource.y + 42);
    context.textAlign = 'start';
  }

  function drawLevelTwoPantographConnections(time) {
    levelTwoPantographNodes.forEach((node, index) => {
      if (activatedLevelTwoNodes.has(node.id)) {
        drawEnergyLink(levelTwoEnergyCore, node, time, index + 6, node.colors);
      } else {
        context.save();
        context.globalAlpha = 0.18;
        context.strokeStyle = node.colors.main;
        context.lineWidth = 1;
        context.setLineDash([3, 10]);
        context.beginPath();
        context.moveTo(levelTwoEnergyCore.x, levelTwoEnergyCore.y);
        context.lineTo(node.x, node.y);
        context.stroke();
        context.restore();
      }
    });
  }

  function drawLevelTwoBarrierLinks(time) {
    levelTwoBarriers.forEach((barrier, index) => {
      if (isLevelTwoBarrierPowered(barrier)) {
        drawEnergyLink(
          levelTwoEnergyCore,
          { x: barrier.switchX, y: barrier.switchY },
          time,
          index + 14,
          barrier.colors,
        );
      }
    });
  }

  function drawLevelTwoBarriers(time) {
    levelTwoBarriers.forEach((barrier, index) => {
      const powered = isLevelTwoBarrierPowered(barrier);
      const opened = openedLevelTwoBarriers.has(barrier.id);
      const active = powered && !opened;
      const pulse = (Math.sin(time * 3 + index * 1.4) + 1) * 0.5;

      context.save();
      if (active) {
        context.globalCompositeOperation = 'lighter';
        const glow = context.createLinearGradient(
          barrier.x - 26,
          0,
          barrier.x + barrier.width + 26,
          0,
        );
        glow.addColorStop(0, 'rgba(0, 0, 0, 0)');
        glow.addColorStop(0.35, barrier.colors.shadow);
        glow.addColorStop(0.5, barrier.colors.main);
        glow.addColorStop(0.65, barrier.colors.shadow);
        glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
        context.globalAlpha = 0.18 + pulse * 0.12;
        context.fillStyle = glow;
        context.fillRect(barrier.x - 26, barrier.y, barrier.width + 52, barrier.height);
        context.globalAlpha = 0.68 + pulse * 0.2;
        context.fillStyle = barrier.colors.main;
        context.shadowColor = barrier.colors.shadow;
        context.shadowBlur = 18;
        context.fillRect(barrier.x + 7, barrier.y, 4, barrier.height);
        context.globalAlpha = 0.82;
        context.shadowBlur = 10;
        context.fillStyle = barrier.colors.light;
        context.fillRect(barrier.x + 8, barrier.y, 2, barrier.height);
        context.globalAlpha = 0.62;
        context.strokeStyle = barrier.colors.light;
        context.lineWidth = 1;
        for (let stripeY = barrier.y + ((time * 38 + index * 23) % 46); stripeY < barrier.y + barrier.height; stripeY += 46) {
          context.beginPath();
          context.moveTo(barrier.x - 8, stripeY);
          context.lineTo(barrier.x + barrier.width + 8, stripeY - 13);
          context.stroke();
        }
      } else if (!opened) {
        context.globalAlpha = 0.19;
        context.strokeStyle = barrier.colors.main;
        context.lineWidth = 1;
        context.setLineDash([6, 12]);
        context.beginPath();
        context.moveTo(barrier.x + barrier.width / 2, barrier.y);
        context.lineTo(barrier.x + barrier.width / 2, barrier.y + barrier.height);
        context.stroke();
        context.setLineDash([]);
      }

      const switchX = barrier.switchX;
      const switchY = barrier.switchY;
      const nearby = nearbyBarrierSwitch && nearbyBarrierSwitch.id === barrier.id;
      const switchGlow = context.createRadialGradient(switchX, switchY, 2, switchX, switchY, nearby ? 64 : 48);
      switchGlow.addColorStop(0, barrier.colors.main);
      switchGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      context.globalAlpha = opened ? 0.16 : powered ? 0.26 + pulse * 0.12 : 0.1;
      context.fillStyle = switchGlow;
      context.fillRect(switchX - 68, switchY - 68, 136, 136);

      context.globalCompositeOperation = 'lighter';
      context.globalAlpha = opened ? 0.38 : nearby ? 0.9 : powered ? 0.72 : 0.46;
      context.strokeStyle = opened ? '#b7f5d5' : barrier.colors.main;
      context.shadowColor = opened ? '#91e7b6' : barrier.colors.shadow;
      context.shadowBlur = nearby ? 18 : 10;
      context.lineWidth = nearby ? 2 : 1.2;
      context.beginPath();
      context.ellipse(switchX, switchY + 8, 28 + pulse * 3, 8 + pulse, 0, 0, Math.PI * 2);
      context.stroke();
      context.beginPath();
      context.ellipse(switchX, switchY + 8, 19, 5, time * 0.3, 0, Math.PI * 2);
      context.stroke();
      polygon(
        [
          [switchX, switchY - 17],
          [switchX + 12, switchY],
          [switchX, switchY + 17],
          [switchX - 12, switchY],
        ],
        opened ? '#a9eec7' : powered ? barrier.colors.light : barrier.colors.dark,
        barrier.colors.light,
        1,
      );
      context.fillStyle = '#f6ffff';
      context.font = '8px Consolas, monospace';
      context.textAlign = 'center';
      context.fillText(`${barrier.name.toUpperCase()} SWITCH`, switchX, switchY - 31);
      context.globalAlpha = opened ? 0.85 : powered ? 0.72 : 0.46;
      context.fillStyle = opened ? '#b7f5d5' : barrier.colors.light;
      context.font = '7px Consolas, monospace';
      context.fillText(opened ? 'PATH OPEN' : powered ? 'POWERED' : 'DORMANT', switchX, switchY + 37);
      if (powered && !opened) {
        context.globalAlpha = 0.82;
        context.fillStyle = barrier.colors.light;
        context.shadowBlur = 8;
        for (let particle = 0; particle < 3; particle += 1) {
          const angle = time * 1.2 + particle * (Math.PI * 2 / 3) + index;
          const radius = 23 + Math.sin(time * 2 + particle) * 3;
          context.beginPath();
          context.arc(
            switchX + Math.cos(angle) * radius,
            switchY + Math.sin(angle) * radius,
            1.5,
            0,
            Math.PI * 2,
          );
          context.fill();
        }
      }
      context.textAlign = 'start';
      context.restore();
    });
  }

  function drawLevelTwoObstacles(time) {
    const movingX = movingLevelTwoObstacle.x
      + Math.sin(time * movingLevelTwoObstacle.speed + movingLevelTwoObstacle.phase) * movingLevelTwoObstacle.amplitude;
    const obstacles = [
      ...levelTwoObstacles,
      { ...movingLevelTwoObstacle, x: movingX },
    ];

    obstacles.forEach((obstacle) => {
      const base = obstacle.y + obstacle.radius * 0.62;
      const pulse = (Math.sin(time * 2.2 + obstacle.seed) + 1) * 0.5;
      const isMoving = obstacle.type === 'moving';
      context.save();
      context.globalCompositeOperation = 'lighter';
      context.globalAlpha = 0.14 + pulse * 0.08;
      context.fillStyle = obstacle.colors.shadow;
      context.shadowColor = obstacle.colors.shadow;
      context.shadowBlur = obstacle.radius * 1.8;
      context.beginPath();
      context.ellipse(obstacle.x, base - 4, obstacle.radius * 1.45, obstacle.radius * 0.4, 0, 0, Math.PI * 2);
      context.fill();
      if (isMoving) {
        context.globalAlpha = 0.45 + pulse * 0.24;
        context.strokeStyle = obstacle.colors.light;
        context.lineWidth = 1.2;
        context.beginPath();
        context.ellipse(obstacle.x, obstacle.y, obstacle.radius + 12, obstacle.radius * 0.48, time * 0.65, 0, Math.PI * 2);
        context.stroke();
        context.beginPath();
        context.ellipse(obstacle.x, obstacle.y, obstacle.radius + 18, obstacle.radius * 0.62, -time * 0.38, 0, Math.PI * 2);
        context.stroke();
      }
      context.restore();

      if (obstacle.type === 'spikes') {
        drawCrystal(obstacle.x - 16, base + 4, obstacle.radius * 1.45, obstacle.colors, -0.18, time, obstacle.seed);
        drawCrystal(obstacle.x + 2, base, obstacle.radius * 1.9, obstacle.colors, 0.02, time, obstacle.seed + 1);
        drawCrystal(obstacle.x + 20, base + 7, obstacle.radius * 1.25, obstacle.colors, 0.2, time, obstacle.seed + 2);
      } else if (obstacle.type === 'small') {
        drawCrystal(obstacle.x - 8, base + 5, obstacle.radius * 1.15, obstacle.colors, -0.16, time, obstacle.seed);
        drawCrystal(obstacle.x + 7, base, obstacle.radius * 1.5, obstacle.colors, 0.12, time, obstacle.seed + 1);
      } else {
        drawCrystal(obstacle.x - obstacle.radius * 0.58, base + 9, obstacle.radius * 1.45, obstacle.colors, -0.2, time, obstacle.seed);
        drawCrystal(obstacle.x, base, obstacle.radius * 2.05, obstacle.colors, -0.03, time, obstacle.seed + 1);
        drawCrystal(obstacle.x + obstacle.radius * 0.58, base + 8, obstacle.radius * 1.38, obstacle.colors, 0.19, time, obstacle.seed + 2);
      }
    });
  }

  function drawLevelThreeObstacles(time) {
    levelThreeObstacles.forEach((obstacle) => {
      const position = getLevelThreeObstaclePosition(obstacle, time);
      const pulse = (Math.sin(time * 2.1 + obstacle.seed) + 1) * 0.5;
      const nearby = nearbyLevelThreeObstacle && nearbyLevelThreeObstacle.id === obstacle.id;
      context.save();
      context.globalCompositeOperation = 'lighter';
      context.globalAlpha = nearby ? 0.28 : 0.16 + pulse * 0.08;
      context.fillStyle = obstacle.colors.shadow;
      context.shadowColor = obstacle.colors.shadow;
      context.shadowBlur = obstacle.type === 'platform' ? 23 : 30;
      context.beginPath();
      context.ellipse(position.x, position.y + 11, obstacle.type === 'platform' ? 38 : 25, 8, 0, 0, Math.PI * 2);
      context.fill();
      context.restore();

      if (obstacle.type === 'platform') {
        const halfWidth = obstacle.width / 2;
        polygon(
          [
            [position.x - halfWidth, position.y - 2],
            [position.x - halfWidth + 9, position.y + obstacle.height],
            [position.x + halfWidth - 8, position.y + obstacle.height],
            [position.x + halfWidth, position.y - 2],
          ],
          'rgba(24, 23, 42, 0.96)',
          obstacle.colors.main,
          1.4,
        );
        context.save();
        context.globalAlpha = 0.72 + pulse * 0.2;
        context.strokeStyle = obstacle.colors.light;
        context.shadowColor = obstacle.colors.shadow;
        context.shadowBlur = 12;
        context.lineWidth = 2;
        context.beginPath();
        context.moveTo(position.x - halfWidth + 8, position.y + 2);
        context.lineTo(position.x + halfWidth - 8, position.y + 2);
        context.stroke();
        context.restore();
        drawCrystal(position.x - 15, position.y + 1, 21, obstacle.colors, -0.12, time, obstacle.seed);
        drawCrystal(position.x + 12, position.y + 1, 25, obstacle.colors, 0.1, time, obstacle.seed + 1);
      } else if (obstacle.type === 'swinging') {
        context.save();
        context.strokeStyle = 'rgba(205, 190, 235, 0.68)';
        context.shadowColor = obstacle.colors.shadow;
        context.shadowBlur = 9;
        context.lineWidth = 2;
        context.beginPath();
        context.moveTo(obstacle.pivotX, obstacle.pivotY);
        context.lineTo(position.x, position.y);
        context.stroke();
        context.fillStyle = obstacle.colors.light;
        context.beginPath();
        context.arc(obstacle.pivotX, obstacle.pivotY, 5, 0, Math.PI * 2);
        context.fill();
        context.translate(position.x, position.y);
        context.rotate(position.angle);
        drawCrystal(0, 11, 38, obstacle.colors, 0.04, time, obstacle.seed);
        context.restore();
      } else if (obstacle.type === 'rotating') {
        context.save();
        context.translate(position.x, position.y);
        context.rotate(position.rotation);
        context.strokeStyle = obstacle.colors.light;
        context.shadowColor = obstacle.colors.shadow;
        context.shadowBlur = 14;
        context.globalAlpha = 0.66 + pulse * 0.2;
        context.lineWidth = 1.5;
        context.beginPath();
        context.ellipse(0, 0, obstacle.radius + 12, obstacle.radius * 0.55, 0, 0, Math.PI * 2);
        context.stroke();
        context.beginPath();
        context.moveTo(-obstacle.radius - 6, 0);
        context.lineTo(obstacle.radius + 6, 0);
        context.moveTo(0, -obstacle.radius - 6);
        context.lineTo(0, obstacle.radius + 6);
        context.stroke();
        drawCrystal(0, 14, obstacle.radius * 1.9, obstacle.colors, 0.05, time, obstacle.seed);
        context.restore();
      } else {
        const halfX = Math.cos(position.angle) * obstacle.length / 2;
        const halfY = Math.sin(position.angle) * obstacle.length / 2;
        context.save();
        context.globalCompositeOperation = 'lighter';
        context.lineCap = 'round';
        context.shadowColor = obstacle.colors.shadow;
        context.shadowBlur = 20;
        context.globalAlpha = 0.34 + pulse * 0.12;
        context.strokeStyle = obstacle.colors.shadow;
        context.lineWidth = 15;
        context.beginPath();
        context.moveTo(position.x - halfX, position.y - halfY);
        context.lineTo(position.x + halfX, position.y + halfY);
        context.stroke();
        context.globalAlpha = 0.88;
        context.shadowBlur = 10;
        context.strokeStyle = obstacle.colors.main;
        context.lineWidth = obstacle.thickness;
        context.beginPath();
        context.moveTo(position.x - halfX, position.y - halfY);
        context.lineTo(position.x + halfX, position.y + halfY);
        context.stroke();
        context.strokeStyle = obstacle.colors.light;
        context.lineWidth = 1.5;
        context.setLineDash([6, 8]);
        context.lineDashOffset = -time * 38;
        context.beginPath();
        context.moveTo(position.x - halfX, position.y - halfY);
        context.lineTo(position.x + halfX, position.y + halfY);
        context.stroke();
        context.setLineDash([]);
        context.fillStyle = obstacle.colors.light;
        [ -1, 1 ].forEach((side) => {
          context.beginPath();
          context.arc(position.x + halfX * side, position.y + halfY * side, 4, 0, Math.PI * 2);
          context.fill();
        });
        context.restore();
      }

      context.save();
      context.globalAlpha = 0.45 + pulse * 0.22;
      context.fillStyle = obstacle.colors.light;
      context.shadowColor = obstacle.colors.shadow;
      context.shadowBlur = 8;
      for (let particle = 0; particle < 3; particle += 1) {
        const angle = time * 0.8 + obstacle.seed + particle * (Math.PI * 2 / 3);
        const radius = 23 + Math.sin(time * 1.7 + particle + obstacle.seed) * 4;
        context.beginPath();
        context.arc(
          position.x + Math.cos(angle) * radius,
          position.y + Math.sin(angle) * radius,
          1.4,
          0,
          Math.PI * 2,
        );
        context.fill();
      }
      context.restore();

      if (nearby && obstacle.type !== 'energy') {
        context.save();
        context.strokeStyle = obstacle.colors.light;
        context.globalAlpha = 0.58 + pulse * 0.2;
        context.setLineDash([3, 5]);
        context.lineDashOffset = -time * 16;
        context.beginPath();
        context.arc(position.x, position.y, obstacle.radius || 30, 0, Math.PI * 2);
        context.stroke();
        context.restore();
      }
    });
  }

  function drawLevelTwoExitGate(time) {
    const { x, y, width, height } = levelTwoExitGate;
    const gateReady = levelTwoPuzzleComplete
      && openedLevelTwoBarriers.size === levelTwoBarriers.length;
    const pulse = (Math.sin(time * 2) + 1) * 0.5;
    const glowRadius = levelTwoComplete ? 180 : gateReady ? 130 : 82;
    const aura = context.createRadialGradient(x, y, 4, x, y, glowRadius);
    aura.addColorStop(0, levelTwoComplete
      ? `rgba(124, 245, 204, ${0.24 + pulse * 0.12})`
      : gateReady ? `rgba(117, 207, 255, ${0.13 + pulse * 0.09})` : 'rgba(126, 118, 179, 0.12)');
    aura.addColorStop(1, 'rgba(35, 38, 72, 0)');
    context.fillStyle = aura;
    context.fillRect(x - glowRadius, y - glowRadius, glowRadius * 2, glowRadius * 2);

    const frameColor = levelTwoComplete ? '#a8f4d0' : gateReady ? '#a9eaff' : '#9a91c4';
    const portal = context.createLinearGradient(x - width / 2, y, x + width / 2, y);
    portal.addColorStop(0, levelTwoComplete ? 'rgba(92, 238, 196, 0.34)' : 'rgba(95, 78, 142, 0.6)');
    portal.addColorStop(0.5, levelTwoComplete ? 'rgba(218, 255, 243, 0.76)' : gateReady ? 'rgba(96, 188, 236, 0.43)' : 'rgba(19, 26, 43, 0.92)');
    portal.addColorStop(1, levelTwoComplete ? 'rgba(92, 238, 196, 0.34)' : 'rgba(95, 78, 142, 0.6)');

    context.save();
    context.globalCompositeOperation = 'lighter';
    context.shadowColor = frameColor;
    context.shadowBlur = levelTwoComplete ? 24 : gateReady ? 15 : 7;
    context.strokeStyle = frameColor;
    context.lineWidth = 4;
    context.beginPath();
    context.moveTo(x - width / 2, y + height / 2);
    context.lineTo(x - width / 2, y - height * 0.16);
    context.quadraticCurveTo(x - width / 2, y - height / 2, x, y - height / 2);
    context.quadraticCurveTo(x + width / 2, y - height / 2, x + width / 2, y - height * 0.16);
    context.lineTo(x + width / 2, y + height / 2);
    context.stroke();
    context.fillStyle = portal;
    context.fillRect(x - width / 2 + 5, y - height / 2 + 9, width - 10, height - 12);

    if (levelTwoComplete) {
      context.globalAlpha = 0.8;
      context.lineWidth = 1.4;
      context.beginPath();
      context.ellipse(x, y, 18 + pulse * 5, 35, time * 0.5, 0, Math.PI * 2);
      context.stroke();
      for (let index = 0; index < 7; index += 1) {
        const angle = time * 0.8 + index * (Math.PI * 2 / 7);
        context.fillStyle = index % 2 ? '#c1ffe4' : '#a9eaff';
        context.beginPath();
        context.arc(x + Math.cos(angle) * 34, y + Math.sin(angle) * 42, 2, 0, Math.PI * 2);
        context.fill();
      }
    } else {
      context.globalAlpha = gateReady ? 0.8 : 0.56;
      context.strokeStyle = frameColor;
      context.lineWidth = 2;
      for (let stripe = -1; stripe <= 1; stripe += 1) {
        context.beginPath();
        context.moveTo(x - width / 2 + 6, y + stripe * 17);
        context.lineTo(x + width / 2 - 6, y + stripe * 17);
        context.stroke();
      }
    }
    context.restore();

    context.fillStyle = levelTwoComplete ? '#d9fff0' : gateReady ? '#d6f6ff' : 'rgba(218, 213, 244, 0.74)';
    context.font = '9px Consolas, monospace';
    context.textAlign = 'center';
    context.fillText(levelTwoComplete ? 'EXIT · OPEN' : gateReady ? 'FINAL GATE · READY' : 'FINAL GATE · SEALED', x, y - height / 2 - 12);
    context.textAlign = 'start';
  }

  function drawLevelTwoEnergyCore(time) {
    const charge = activatedLevelTwoNodes.size / levelTwoPantographNodes.length;
    const pulse = (Math.sin(time * 2.1) + 1) * 0.5;
    const { x, y } = levelTwoEnergyCore;
    const aura = context.createRadialGradient(x, y, 4, x, y, 158);
    aura.addColorStop(0, `rgba(144, 222, 255, ${0.23 + charge * 0.31 + pulse * 0.07})`);
    aura.addColorStop(0.44, `rgba(164, 119, 222, ${0.14 + charge * 0.18})`);
    aura.addColorStop(1, 'rgba(80, 83, 150, 0)');
    context.fillStyle = aura;
    context.fillRect(x - 165, y - 165, 330, 330);

    context.save();
    context.globalCompositeOperation = 'lighter';
    context.lineWidth = 1.5 + charge;
    context.strokeStyle = levelTwoPuzzleComplete ? '#e5fff4' : '#9feaff';
    context.shadowColor = levelTwoPuzzleComplete ? '#9aebca' : '#76baff';
    context.shadowBlur = 16 + charge * 19;
    context.beginPath();
    context.ellipse(x, y, 42 + pulse * 5, 15 + pulse * 2, 0, 0, Math.PI * 2);
    context.stroke();
    context.beginPath();
    context.ellipse(x, y, 30, 10, time * 0.34, 0, Math.PI * 2);
    context.stroke();

    const core = context.createLinearGradient(x - 24, y - 38, x + 24, y + 38);
    core.addColorStop(0, '#f2ffff');
    core.addColorStop(0.42, '#75e8f4');
    core.addColorStop(1, levelTwoPuzzleComplete ? '#bdffd9' : '#c994ff');
    polygon(
      [
        [x, y - 40 - charge * 7],
        [x + 25, y - 6],
        [x + 16, y + 30],
        [x, y + 40 + charge * 7],
        [x - 16, y + 30],
        [x - 25, y - 6],
      ],
      core,
      '#e2ffff',
      1.5,
    );
    context.restore();

    context.fillStyle = 'rgba(230, 239, 255, 0.82)';
    context.font = '9px Consolas, monospace';
    context.textAlign = 'center';
    context.fillText(
      levelTwoPuzzleComplete ? 'PANTOGRAPH · RESONANT' : 'CENTRAL ENERGY CRYSTAL',
      x,
      y + 62,
    );
    context.textAlign = 'start';
  }

  function drawExitGate(time) {
    const x = exitGate.x;
    const base = exitGate.base;
    const centerY = base - 83;
    const intensity = puzzleComplete ? 1 : 0.42;
    const aura = context.createRadialGradient(x, centerY, 5, x, centerY, puzzleComplete ? 176 : 100);
    aura.addColorStop(0, `rgba(119, 132, 255, ${0.22 * intensity})`);
    aura.addColorStop(0.55, `rgba(115, 93, 196, ${0.1 * intensity})`);
    aura.addColorStop(1, 'rgba(75, 75, 149, 0)');
    context.fillStyle = aura;
    context.fillRect(x - 180, base - 260, 360, 280);

    polygon(
      [[x - 57, base], [x - 57, base - 91], [x - 42, base - 132], [x, base - 163],
        [x + 42, base - 132], [x + 57, base - 91], [x + 57, base]],
      puzzleComplete ? '#4a527a' : '#303547',
      puzzleComplete ? 'rgba(190, 185, 255, 0.9)' : 'rgba(142, 151, 185, 0.54)',
      2,
    );
    const portal = context.createRadialGradient(x, centerY, 3, x, centerY, 80);
    portal.addColorStop(0, puzzleComplete ? 'rgba(122, 224, 255, 0.74)' : 'rgba(92, 82, 158, 0.45)');
    portal.addColorStop(0.58, puzzleComplete ? 'rgba(133, 104, 221, 0.52)' : 'rgba(25, 30, 52, 0.92)');
    portal.addColorStop(1, 'rgba(8, 13, 26, 0.96)');
    polygon(
      [[x - 39, base - 5], [x - 39, base - 90], [x - 27, base - 124], [x, base - 145],
        [x + 27, base - 124], [x + 39, base - 90], [x + 39, base - 5]],
      portal,
      puzzleComplete ? '#a9f3ff' : 'rgba(121, 113, 174, 0.68)',
      1.4,
    );

    context.save();
    context.globalCompositeOperation = 'lighter';
    context.strokeStyle = puzzleComplete ? '#c2f5ff' : '#776ca4';
    context.shadowColor = puzzleComplete ? '#8bafff' : '#6a5a9c';
    context.shadowBlur = puzzleComplete ? 23 : 8;
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(x, base - 147);
    context.lineTo(x, base - 15);
    context.stroke();

    if (puzzleComplete) {
      context.globalAlpha = 0.72;
      context.lineWidth = 1.3;
      context.beginPath();
      context.ellipse(x, centerY, 24 + Math.sin(time * 1.7) * 5, 58, time * 0.4, 0, Math.PI * 2);
      context.stroke();
      for (let index = 0; index < 9; index += 1) {
        const angle = time * 0.7 + index * (Math.PI * 2 / 9);
        const radiusX = 53 + Math.sin(time * 1.6 + index) * 7;
        const radiusY = 76 + Math.cos(time + index) * 8;
        context.globalAlpha = 0.55 + (Math.sin(time * 2 + index) + 1) * 0.2;
        context.fillStyle = index % 2 ? '#c89cff' : '#a9f3ff';
        context.beginPath();
        context.arc(x + Math.cos(angle) * radiusX, centerY + Math.sin(angle) * radiusY, 2.2, 0, Math.PI * 2);
        context.fill();
      }
    } else {
      context.globalAlpha = 0.7;
      context.lineWidth = 3;
      context.beginPath();
      context.moveTo(x - 37, base - 61);
      context.lineTo(x + 37, base - 61);
      context.stroke();
      context.fillStyle = '#b7a8e4';
      context.fillRect(x - 7, base - 78, 14, 17);
      context.strokeRect(x - 10, base - 82, 20, 22);
      context.beginPath();
      context.arc(x, base - 82, 7, Math.PI, 0);
      context.stroke();
    }
    context.restore();

    context.fillStyle = puzzleComplete ? '#d9faff' : 'rgba(208, 206, 232, 0.68)';
    context.font = '9px Consolas, monospace';
    context.textAlign = 'center';
    context.fillText(puzzleComplete ? 'EXIT · OPEN' : 'EXIT · SEALED', x, base - 176);
    context.textAlign = 'start';
  }

  function drawPantographNodes(time, nodes = pantographNodes, activeNodeSet = activatedNodes) {
    nodes.forEach((node, index) => {
      const active = activeNodeSet.has(node.id);
      const nearby = nearbyNode && nearbyNode.id === node.id;
      const pulse = (Math.sin(time * 2.4 + index * 1.7) + 1) * 0.5;
      drawCrystal(node.x, node.y + 54, 54, node.colors, index === 1 ? 0 : (index - 1) * 0.08, time, index + 13);

      context.save();
      context.globalCompositeOperation = 'lighter';
      context.globalAlpha = nearby ? 0.8 + pulse * 0.2 : active ? 0.7 + pulse * 0.28 : 0.38 + pulse * 0.22;
      context.strokeStyle = active || nearby ? node.colors.light : node.colors.main;
      context.shadowColor = node.colors.shadow;
      context.shadowBlur = active || nearby ? 20 : 10;
      context.lineWidth = active || nearby ? 2 : 1.2;
      context.beginPath();
      context.arc(node.x, node.y, 21 + pulse * (active ? 5 : 2), 0, Math.PI * 2);
      context.stroke();

      context.globalAlpha = active ? 0.76 : 0.42;
      context.setLineDash([3, 6]);
      context.beginPath();
      context.arc(node.x, node.y, 29, time * 0.12, time * 0.12 + Math.PI * 1.55);
      context.stroke();
      context.setLineDash([]);

      polygon(
        [[node.x, node.y - 10], [node.x + 8, node.y], [node.x, node.y + 10], [node.x - 8, node.y]],
        active ? node.colors.light : node.colors.dark,
        node.colors.light,
        1,
      );
      context.fillStyle = active ? '#f5ffff' : '#e5dcff';
      context.font = '9px Consolas, monospace';
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.fillText(String(index + 1).padStart(2, '0'), node.x, node.y);
      context.textBaseline = 'alphabetic';
      context.fillStyle = active ? '#eaffff' : 'rgba(230, 225, 250, 0.76)';
      context.font = '9px Consolas, monospace';
      context.fillText(node.name.toUpperCase(), node.x, node.y - 39);

      if (active) {
        context.fillStyle = node.colors.light;
        context.shadowBlur = 11;
        for (let particle = 0; particle < 5; particle += 1) {
          const angle = time * 1.4 + particle * (Math.PI * 2 / 5);
          const radius = 34 + Math.sin(time * 2 + particle) * 3;
          context.beginPath();
          context.arc(
            node.x + Math.cos(angle) * radius,
            node.y + Math.sin(angle) * radius,
            1.8,
            0,
            Math.PI * 2,
          );
          context.fill();
        }
      }
      context.restore();
    });
  }

  function intersectsBarrier(x, y, barrier) {
    const nearestX = Math.max(barrier.x, Math.min(x, barrier.x + barrier.width));
    const nearestY = Math.max(barrier.y, Math.min(y, barrier.y + barrier.height));
    const distanceX = x - nearestX;
    const distanceY = y - nearestY;
    return distanceX * distanceX + distanceY * distanceY < 19 * 19;
  }

  function getMovingObstaclePosition(time) {
    return {
      x: movingLevelTwoObstacle.x
        + Math.sin(time * movingLevelTwoObstacle.speed + movingLevelTwoObstacle.phase) * movingLevelTwoObstacle.amplitude,
      y: movingLevelTwoObstacle.y,
    };
  }

  function getLevelThreeObstaclePosition(obstacle, time) {
    if (obstacle.type === 'platform') {
      return {
        x: obstacle.x + Math.sin(time * obstacle.speed + obstacle.phase) * obstacle.amplitudeX,
        y: obstacle.y + Math.sin(time * obstacle.speed * 0.82 + obstacle.phase + 1) * obstacle.amplitudeY,
      };
    }
    if (obstacle.type === 'swinging') {
      const angle = Math.sin(time * obstacle.speed + obstacle.phase) * obstacle.swing;
      return {
        x: obstacle.pivotX + Math.sin(angle) * obstacle.length,
        y: obstacle.pivotY + Math.cos(angle) * obstacle.length,
        angle,
      };
    }
    if (obstacle.type === 'rotating') {
      return {
        x: obstacle.x,
        y: obstacle.y + Math.sin(time * obstacle.speed + obstacle.phase) * obstacle.amplitudeY,
        rotation: time * obstacle.rotationSpeed + obstacle.phase,
      };
    }
    return {
      x: obstacle.x + Math.sin(time * obstacle.speed + obstacle.phase) * obstacle.amplitudeX,
      y: obstacle.y + Math.sin(time * obstacle.speed * 0.76 + obstacle.phase) * obstacle.amplitudeY,
      angle: obstacle.angle + Math.sin(time * obstacle.speed * 0.52 + obstacle.phase) * 0.18,
    };
  }

  function getObstacleCollisionInfo(x, y, obstacle) {
    const position = obstacle.level === 3
      ? getLevelThreeObstaclePosition(obstacle, elapsed)
      : obstacle.type === 'moving'
        ? getMovingObstaclePosition(elapsed)
        : obstacle;
    if (obstacle.shape === 'rect') {
      const left = position.x - obstacle.width / 2;
      const right = position.x + obstacle.width / 2;
      const top = position.y - obstacle.height / 2;
      const bottom = position.y + obstacle.height / 2;
      const nearestX = Math.max(left, Math.min(x, right));
      const nearestY = Math.max(top, Math.min(y, bottom));
      let distanceX = x - nearestX;
      let distanceY = y - nearestY;
      let distance = Math.hypot(distanceX, distanceY);
      if (distance < 18) {
        if (distance < 0.001) {
          const nearestEdge = [
            { distance: x - left, x: -1, y: 0 },
            { distance: right - x, x: 1, y: 0 },
            { distance: y - top, x: 0, y: -1 },
            { distance: bottom - y, x: 0, y: 1 },
          ].reduce((closest, edge) => edge.distance < closest.distance ? edge : closest);
          return {
            colliding: true,
            normalX: nearestEdge.x,
            normalY: nearestEdge.y,
            overlap: 18 + nearestEdge.distance,
          };
        }
        return {
          colliding: true,
          normalX: distanceX / distance,
          normalY: distanceY / distance,
          overlap: 18 - distance,
        };
      }
      return { colliding: false };
    }

    if (obstacle.shape === 'beam') {
      const halfX = Math.cos(position.angle) * obstacle.length / 2;
      const halfY = Math.sin(position.angle) * obstacle.length / 2;
      const startX = position.x - halfX;
      const startY = position.y - halfY;
      const segmentX = halfX * 2;
      const segmentY = halfY * 2;
      const segmentLengthSquared = segmentX * segmentX + segmentY * segmentY;
      const projection = Math.max(0, Math.min(1, ((x - startX) * segmentX + (y - startY) * segmentY) / segmentLengthSquared));
      const nearestX = startX + projection * segmentX;
      const nearestY = startY + projection * segmentY;
      let distanceX = x - nearestX;
      let distanceY = y - nearestY;
      let distance = Math.hypot(distanceX, distanceY);
      const minimumDistance = 18 + obstacle.thickness / 2;
      if (distance < minimumDistance) {
        if (distance < 0.001) {
          distanceX = -Math.sin(position.angle);
          distanceY = Math.cos(position.angle);
          distance = 1;
        }
        return {
          colliding: true,
          normalX: distanceX / distance,
          normalY: distanceY / distance,
          overlap: minimumDistance - distance,
        };
      }
      return { colliding: false };
    }

    const distanceX = x - position.x;
    const distanceY = y - position.y;
    const distance = Math.hypot(distanceX, distanceY);
    const minimumDistance = obstacle.radius + 18;
    if (distance >= minimumDistance) return { colliding: false };
    return {
      colliding: true,
      normalX: distance > 0.001 ? distanceX / distance : (player.facing || 1),
      normalY: distance > 0.001 ? distanceY / distance : 0,
      overlap: minimumDistance - distance,
    };
  }

  function intersectsObstacle(x, y, obstacle) {
    return getObstacleCollisionInfo(x, y, obstacle).colliding;
  }

  function updateGame(delta) {
    const horizontal = Number(pressedKeys.has('ArrowRight') || pressedKeys.has('KeyD'))
      - Number(pressedKeys.has('ArrowLeft') || pressedKeys.has('KeyA'));
    const vertical = Number(pressedKeys.has('ArrowDown') || pressedKeys.has('KeyS'))
      - Number(pressedKeys.has('ArrowUp') || pressedKeys.has('KeyW'));
    const magnitude = Math.hypot(horizontal, vertical) || 1;
    const speed = 245;
    const targetX = (horizontal / magnitude) * speed;
    const targetY = (vertical / magnitude) * speed;
    const response = 1 - Math.exp(-delta * 14);

    player.vx += (targetX - player.vx) * response;
    player.vy += (targetY - player.vy) * response;

    const activeBarriers = activeLevel === 2
      ? levelTwoBarriers.filter(isLevelTwoBarrierClosed)
      : [];
    const activeObstacles = activeLevel === 2
      ? [...levelTwoObstacles, movingLevelTwoObstacle]
      : activeLevel === 3
        ? levelThreeObstacles
        : [];
    const exitGateCollision = {
      x: levelTwoExitGate.x - levelTwoExitGate.width / 2,
      y: levelTwoExitGate.y - levelTwoExitGate.height / 2,
      width: levelTwoExitGate.width,
      height: levelTwoExitGate.height,
    };
    const levelThreeExitGateCollision = {
      x: levelThreeExitGate.x - levelThreeExitGate.width / 2,
      y: levelThreeExitGate.y - levelThreeExitGate.height / 2,
      width: levelThreeExitGate.width,
      height: levelThreeExitGate.height,
    };
    const previousX = player.x;
    player.x += player.vx * delta;

    const bounds = scene.visibleBounds;
    if (player.x < bounds.left || player.x > bounds.right) {
      player.x = Math.min(bounds.right, Math.max(bounds.left, player.x));
      player.vx = 0;
    }
    if (activeBarriers.some((barrier) => intersectsBarrier(player.x, player.y, barrier))) {
      player.x = previousX;
      player.vx = 0;
    }
    const horizontalObstacle = activeObstacles.find((obstacle) => intersectsObstacle(player.x, player.y, obstacle));
    if (horizontalObstacle) {
      player.x = previousX;
      player.vx = 0;
      reportObstacleCollision(horizontalObstacle);
    }
    if (activeLevel === 2 && !levelTwoComplete && intersectsBarrier(player.x, player.y, exitGateCollision)) {
      player.x = previousX;
      player.vx = 0;
    }
    if (activeLevel === 3 && !levelThreePuzzleComplete && intersectsBarrier(player.x, player.y, levelThreeExitGateCollision)) {
      player.x = previousX;
      player.vx = 0;
    }

    const previousY = player.y;
    player.y += player.vy * delta;
    if (player.y < bounds.top || player.y > bounds.bottom) {
      player.y = Math.min(bounds.bottom, Math.max(bounds.top, player.y));
      player.vy = 0;
    }
    if (activeBarriers.some((barrier) => intersectsBarrier(player.x, player.y, barrier))) {
      player.y = previousY;
      player.vy = 0;
    }
    const verticalObstacle = activeObstacles.find((obstacle) => intersectsObstacle(player.x, player.y, obstacle));
    if (verticalObstacle) {
      player.y = previousY;
      player.vy = 0;
      reportObstacleCollision(verticalObstacle);
    }
    if (activeLevel === 2 && !levelTwoComplete && intersectsBarrier(player.x, player.y, exitGateCollision)) {
      player.y = previousY;
      player.vy = 0;
    }
    if (activeLevel === 3 && !levelThreePuzzleComplete && intersectsBarrier(player.x, player.y, levelThreeExitGateCollision)) {
      player.y = previousY;
      player.vy = 0;
    }
    activeObstacles.forEach((obstacle) => {
      if (obstacle.level !== 3) {
        const position = obstacle.type === 'moving' ? getMovingObstaclePosition(elapsed) : obstacle;
        const minimumDistance = obstacle.radius + 18;
        let distanceX = player.x - position.x;
        let distanceY = player.y - position.y;
        let distance = Math.hypot(distanceX, distanceY);
        if (distance >= minimumDistance) return;
        if (distance < 0.001) {
          distanceX = player.facing || 1;
          distanceY = 0;
          distance = 1;
        }
        const overlap = minimumDistance - distance + 0.5;
        if (Math.abs(distanceX) > Math.abs(distanceY)) {
          player.x += Math.sign(distanceX) * overlap;
        } else {
          player.y += Math.sign(distanceY) * overlap;
        }
      } else {
        const collision = getObstacleCollisionInfo(player.x, player.y, obstacle);
        if (!collision.colliding) return;
        const overlap = collision.overlap + 0.5;
        player.x += collision.normalX * overlap;
        player.y += collision.normalY * overlap;
      }
      player.x = Math.min(bounds.right, Math.max(bounds.left, player.x));
      player.y = Math.min(bounds.bottom, Math.max(bounds.top, player.y));
      player.vx = 0;
      player.vy = 0;
      reportObstacleCollision(obstacle);
    });
    if (horizontal) player.facing = horizontal < 0 ? -1 : 1;

    nearbyCrystal = null;
    nearbySecretEntrance = null;
    nearbyLevelThreeObstacle = null;
    nearbyLevelThreeExitGate = activeLevel === 3
      && Math.hypot(player.x - levelThreeExitGate.x, player.y - levelThreeExitGate.y) <= levelThreeExitGate.interactionRadius;
    nearbyLevelTwoExitGate = activeLevel === 2
      && Math.hypot(player.x - levelTwoExitGate.x, player.y - levelTwoExitGate.y) <= levelTwoExitGate.interactionRadius;
    nearbyLevelFourExitGate = activeLevel === 4
      && isLevelFourFinalGateOpen()
      && Math.hypot(player.x - levelFourExitGate.x, player.y - levelFourExitGate.y) <= levelFourExitGate.interactionRadius;
    nearbyLevelFiveExitGate = activeLevel === 5
      && levelFivePuzzleComplete
      && Math.hypot(player.x - levelFiveExitGate.x, player.y - levelFiveExitGate.y) <= levelFiveExitGate.interactionRadius;
    let nearestDistance = activeLevel === 3 ? 92 : 146;
    const activeCrystalClusters = getVisibleCrystalClusters();
    activeCrystalClusters.forEach((cluster) => {
      const distance = Math.hypot(player.x - cluster.x, player.y - (cluster.y - 14));
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearbyCrystal = cluster;
      }
    });

    nearbyNode = null;
    let nearestNodeDistance = Infinity;
    const activeNodes = getActivePantographNodes();
    activeNodes.forEach((node) => {
      const distance = Math.hypot(player.x - node.x, player.y - node.y);
      if (distance <= node.radius && distance < nearestNodeDistance) {
        nearestNodeDistance = distance;
        nearbyNode = node;
      }
    });

    nearbyBarrierSwitch = null;
    let nearestSwitchDistance = 76;
    if (activeLevel === 2) {
      levelTwoBarriers.forEach((barrier) => {
        const distance = Math.hypot(player.x - barrier.switchX, player.y - barrier.switchY);
        if (distance <= nearestSwitchDistance) {
          nearestSwitchDistance = distance;
          nearbyBarrierSwitch = barrier;
        }
      });
    }
    if (activeLevel === 3) {
      let nearestEntranceDistance = 82;
      levelThreeSecretEntrances.forEach((entrance) => {
        const distance = Math.hypot(player.x - entrance.x, player.y - entrance.y);
        if (distance <= nearestEntranceDistance) {
          nearestEntranceDistance = distance;
          nearbySecretEntrance = entrance;
        }
      });
      let nearestObstacleDistance = Infinity;
      levelThreeObstacles.forEach((obstacle) => {
        const position = getLevelThreeObstaclePosition(obstacle, elapsed);
        const distance = Math.hypot(player.x - position.x, player.y - position.y);
        if (distance <= obstacle.warningRadius && distance < nearestObstacleDistance) {
          nearestObstacleDistance = distance;
          nearbyLevelThreeObstacle = obstacle;
        }
      });
    }
    const levelTwoHazardNearby = activeLevel === 2
      && Math.hypot(
        player.x - getMovingObstaclePosition(elapsed).x,
        player.y - movingLevelTwoObstacle.y,
      ) < 150;
    if (
      audioContext
      && audioContext.state === 'running'
      && elapsed - lastObstacleSound > 8
      && (levelTwoHazardNearby || (activeLevel === 3 && nearbyLevelThreeObstacle))
    ) {
      playObstacleMovementSound();
      lastObstacleSound = elapsed;
    }

    if (elapsed >= messageUntil && nearbyBarrierSwitch) {
      interactionMessage = getBarrierSwitchMessage(nearbyBarrierSwitch);
    } else if (elapsed >= messageUntil && nearbyLevelTwoExitGate) {
      interactionMessage = getLevelTwoExitMessage();
    } else if (elapsed >= messageUntil && nearbyLevelThreeExitGate) {
      interactionMessage = levelThreePuzzleComplete
        ? 'The final gate is open. Press E to complete Level 3.'
        : 'The final gate is sealed. Activate all five pantograph nodes first.';
    } else if (elapsed >= messageUntil && nearbyLevelFourExitGate) {
      interactionMessage = levelFourComplete
        ? 'Level 4 is complete. Press E to revisit the Crystal Master victory.'
        : 'The final Crystal Gate is open. Press E to complete Level 4.';
    } else if (elapsed >= messageUntil && nearbyLevelFiveExitGate) {
      interactionMessage = 'The final crystal gate is open. Press E to view the completion message.';
    } else if (elapsed >= messageUntil && nearbySecretEntrance) {
      interactionMessage = discoveredLevelThreeSecrets.has(nearbySecretEntrance.id)
        ? `${nearbySecretEntrance.name} is open. Explore the hidden chamber.`
        : `Press E - Discover the ${nearbySecretEntrance.name} entrance.`;
    } else if (elapsed >= messageUntil && nearbyLevelThreeObstacle) {
      interactionMessage = getLevelThreeObstacleHint(nearbyLevelThreeObstacle);
    } else if (elapsed >= messageUntil && nearbyNode) {
      interactionMessage = getNearbyNodeMessage(nearbyNode);
    } else if (elapsed >= messageUntil && nearbyCrystal) {
      interactionMessage = activeLevel === 3
        ? `Press E to collect the ${nearbyCrystal.rare ? 'rare ' : ''}${nearbyCrystal.name} crystal.`
        : `Press E to attune to the ${nearbyCrystal.name} crystal.`;
    } else if (!nearbyBarrierSwitch && !nearbyLevelTwoExitGate && !nearbyLevelThreeExitGate && !nearbyLevelFourExitGate && !nearbyLevelFiveExitGate && !nearbySecretEntrance && !nearbyLevelThreeObstacle && !nearbyNode && !nearbyCrystal && elapsed >= messageUntil) {
      interactionMessage = activeLevel === 1
        ? 'Approach a marked node or a glowing crystal.'
        : activeLevel === 2
          ? getLevelTwoProgressMessage()
          : activeLevel === 3
            ? getLevelThreeProgressMessage()
            : activeLevel === 4 ? getLevelFourProgressMessage() : getLevelFiveInteractionMessage();
    }

    interactionEffects = interactionEffects.filter((effect) => elapsed - effect.start < (effect.rare ? 1.7 : 1.15));
    updateHud(Math.hypot(player.vx, player.vy) > 24);
  }

  function updateHud(isMoving) {
    const levelChanged = activeLevel !== lastActiveLevel;
    const activeCrystalClusters = getActiveCrystalClusters();
    const activeDiscoveries = getActiveCrystalDiscoveries();
    const activeNodes = getActivePantographNodes();
    const activeNodesSet = getActiveNodeSet();
    const nodeOrder = activeNodes.map((node) => node.name).join(' → ');
    const nodes = `${activeNodesSet.size} / ${activeNodes.length}`;
    const nodesComplete = isActivePantographComplete();
    const openedBarrierCount = openedLevelTwoBarriers.size;
    const foundSecretCount = discoveredLevelThreeSecrets.size;
    const hasCollectionInventory = activeLevel === 3 || activeLevel === 4 || activeLevel === 5;
    const crystalTotal = hasCollectionInventory
      ? levelThreeCrystalClusters.length + levelThreeHiddenCrystalClusters.length
      : activeCrystalClusters.length;
    const status = activeLevel === 4
      ? levelFourComplete
        ? 'EXPLORER · LEVEL 4 COMPLETE'
        : `EXPLORER · LEVEL 4 · ${isMoving ? 'WALKING' : 'IDLE'}`
      : activeLevel === 5
      ? levelFivePuzzleComplete
        ? 'EXPLORER · FINAL CHALLENGE COMPLETE'
        : `EXPLORER · LEVEL 5 · ${isMoving ? 'WALKING' : 'IDLE'}`
      : activeLevel === 3
      ? levelThreeComplete
        ? 'EXPLORER · LEVEL 3 COMPLETE'
        : `EXPLORER · LEVEL 3 · ${isMoving ? 'WALKING' : 'IDLE'}`
      : activeLevel === 2
        ? levelTwoComplete
          ? 'EXPLORER · LEVEL 2 COMPLETE'
          : `EXPLORER · LEVEL 2 · ${isMoving ? 'WALKING' : 'IDLE'}`
        : puzzleComplete
          ? 'EXPLORER · LEVEL 1 COMPLETE'
          : `EXPLORER · ${isMoving ? 'WALKING' : 'IDLE'}`;
    const collectedCount = hasCollectionInventory ? levelThreeCollectedCrystals.size : activeDiscoveries.size;
    const count = `${collectedCount} / ${crystalTotal}`;
    const inventoryCounts = hasCollectionInventory
      ? getLevelThreeInventoryCounts()
      : { pink: 0, blue: 0, purple: 0, green: 0, gold: 0 };
    const rareCount = hasCollectionInventory ? getLevelThreeRareCount() : 0;
    const inventoryStatus = hasCollectionInventory
      ? `${inventoryCounts.pink}:${inventoryCounts.blue}:${inventoryCounts.purple}:${inventoryCounts.green}:${inventoryCounts.gold}:${rareCount}:${usedLevelThreeCrystals.size}:${usedLevelFourCrystals.size}:${usedLevelFiveCrystals.size}:${levelThreeScore}:${levelFourScore}:${levelFiveScore}:${levelThreeDiscoveredCrystals.size}:${activatedLevelThreeNodes.size}`
      : '';
    const mechanism = activeLevel === 4
      ? levelFourComplete
        ? 'LEVEL 4 · COMPLETED'
        : isLevelFourFinalGateOpen()
          ? 'FINAL CRYSTAL GATE · OPEN'
          : levelFourPuzzleComplete
            ? 'MASTER CRYSTAL · AWAKENED'
        : activatedLevelFourNodes.size < 4
          ? `CROWN ARC · ${activatedLevelFourNodes.size} / 4`
          : `ROOT ARC · ${activatedLevelFourNodes.size} / ${levelFourPantographNodes.length}`
      : activeLevel === 5
      ? levelFivePuzzleComplete
        ? 'MASTER GEODE · AWAKENED'
        : levelFiveChallengeFailed
          ? 'FINAL PANTOGRAPH · TIME UP'
          : `STAGE ${Math.min(3, Math.floor(activatedLevelFiveNodes.size / 4) + 1)} · ${levelFiveStageNames[Math.min(2, Math.floor(activatedLevelFiveNodes.size / 4))]}`
      : activeLevel === 3
      ? levelThreeComplete
        ? 'LEVEL 3 · COMPLETE'
        : levelThreePuzzleComplete
          ? 'PANTOGRAPH · COMPLETE'
          : `HIDDEN CHAMBERS · ${foundSecretCount} / ${levelThreeSecretEntrances.length} FOUND`
      : activeLevel === 2 && levelTwoComplete
        ? 'LEVEL 2 · COMPLETE'
        : nodesComplete
          ? activeLevel === 2 && openedBarrierCount === levelTwoBarriers.length
            ? 'FINAL GATE · READY'
            : 'PANTOGRAPH · CONNECTED'
          : activeNodesSet.size
            ? 'PANTOGRAPH · RESONATING'
            : 'PANTOGRAPH · DORMANT';
    const hint = activeLevel === 4
      ? getLevelFourProgressMessage()
      : activeLevel === 5
      ? getLevelFiveProgressMessage()
      : activeLevel === 3
      ? getLevelThreeProgressMessage()
      : activeLevel === 2
        ? levelTwoComplete
          ? 'Level 3 is unlocked. Continue to the Hidden Geode introduction.'
          : nodesComplete
            ? openedBarrierCount === levelTwoBarriers.length
              ? 'Reach the final gate and press E to complete Level 2.'
              : 'Open all four powered color switches to reach the final gate.'
            : `Activation order: ${nodeOrder}.`
        : nodesComplete
          ? 'All three nodes are connected. The exit gate is open.'
          : `Sequence: ${nodeOrder}.`;
    let topbarStatus = activeLevel === 4
      ? levelFourComplete
        ? 'LEVEL 5 UNLOCKED'
        : isLevelFourFinalGateOpen()
          ? 'FINAL CRYSTAL GATE OPEN'
          : levelFourPuzzleComplete
            ? 'MASTER CRYSTAL AWAKENED'
        : `MASTER NODES ${activeNodesSet.size}/${activeNodes.length}`
      : activeLevel === 5
      ? levelFivePuzzleComplete
        ? 'FINAL CHALLENGE COMPLETED'
        : levelFiveChallengeFailed
          ? 'TIME UP · RESET TO RETRY'
          : `STAGE ${Math.min(3, Math.floor(activatedLevelFiveNodes.size / 4) + 1)} · NODES ${activatedLevelFiveNodes.size}/12`
      : activeLevel === 3
      ? levelFourUnlocked ? 'LEVEL 4 UNLOCKED' : `HIDDEN AREAS ${foundSecretCount}/${levelThreeSecretEntrances.length}`
      : `NODES ${activeNodesSet.size}/${activeNodes.length} · CRYSTALS ${activeDiscoveries.size}/${crystalTotal}`;
    if (activeLevel === 2 && levelTwoComplete) {
      topbarStatus = 'LEVEL 3 UNLOCKED';
    } else if (activeLevel === 1 && levelThreeUnlocked) {
      topbarStatus = 'LEVEL 3 UNLOCKED';
    } else if (activeLevel === 2 && nodesComplete && openedBarrierCount === levelTwoBarriers.length) {
      topbarStatus = 'FINAL GATE READY';
    } else if (activeLevel === 3 && nearbyLevelThreeExitGate) {
      topbarStatus = levelThreePuzzleComplete ? 'FINAL GATE OPEN' : 'FINAL GATE SEALED';
    } else if (activeLevel === 4 && nearbyLevelFourExitGate) {
      topbarStatus = levelFourComplete ? 'LEVEL 5 UNLOCKED' : 'FINAL GATE NEARBY';
    } else if (activeLevel === 5 && nearbyLevelFiveExitGate) {
      topbarStatus = 'FINAL CRYSTAL GATE OPEN';
    } else if ((activeLevel === 1 || activeLevel === 2) && nodesComplete) {
      topbarStatus = 'PANTOGRAPH ONLINE';
    } else if (nearbyBarrierSwitch) {
      topbarStatus = 'BARRIER SWITCH NEARBY';
    } else if (nearbyLevelTwoExitGate) {
      topbarStatus = 'FINAL GATE NEARBY';
    } else if (nearbySecretEntrance) {
      topbarStatus = 'SECRET ENTRANCE NEARBY';
    } else if (activeLevel === 3 && nearbyLevelThreeObstacle) {
      topbarStatus = 'MOVING HAZARD NEARBY';
    } else if (nearbyNode) {
      topbarStatus = 'NODE NEARBY';
    } else if (nearbyCrystal) {
      topbarStatus = 'CRYSTAL NEARBY';
    }
    nodeCountRow.hidden = activeLevel === 5 && !levelFiveChallengeStarted;
    nodeCountLabel.textContent = activeLevel === 3
      ? 'PANTOGRAPH NODES'
      : activeLevel === 4 ? 'MASTER NODES' : activeLevel === 5 ? 'FINAL NODES' : 'NODES';
    nodeStatusList.hidden = activeLevel !== 2
      && activeLevel !== 3
      && activeLevel !== 4
      && (activeLevel !== 5 || !levelFiveChallengeStarted);
    barrierCountRow.hidden = activeLevel !== 2;
    barrierStatusList.hidden = activeLevel !== 2;
    secretCountRow.hidden = activeLevel !== 3;
    secretStatusList.hidden = activeLevel !== 3;
    secretCount.textContent = `${foundSecretCount} / ${levelThreeSecretEntrances.length}`;
    barrierCount.textContent = `${openedBarrierCount} / ${levelTwoBarriers.length}`;
    crystalCountLabel.textContent = activeLevel === 3
      ? 'COLLECTED'
      : activeLevel === 4 || activeLevel === 5 ? 'CRYSTALS FOUND' : 'CRYSTALS';
    collectionScoreLabel.textContent = activeLevel === 4
      ? 'LEVEL 4 SCORE'
      : activeLevel === 5 ? 'LEVEL 5 SCORE' : 'SCORE';
    attunedCrystalCountRow.hidden = !hasCollectionInventory;
    crystalInventory.hidden = !hasCollectionInventory;
    collectionScoreRow.hidden = !hasCollectionInventory;
    rareCrystalCountRow.hidden = !hasCollectionInventory;
    usedCrystalCountRow.hidden = !hasCollectionInventory;
    const levelFiveTimedChallenge = activeLevel === 5 && levelFiveChallengeStarted;
    levelFourTimerRow.hidden = !(activeLevel === 4 && levelFourChallengeStarted) && !levelFiveTimedChallenge;
    levelFourHighScoreRow.hidden = activeLevel !== 4 && !levelFiveTimedChallenge;
    pauseLevelFourButton.hidden = !(
      (activeLevel === 4 && levelFourChallengeStarted && !levelFourChallengeFinished)
      || (levelFiveTimedChallenge && !levelFiveChallengeFinished)
    );
    levelFourTimerRow.classList.toggle(
      'is-low-time',
      (activeLevel === 4 && levelFourTimeRemaining <= 30 && levelFourTimeRemaining > 0 && !levelFourChallengeFinished)
      || (levelFiveTimedChallenge && levelFiveTimeRemaining <= 30 && levelFiveTimeRemaining > 0 && !levelFiveChallengeFinished),
    );
    pauseLevelFourButton.textContent = gamePaused ? '▶ RESUME · P' : 'Ⅱ PAUSE · P';
    const timerValue = activeLevel === 5 ? levelFiveTimeRemaining : levelFourTimeRemaining;
    const timerText = formatLevelFourTime(timerValue);
    if (timerText !== lastLevelFourTimerText) {
      levelFourTimer.textContent = timerText;
      lastLevelFourTimerText = timerText;
    }
    levelFourTimerRow.setAttribute('aria-label', activeLevel === 5 ? 'Level 5 final challenge countdown' : 'Level 4 challenge countdown');
    levelFourTimerRow.setAttribute('aria-valuetext', `${timerText} remaining`);
    attunedCrystalCount.textContent = `${levelThreeDiscoveredCrystals.size} / ${crystalTotal}`;
    attunedCrystalCountLabel.textContent = activeLevel === 5 ? 'RESONANT' : 'ATTUNED';
    levelFourPuzzleDetails.hidden = activeLevel !== 4 || !gameActive;
    resetLevelFourPuzzleButton.hidden = activeLevel !== 4 || !gameActive || levelFourComplete;
    levelFivePuzzleDetails.hidden = activeLevel !== 5 || !gameActive;
    resetLevelFivePuzzleButton.hidden = activeLevel !== 5 || !gameActive;
    resetLevelFivePuzzleButton.textContent = levelFiveChallengeFailed
      ? '↻ RETRY FINAL CHALLENGE'
      : '↻ RESET FINAL CHALLENGE · REFUND SHARDS';
    if (activeLevel === 5) {
      const stageIndex = Math.min(2, Math.floor(activatedLevelFiveNodes.size / 4));
      levelFiveStageStatus.textContent = levelFivePuzzleComplete
        ? 'MASTER GEODE AWAKENED · GATE OPEN'
        : levelFiveChallengeFailed
          ? 'TIME EXPIRED · RESET TO RETRY'
          : `STAGE ${stageIndex + 1} / 3 · ${levelFiveStageNames[stageIndex]}`;
      levelFiveSequence.textContent = levelFiveStageSequences.join('\n');
      const nextNode = levelFivePantographNodes[activatedLevelFiveNodes.size];
      levelFiveRequirementStatus.textContent = levelFivePuzzleComplete
        ? `FINAL SCORE ${levelFiveScore} · TIME BONUS +${levelFiveTimeBonus} · BEST ${levelFiveHighScore}`
        : levelFiveChallengeFailed
          ? `ATTEMPT SCORE ${levelFiveScore} · PERSONAL BEST ${levelFiveHighScore}`
          : nextNode && nextNode.crystalType
            ? `NEXT: ${nextNode.name.toUpperCase()} · ${getLevelFourCrystalLabel(nextNode.crystalType).toUpperCase()} CRYSTAL · RARE SHARD BONUS`
            : nextNode ? `NEXT: ${nextNode.name.toUpperCase()} · APPROACH AND PRESS E` : 'FOLLOW THE GLOWING ENERGY LINKS';
    }
    usedCrystalCountLabel.textContent = activeLevel === 4
      ? 'LEVEL 4 CRYSTALS OFFERED'
      : activeLevel === 5 ? 'OFFERED TO PANTOGRAPHS' : 'USED IN PANTOGRAPH';
    usedCrystalCount.textContent = activeLevel === 4
      ? `${usedLevelFourCrystals.size} / ${levelFourPantographNodes.filter((node) => node.crystalType).length}`
      : activeLevel === 5
        ? `${usedLevelThreeCrystals.size + usedLevelFourCrystals.size + usedLevelFiveCrystals.size} / ${levelThreePantographNodes.length + levelFourPantographNodes.filter((node) => node.crystalType).length + levelFivePantographNodes.filter((node) => node.crystalType).length}`
        : `${usedLevelThreeCrystals.size} / ${levelThreePantographNodes.length}`;
    levelFourRequirementStatus.textContent = getLevelFourCrystalStatusText();
    levelTwoControlHint.hidden = activeLevel === 1;
    levelTwoControlHint.textContent = activeLevel === 3
      ? 'WASD / ARROWS MOVE · E COLLECT / ATTUNE'
      : activeLevel === 4
        ? 'WASD / ARROWS MOVE · E ATTUNE · P PAUSE'
        : activeLevel === 5 ? 'WASD / ARROWS MOVE · E ATTUNE · P PAUSE · RESET BUTTON' : 'WASD / ARROWS MOVE · E INTERACT';
    enterLevelTwoButton.hidden = activeLevel !== 1 || !levelTwoUnlocked;
    enterLevelThreeButton.hidden = activeLevel !== 2 || !levelThreeUnlocked;
    enterLevelFourButton.hidden = activeLevel !== 3 || !levelFourUnlocked;
    enterLevelFiveButton.hidden = activeLevel !== 4 || !levelFiveUnlocked;
    returnLevelOneButton.hidden = activeLevel === 1;
    returnLevelOneButton.textContent = activeLevel === 4
      ? 'RETURN TO LEVEL 3'
      : activeLevel === 5
        ? 'RETURN TO LEVEL 4'
        : activeLevel === 3 ? 'RETURN TO LEVEL 2' : 'RETURN TO LEVEL 1';
    const nodeStatusText = activeLevel === 4
      ? `${activeNodes.map((node) => `${node.id}:${activeNodesSet.has(node.id) ? '1' : '0'}`).join('|')}:${inventoryStatus}`
      : activeLevel === 5
        ? `${activeNodes.map((node) => `${node.id}:${activeNodesSet.has(node.id) ? '1' : '0'}`).join('|')}:${inventoryStatus}:${levelFiveChallengeFailed}:${levelFivePuzzleComplete}`
      : activeLevel === 3
      ? `${activeNodes.map((node) => `${node.id}:${activeNodesSet.has(node.id) ? '1' : '0'}`).join('|')}:${hasLevelThreePuzzleRequirements()}`
      : activeLevel === 2
        ? activeNodes.map((node) => `${node.id}:${activeNodesSet.has(node.id) ? '1' : '0'}`).join('|')
        : '';
    if (levelChanged || nodeStatusText !== lastNodeStatusText) {
      nodeStatusList.setAttribute(
        'aria-label',
        activeLevel === 5
          ? 'Level 5 final pantograph node statuses'
          : activeLevel === 4
            ? 'Level 4 advanced pantograph node statuses'
            : activeLevel === 3 ? 'Level 3 ordered pantograph node statuses' : 'Level 2 pantograph node statuses',
      );
      nodeStatusList.replaceChildren(...(activeLevel === 2 || activeLevel === 3 || activeLevel === 4 || activeLevel === 5
        ? activeNodes.map((node, index) => {
          const item = document.createElement('span');
          const isActive = activeNodesSet.has(node.id);
          const isReady = activeLevel === 3
            ? !isActive && index === activeNodesSet.size && hasLevelThreePuzzleRequirements()
            : activeLevel === 4
              ? !isActive
                && index === activeNodesSet.size
                && (!node.crystalType || Boolean(getAvailableLevelThreeCrystal(node.crystalType)))
              : activeLevel === 5
                ? !isActive
                  && index === activeNodesSet.size
                  && (!node.crystalType || Boolean(getAvailableLevelThreeCrystal(node.crystalType)))
              : false;
          const typeLabel = activeLevel === 3
            ? ` · ${levelThreeCollectionTypes.find((type) => type.id === node.crystalType).label}`
            : activeLevel === 4 && node.crystalType
              ? ` · ${getLevelFourCrystalLabel(node.crystalType)}`
              : activeLevel === 5 && node.crystalType
                ? ` · ${getLevelFourCrystalLabel(node.crystalType)}`
              : '';
          const missingType = (activeLevel === 4 || activeLevel === 5)
            && !isActive
            && index === activeNodesSet.size
            && node.crystalType
            && !getAvailableLevelThreeCrystal(node.crystalType);
          item.className = `node-status-item${isActive ? ' is-active' : ''}`;
          item.style.setProperty('--node-color', node.colors.main);
          item.textContent = `${String(index + 1).padStart(2, '0')} ${node.name}${typeLabel} · ${isActive ? 'ACTIVE' : missingType ? `NEEDS ${getLevelFourCrystalLabel(node.crystalType).toUpperCase()}` : isReady ? 'READY' : activeLevel === 3 ? 'WAITING' : activeLevel === 4 || activeLevel === 5 ? 'LOCKED' : 'DORMANT'}`;
          return item;
        })
        : []));
      lastNodeStatusText = nodeStatusText;
    }
    const barrierStatusText = activeLevel === 2
      ? levelTwoBarriers.map((barrier) => {
        const state = openedLevelTwoBarriers.has(barrier.id)
          ? 'open'
          : isLevelTwoBarrierPowered(barrier) ? 'active' : 'dormant';
        return `${barrier.id}:${state}`;
      }).join('|')
      : '';
    if (levelChanged || barrierStatusText !== lastBarrierStatusText) {
      barrierStatusList.replaceChildren(...(activeLevel === 2
        ? levelTwoBarriers.map((barrier) => {
          const item = document.createElement('span');
          const opened = openedLevelTwoBarriers.has(barrier.id);
          const powered = isLevelTwoBarrierPowered(barrier);
          item.className = `barrier-status-item${opened ? ' is-open' : powered ? ' is-active' : ''}`;
          item.style.setProperty('--barrier-color', barrier.colors.main);
          item.textContent = `${barrier.name} · ${opened ? 'OPEN' : powered ? 'ACTIVE' : 'DORMANT'}`;
          return item;
        })
        : []));
      lastBarrierStatusText = barrierStatusText;
    }
    const secretStatusText = activeLevel === 3
      ? levelThreeSecretEntrances.map((entrance) => `${entrance.id}:${discoveredLevelThreeSecrets.has(entrance.id) ? '1' : '0'}`).join('|')
      : '';
    if (levelChanged || secretStatusText !== lastSecretStatusText) {
      secretStatusList.replaceChildren(...(activeLevel === 3
        ? levelThreeSecretEntrances.map((entrance) => {
          const found = discoveredLevelThreeSecrets.has(entrance.id);
          const item = document.createElement('span');
          item.className = `secret-status-item${found ? ' is-found' : ''}`;
          item.style.setProperty('--secret-color', entrance.colors.main);
          item.textContent = `${entrance.name} · ${found ? 'FOUND' : 'HIDDEN'}`;
          return item;
        })
        : []));
      lastSecretStatusText = secretStatusText;
    }
    if (levelChanged) {
      const levelDetails = {
        1: {
          name: 'CRYSTAL BEGINNING',
          eyebrow: ' THE CAVERN AWAKENS',
          title: ['A new world', 'takes ', 'shape.'],
          copy: 'Activate the nodes in order: Sapphire, Amethyst, then Jade. Approach each crystal and press E.',
          chapter: 'THE FIRST LIGHT',
          aria: 'An animated underground crystal cavern with a pantograph mechanism',
        },
        2: {
          name: 'CRYSTAL CHALLENGE',
          eyebrow: ' THE CRYSTAL CHALLENGE',
          title: ['Crystal', 'cave ', 'awakens.'],
          copy: 'Activate all five nodes in order, open the four matching color barriers, avoid the cave crystals, then reach the final gate and press E.',
          chapter: 'THE CRYSTAL CHALLENGE',
          aria: 'An animated cavern with crystal obstacles, a five-node pantograph, colored energy barriers, and a final exit gate',
        },
        3: {
          name: 'HIDDEN GEODE',
          eyebrow: ' THE HIDDEN GEODE',
          title: ['Hidden', 'geode ', 'awaits.'],
          copy: 'Find all three hidden chambers, collect one crystal of each color, then awaken the final pantograph to open the exit.',
          chapter: 'THE HIDDEN GEODE',
          aria: 'A mysterious branching cave with moving crystal platforms, swinging geodes, energy barriers, and hidden chambers',
        },
        4: {
          name: 'CRYSTAL MASTER',
          eyebrow: ' THE CRYSTAL MASTER VAULT',
          title: ['Crystal', 'master ', 'awaits.'],
          copy: 'Complete the Crown Arc and Root Arc before time runs out. Offer pink, blue, purple, and gold crystals at marked nodes, then reach the awakened Crystal Gate and press E to finish Level 4.',
          chapter: 'THE MASTER VAULT',
          aria: 'An advanced underground crystal vault with an eight-node pantograph, a master crystal, final crystal gate, ancient doors, and elevated cave paths',
        },
        5: {
          name: 'GEODE FINAL CHALLENGE',
          eyebrow: ' THE FINAL GEODE CAVE',
          title: ['The final', 'geode ', 'awaits.'],
          copy: 'Activate all twelve nodes in three ordered stages before the five-minute timer expires. Offer gold and purple crystals at the marked nodes; rare shards earn bonus points.',
          chapter: 'THE LAST LIGHT BELOW',
          aria: 'A vast final geode cave with a timed twelve-node pantograph, branching crystal-lit paths, ancient arches, and a colossal multicolored geode',
        },
      }[activeLevel];
      footerLevelName.textContent = levelDetails.name;
      arrivalEyebrow.lastChild.textContent = levelDetails.eyebrow;
      arrivalTitleLead.textContent = levelDetails.title[0];
      arrivalTitlePrefix.textContent = levelDetails.title[1];
      arrivalTitleTail.textContent = levelDetails.title[2];
      arrivalCopy.textContent = levelDetails.copy;
      panelLevelNumber.textContent = `LEVEL ${activeLevel}`;
      panelLevelName.textContent = levelDetails.name;
      chapterNumber.textContent = String(activeLevel).padStart(2, '0');
      chapterName.textContent = levelDetails.chapter;
      restartButton.textContent = activeLevel === 1
        ? '↻ RESTART EXPEDITION'
        : `↻ RESTART LEVEL ${activeLevel}`;
      canvas.setAttribute('aria-label', levelDetails.aria);
      lastActiveLevel = activeLevel;
    }
    if (status !== lastPlayerStatus) {
      playerStatus.textContent = status;
      lastPlayerStatus = status;
    }
    if (mechanism !== lastMechanismStatus) {
      mechanismStatus.textContent = mechanism;
      lastMechanismStatus = mechanism;
    }
    if (nodes !== lastNodeCount) {
      nodeCount.textContent = nodes;
      lastNodeCount = nodes;
    }
    if (hint !== lastMechanismHint) {
      mechanismHint.textContent = hint;
      lastMechanismHint = hint;
    }
    if (count !== lastCrystalCount) {
      crystalCount.textContent = count;
      lastCrystalCount = count;
    }
    if (levelChanged || inventoryStatus !== lastCollectionInventory) {
      Object.keys(inventoryTypeCounts).forEach((type) => {
        inventoryTypeCounts[type].textContent = String(inventoryCounts[type]);
      });
      collectionScore.textContent = String(
        activeLevel === 4
          ? levelFourScore
          : activeLevel === 5 ? levelFiveScore : levelThreeScore,
      );
      rareCrystalCount.textContent = String(rareCount);
      lastCollectionInventory = inventoryStatus;
    }
    const activeHighScore = activeLevel === 5 ? levelFiveHighScore : levelFourHighScore;
    if (activeHighScore !== lastLevelFourHighScore || levelChanged) {
      levelFourHighScoreLabel.textContent = String(activeHighScore);
      levelFourHighScoreName.textContent = activeLevel === 5 ? 'LEVEL 5 BEST' : 'LEVEL 4 BEST';
      lastLevelFourHighScore = activeHighScore;
    }
    if (interactionMessage !== lastInteractionMessage) {
      interactionMessageLabel.textContent = interactionMessage;
      lastInteractionMessage = interactionMessage;
    }
    if (topbarStatus !== lastTopbarStatus) {
      statusLabel.textContent = topbarStatus;
      lastTopbarStatus = topbarStatus;
    }
  }

  function drawExplorer(time) {
    if (!gameActive) return;
    const moving = Math.hypot(player.vx, player.vy) > 24;
    const stride = moving ? Math.sin(time * 13) * 5 : 0;
    const bob = moving ? Math.abs(Math.sin(time * 13)) * 2.2 : Math.sin(time * 2.6) * 1.8;

    context.beginPath();
    context.ellipse(player.x, player.y - 1, 21, 7, 0, 0, Math.PI * 2);
    context.fillStyle = 'rgba(2, 6, 11, 0.62)';
    context.fill();

    context.save();
    context.translate(player.x, player.y - bob);
    context.scale(player.facing, 1);

    const lanternGlow = context.createRadialGradient(25, -48, 1, 25, -48, 49);
    lanternGlow.addColorStop(0, 'rgba(255, 220, 133, 0.35)');
    lanternGlow.addColorStop(1, 'rgba(255, 205, 115, 0)');
    context.fillStyle = lanternGlow;
    context.fillRect(-28, -101, 102, 102);

    context.strokeStyle = '#30364b';
    context.lineWidth = 8;
    context.lineCap = 'round';
    context.beginPath();
    context.moveTo(-7, -27);
    context.lineTo(-8 + stride, -10);
    context.moveTo(7, -27);
    context.lineTo(8 - stride, -10);
    context.stroke();
    context.strokeStyle = '#a8d7cb';
    context.lineWidth = 5;
    context.beginPath();
    context.moveTo(-8 + stride, -10);
    context.lineTo(-12 + stride, -5);
    context.moveTo(8 - stride, -10);
    context.lineTo(12 - stride, -5);
    context.stroke();

    polygon([[-15, -66], [-23, -38], [-13, -25], [2, -34], [17, -25], [23, -39], [13, -68]], '#34415a', '#8ed8ca', 1.4);
    polygon([[-14, -64], [-18, -38], [-8, -31], [-3, -60]], '#4e5974');
    polygon([[-6, -63], [14, -67], [17, -42], [6, -29], [-7, -36]], '#9a624f', '#edbd87', 1.2);
    polygon([[-9, -61], [2, -49], [12, -62], [16, -43], [7, -34], [-8, -39]], '#b77758');

    context.strokeStyle = '#c99a72';
    context.lineWidth = 5;
    context.beginPath();
    context.moveTo(-12, -59);
    context.lineTo(-19, -46 + stride * 0.35);
    context.moveTo(13, -59);
    context.lineTo(19, -48 - stride * 0.35);
    context.stroke();

    context.fillStyle = '#342d50';
    context.beginPath();
    context.ellipse(0, -80, 19, 21, 0, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = '#e7b989';
    context.beginPath();
    context.ellipse(4, -78, 11, 13, 0, 0, Math.PI * 2);
    context.fill();
    polygon([[-18, -83], [-15, -97], [-3, -105], [11, -101], [19, -86], [9, -91], [2, -86], [-4, -92]], '#50436c', '#b9a2d4', 1);
    context.fillStyle = '#4d3442';
    context.beginPath();
    context.arc(9, -80, 1.5, 0, Math.PI * 2);
    context.fill();

    context.strokeStyle = '#e5c27b';
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(20, -54);
    context.lineTo(25, -48);
    context.stroke();
    context.fillStyle = '#e5c27b';
    context.fillRect(20, -48, 11, 14);
    context.fillStyle = '#fff2bf';
    context.fillRect(22, -45, 7, 8);
    context.strokeStyle = '#fff0bd';
    context.lineWidth = 1;
    context.strokeRect(20, -48, 11, 14);

    context.restore();

    if (nearbyBarrierSwitch || nearbyLevelTwoExitGate || nearbyLevelThreeExitGate || nearbyLevelFiveExitGate || nearbySecretEntrance || nearbyNode || nearbyCrystal) {
      const prompt = nearbyBarrierSwitch
        ? isLevelTwoBarrierPowered(nearbyBarrierSwitch)
          ? openedLevelTwoBarriers.has(nearbyBarrierSwitch.id)
            ? 'PATH OPEN'
            : `E - OPEN ${nearbyBarrierSwitch.name.toUpperCase()}`
          : `POWER ${nearbyBarrierSwitch.nodeName.toUpperCase()} FIRST`
        : nearbyLevelTwoExitGate
          ? levelTwoComplete
            ? 'LEVEL 2 COMPLETE'
            : levelTwoPuzzleComplete && openedLevelTwoBarriers.size === levelTwoBarriers.length
              ? 'E - OPEN FINAL GATE'
              : 'OPEN ALL PATHS FIRST'
          : nearbyLevelThreeExitGate
            ? levelThreeComplete
              ? 'LEVEL 4 UNLOCKED'
              : levelThreePuzzleComplete
                ? 'E - COMPLETE LEVEL 3'
                : 'ACTIVATE FIVE NODES FIRST'
            : nearbyLevelFiveExitGate
              ? 'E - FINAL CHALLENGE COMPLETE'
            : nearbySecretEntrance
            ? discoveredLevelThreeSecrets.has(nearbySecretEntrance.id)
              ? 'PASSAGE OPEN'
              : `E - REVEAL ${nearbySecretEntrance.name.toUpperCase()}`
            : nearbyNode
              ? getActiveNodeSet().has(nearbyNode.id)
                ? 'NODE ACTIVE'
                : activeLevel === 3
                  ? `E - OFFER ${nearbyNode.crystalType.toUpperCase()}`
                  : activeLevel === 4
                    ? getLevelFourPrompt(nearbyNode)
                    : activeLevel === 5
                      ? getLevelFivePrompt(nearbyNode)
                      : activeLevel === 2 ? 'E - ACTIVATE CRYSTAL' : 'E  ACTIVATE NODE'
              : activeLevel === 3
                ? `E - COLLECT ${nearbyCrystal.rare ? 'RARE ' : ''}${nearbyCrystal.name.toUpperCase()}`
                : 'E  ATTUNE TO CRYSTAL';
      const promptWidth = Math.max(166, prompt.length * 6.2 + 20);
      context.fillStyle = 'rgba(7, 13, 20, 0.88)';
      context.fillRect(player.x - promptWidth / 2, player.y - 128, promptWidth, 25);
      context.strokeStyle = nearbyLevelFiveExitGate
        ? levelFivePalette.gold.light
        : nearbyLevelThreeExitGate
        ? levelThreePuzzleComplete ? '#aef7ff' : '#9d84be'
        : nearbySecretEntrance
          ? nearbySecretEntrance.colors.main
          : (activeLevel === 3 || activeLevel === 4 || activeLevel === 5) && nearbyNode
            ? nearbyNode.colors.main
            : activeLevel === 3 && nearbyCrystal
              ? nearbyCrystal.colors.main
              : 'rgba(164, 243, 208, 0.6)';
      context.lineWidth = 1;
      context.strokeRect(player.x - promptWidth / 2, player.y - 128, promptWidth, 25);
      context.fillStyle = '#c6ffe7';
      context.font = '10px Consolas, monospace';
      context.textAlign = 'center';
      context.fillText(prompt, player.x, player.y - 112);
      context.textAlign = 'start';
    }
  }

  function drawInteractionEffects(time) {
    interactionEffects.forEach((effect) => {
      const duration = effect.rare ? 1.7 : 1.15;
      const progress = (time - effect.start) / duration;
      const alpha = 1 - progress;
      context.save();
      context.globalAlpha = alpha;
      context.strokeStyle = effect.color;
      context.shadowColor = effect.color;
      context.shadowBlur = effect.rare ? 25 : 16;
      context.lineWidth = effect.rare ? 3 : 2;
      context.beginPath();
      context.arc(effect.x, effect.y, 13 + progress * (effect.rare ? 82 : 58), 0, Math.PI * 2);
      context.stroke();
      const particleCount = effect.rare ? 18 : 12;
      for (let index = 0; index < particleCount; index += 1) {
        const angle = (index / particleCount) * Math.PI * 2;
        const distance = 20 + progress * (effect.rare ? 74 : 52);
        const x = effect.x + Math.cos(angle) * distance;
        const y = effect.y + Math.sin(angle) * distance;
        context.beginPath();
        context.moveTo(x, y - 3);
        context.lineTo(x, y + 3);
        context.moveTo(x - 3, y);
        context.lineTo(x + 3, y);
        context.stroke();
      }
      if (effect.rare) {
        context.fillStyle = effect.color;
        context.font = 'bold 9px Consolas, monospace';
        context.textAlign = 'center';
        context.fillText(`RARE +${effect.points}`, effect.x, effect.y - 22 - progress * 28);
      }
      context.restore();
    });
  }

  function interactWithLevelTwoNode(node) {
    if (levelTwoPuzzleComplete) {
      interactionMessage = getLevelTwoProgressMessage();
      messageUntil = elapsed + 3.5;
      announcement.textContent = interactionMessage;
      updateHud(Math.hypot(player.vx, player.vy) > 24);
      return;
    }

    const expectedNode = levelTwoPantographNodes[activatedLevelTwoNodes.size];
    if (node.id !== expectedNode.id) {
      interactionEffects.push({
        x: node.x,
        y: node.y,
        start: elapsed,
        color: '#ff718d',
      });
      interactionMessage = `Out of sequence. Activate ${expectedNode.name} first.`;
      messageUntil = elapsed + 3.5;
      announcement.textContent = interactionMessage;
      playErrorSound();
      updateHud(Math.hypot(player.vx, player.vy) > 24);
      return;
    }

    activatedLevelTwoNodes.add(node.id);
    interactionEffects.push({
      x: node.x,
      y: node.y,
      start: elapsed,
      color: node.colors.light,
    });
    if (activatedLevelTwoNodes.size === levelTwoPantographNodes.length) {
      levelTwoPuzzleComplete = true;
      interactionMessage = 'Pantograph connected! Matching color switches can now open the barriers.';
      announcement.textContent = interactionMessage;
      playVictorySound();
    } else {
      interactionMessage = `${node.name} connected. ${activatedLevelTwoNodes.size} of ${levelTwoPantographNodes.length} nodes active.`;
      announcement.textContent = interactionMessage;
      playActivationSound();
    }
    messageUntil = elapsed + 3.5;
    saveProgress();
    updateHud(Math.hypot(player.vx, player.vy) > 24);
  }

  function interactWithLevelTwoBarrierSwitch(barrier) {
    if (openedLevelTwoBarriers.has(barrier.id)) {
      interactionMessage = `${barrier.name} barrier is already deactivated. The path is clear.`;
      messageUntil = elapsed + 3.5;
      announcement.textContent = interactionMessage;
      updateHud(Math.hypot(player.vx, player.vy) > 24);
      return;
    }

    if (!isLevelTwoBarrierPowered(barrier)) {
      interactionEffects.push({
        x: barrier.switchX,
        y: barrier.switchY,
        start: elapsed,
        color: '#ff718d',
      });
      interactionMessage = `Power the ${barrier.name} switch by activating the ${barrier.nodeName} node first.`;
      messageUntil = elapsed + 3.5;
      announcement.textContent = interactionMessage;
      playErrorSound();
      updateHud(Math.hypot(player.vx, player.vy) > 24);
      return;
    }

    openedLevelTwoBarriers.add(barrier.id);
    interactionEffects.push({
      x: barrier.switchX,
      y: barrier.switchY,
      start: elapsed,
      color: barrier.colors.light,
    });
    interactionMessage = `${barrier.name} barrier deactivated. The ${barrier.name.toLowerCase()} path is open.`;
    messageUntil = elapsed + 3.5;
    announcement.textContent = interactionMessage;
    playActivationSound();
    updateHud(Math.hypot(player.vx, player.vy) > 24);
    saveProgress();
  }

  function interactWithLevelTwoExitGate() {
    if (!levelTwoPuzzleComplete || openedLevelTwoBarriers.size !== levelTwoBarriers.length) {
      interactionMessage = getLevelTwoExitMessage();
      messageUntil = elapsed + 4;
      announcement.textContent = interactionMessage;
      playErrorSound();
      updateHud(Math.hypot(player.vx, player.vy) > 24);
      return;
    }

    levelTwoComplete = true;
    levelThreeUnlocked = true;
    victoryVisible = true;
    pressedKeys.clear();
    messageUntil = elapsed + 4;
    arrivalScreen.hidden = true;
    levelTwoVictoryScreen.hidden = false;
    interactionMessage = 'The final gate opens. Level 2 completed; Level 3 is unlocked.';
    announcement.textContent = 'Level 2 completed. The final crystal gate is open and Level 3 is unlocked.';
    playVictorySound();
    saveProgress();
    updateHud(false);
    continueToLevelThreeButton.focus();
  }

  function showLevelThreeNodeError(node) {
    interactionEffects.push({
      x: node.x,
      y: node.y,
      start: elapsed,
      color: '#ff718d',
    });
    playErrorSound();
  }

  function interactWithLevelFiveNode(node) {
    if (levelFiveChallengeFailed) {
      interactionMessage = 'Time expired. Reset the final challenge to activate the master pantograph.';
    } else if (levelFivePuzzleComplete || levelFiveChallengeFinished) {
      interactionMessage = 'The master geode is awake. The northern crystal gate is open.';
    } else if (activatedLevelFiveNodes.has(node.id)) {
      interactionMessage = `${node.name} is already resonating. ${getLevelFiveProgressMessage()}`;
    } else {
      const expectedNode = levelFivePantographNodes[activatedLevelFiveNodes.size];
      if (!expectedNode || node.id !== expectedNode.id) {
        interactionMessage = `Out of sequence. Activate ${expectedNode ? expectedNode.name : 'the master heart'} next.`;
        interactionEffects.push({
          x: node.x,
          y: node.y,
          start: elapsed,
          color: '#ff718d',
        });
        playErrorSound();
      } else {
        const crystal = node.crystalType
          ? getAvailableLevelThreeCrystal(node.crystalType, false, true)
          : null;
        if (node.crystalType && !crystal) {
          interactionMessage = `The ${getLevelFourCrystalLabel(node.crystalType)} crystal is missing. Return to Level 3 to collect another.`;
          interactionEffects.push({
            x: node.x,
            y: node.y,
            start: elapsed,
            color: '#ff718d',
          });
          playErrorSound();
        } else {
          if (crystal) {
            usedLevelFiveCrystals.add(crystal.id);
            levelFivePuzzleCrystalUsage.set(node.id, crystal.id);
          }
          const rewards = [];
          let points = 0;
          if (!rewardedLevelFiveNodes.has(node.id)) {
            rewardedLevelFiveNodes.add(node.id);
            points += levelFiveNodePoints;
            rewards.push(`NODE +${levelFiveNodePoints}`);
            if (activatedLevelFiveNodes.size > 0) {
              points += levelFiveConnectionPoints;
              rewards.push(`LINK +${levelFiveConnectionPoints}`);
            }
          }
          if (crystal && crystal.rare && !rewardedLevelFiveRareCrystals.has(crystal.id)) {
            rewardedLevelFiveRareCrystals.add(crystal.id);
            points += levelFiveRareCrystalPoints;
            rewards.push(`RARE +${levelFiveRareCrystalPoints}`);
          }
          activatedLevelFiveNodes.add(node.id);
          interactionEffects.push({
            x: node.x,
            y: node.y,
            start: elapsed,
            color: node.colors.light,
            rare: crystal && crystal.rare === true,
            points: crystal && crystal.rare ? levelFiveRareCrystalPoints : 0,
          });
          if (activatedLevelFiveNodes.size % 4 === 0) {
            const stageIndex = Math.floor(activatedLevelFiveNodes.size / 4) - 1;
            if (!rewardedLevelFiveStages.has(stageIndex)) {
              rewardedLevelFiveStages.add(stageIndex);
              points += levelFiveStagePoints;
              rewards.push(`STAGE +${levelFiveStagePoints}`);
            }
          }
          awardLevelFivePoints(points, rewards.join(' · '));
          if (activatedLevelFiveNodes.size === levelFivePantographNodes.length) {
            completeLevelFiveChallenge();
            return;
          }
          const completedStage = activatedLevelFiveNodes.size % 4 === 0;
          interactionMessage = completedStage
            ? `${levelFiveStageNames[Math.floor(activatedLevelFiveNodes.size / 4) - 1]} aligned. ${getLevelFiveProgressMessage()}`
            : `${node.name} connected. ${activatedLevelFiveNodes.size} of ${levelFivePantographNodes.length} nodes aligned.`;
          playActivationSound();
          playEnergyFlowSound();
        }
      }
    }

    messageUntil = elapsed + 5;
    announcement.textContent = interactionMessage;
    saveProgress();
    updateHud(Math.hypot(player.vx, player.vy) > 24);
  }

  function interactWithLevelFiveExitGate() {
    if (!nearbyLevelFiveExitGate || !levelFivePuzzleComplete) return;
    interactionMessage = 'FINAL CHALLENGE COMPLETED! The master geode gate is open; the next chapter awaits.';
    announcement.textContent = interactionMessage;
    messageUntil = elapsed + 6;
    interactionEffects.push({
      x: levelFiveExitGate.x,
      y: levelFiveExitGate.y,
      start: elapsed,
      color: levelFivePalette.gold.light,
    });
    playActivationSound();
    updateHud(false);
  }

  function interactWithLevelThreeNode(node) {
    if (levelThreeComplete) {
      interactionMessage = 'The final geode is awake. Level 4 is unlocked.';
    } else if (activatedLevelThreeNodes.size >= levelThreePantographNodes.length) {
      levelThreePuzzleComplete = true;
      interactionMessage = 'All five nodes resonate. Reach the final exit gate and press E.';
    } else if (activatedLevelThreeNodes.has(node.id)) {
      interactionMessage = `${node.name} node is already resonating. Continue the sequence.`;
    } else if (discoveredLevelThreeSecrets.size !== levelThreeSecretEntrances.length) {
      interactionMessage = `The final geode is veiled. Discover all ${levelThreeSecretEntrances.length} hidden chambers first.`;
      showLevelThreeNodeError(node);
    } else if (!hasLevelThreePuzzleRequirements()) {
      interactionMessage = getLevelThreeProgressMessage();
      showLevelThreeNodeError(node);
    } else {
      const expectedNode = levelThreePantographNodes[activatedLevelThreeNodes.size];
      if (node.id !== expectedNode.id) {
        const type = levelThreeCollectionTypes.find((item) => item.id === expectedNode.crystalType);
        interactionMessage = `Out of sequence. Offer a ${type.label} crystal at the ${expectedNode.name} node first.`;
        showLevelThreeNodeError(node);
      } else {
        const crystal = getAvailableLevelThreeCrystal(node.crystalType);
        if (!crystal) {
          interactionMessage = `The ${node.name} node needs an unused ${node.crystalType} crystal.`;
          showLevelThreeNodeError(node);
        } else {
          usedLevelThreeCrystals.add(crystal.id);
          levelThreePuzzleCrystalUsage.set(node.id, crystal.id);
          activatedLevelThreeNodes.add(node.id);
          interactionEffects.push({
            x: node.x,
            y: node.y,
            start: elapsed,
            color: node.colors.light,
          });
          if (activatedLevelThreeNodes.size === levelThreePantographNodes.length) {
            levelThreePuzzleComplete = true;
            interactionEffects.push({
              x: levelThreeFinalGeode.x,
              y: levelThreeFinalGeode.y,
              start: elapsed,
              color: levelThreePalette.cyan.light,
            });
            interactionMessage = 'The five links converge! The giant geode is awake; reach the final gate and press E.';
            playCentralCrystalSound();
          } else {
            interactionMessage = `${node.name} node attuned with ${crystal.name}. ${activatedLevelThreeNodes.size} of ${levelThreePantographNodes.length} links complete.`;
            playActivationSound();
            playEnergyFlowSound();
          }
        }
      }
    }

    messageUntil = elapsed + 4;
    announcement.textContent = interactionMessage;
    saveProgress();
    updateHud(Math.hypot(player.vx, player.vy) > 24);
  }

  function interactWithLevelFourNode(node) {
    if (levelFourComplete) {
      interactionMessage = 'Level 4 is complete. The Crystal Master pattern remains preserved.';
    } else if (levelFourChallengeFailed) {
      interactionMessage = 'The timer expired. Retry the challenge to activate the Master Pantograph.';
    } else if (levelFourChallengeFinished || levelFourPuzzleComplete) {
      interactionMessage = 'Master crystal awakened. The Crystal Master pattern is complete.';
    } else if (activatedLevelFourNodes.has(node.id)) {
      interactionMessage = `${node.name} is already resonating. ${getLevelFourProgressMessage()}`;
    } else {
      const expectedNode = levelFourPantographNodes[activatedLevelFourNodes.size];
      if (!expectedNode || node.id !== expectedNode.id) {
        interactionMessage = `Out of sequence. Activate ${expectedNode ? expectedNode.name : 'the master crystal'} next.`;
        interactionEffects.push({
          x: node.x,
          y: node.y,
          start: elapsed,
          color: '#ff718d',
        });
        playErrorSound();
      } else {
        const crystal = node.crystalType ? getAvailableLevelThreeCrystal(node.crystalType) : null;
        if (node.crystalType && !crystal) {
          interactionMessage = `The ${getLevelFourCrystalLabel(node.crystalType)} crystal is missing. Return to Level 3 to collect it.`;
          interactionEffects.push({
            x: node.x,
            y: node.y,
            start: elapsed,
            color: '#ff718d',
          });
          playErrorSound();
        } else {
          if (crystal) {
            usedLevelFourCrystals.add(crystal.id);
            levelFourPuzzleCrystalUsage.set(node.id, crystal.id);
          }
          const rewards = [];
          let points = 0;
          if (!rewardedLevelFourNodes.has(node.id)) {
            rewardedLevelFourNodes.add(node.id);
            points += levelFourNodePoints;
            rewards.push(`NODE +${levelFourNodePoints}`);
            if (activatedLevelFourNodes.size > 0) {
              points += levelFourConnectionPoints;
              rewards.push(`LINK +${levelFourConnectionPoints}`);
            }
          }
          if (crystal && crystal.rare && !rewardedLevelFourRareCrystals.has(crystal.id)) {
            rewardedLevelFourRareCrystals.add(crystal.id);
            points += levelFourRareCrystalPoints;
            rewards.push(`RARE +${levelFourRareCrystalPoints}`);
          }
          activatedLevelFourNodes.add(node.id);
          interactionEffects.push({
            x: node.x,
            y: node.y,
            start: elapsed,
            color: node.colors.light,
          });
          awardLevelFourPoints(points, rewards.join(' · '));
          if (activatedLevelFourNodes.size === levelFourPantographNodes.length) {
            interactionEffects.push({
              x: levelFourMasterCrystal.x,
              y: levelFourMasterCrystal.y,
              start: elapsed,
              color: levelFourPalette.white.light,
              rare: true,
            });
            completeLevelFourChallenge();
            return;
          } else if (activatedLevelFourNodes.size === 4) {
            interactionMessage = 'Crown Arc aligned. The Root Arc is unlocked; continue the sequence.';
            playActivationSound();
            playEnergyFlowSound();
          } else {
            interactionMessage = `${node.name} resonating. ${activatedLevelFourNodes.size} of ${levelFourPantographNodes.length} nodes aligned.`;
            playActivationSound();
            playEnergyFlowSound();
          }
        }
      }
    }

    messageUntil = elapsed + 4;
    announcement.textContent = interactionMessage;
    saveProgress();
    updateHud(Math.hypot(player.vx, player.vy) > 24);
  }

  function interactWithLevelFourExitGate() {
    if (!nearbyLevelFourExitGate) return;
    completeLevelFour();
  }

  function resetLevelFourPuzzle() {
    if (activeLevel !== 4 || !gameActive || levelFourComplete) return;
    if (!levelFourChallengeStarted) {
      interactionMessage = 'The Master Pantograph is already clear.';
      messageUntil = elapsed + 3;
      updateHud(false);
      return;
    }
    restartLevelFourChallenge();
  }

  function interactWithLevelThreeExitGate() {
    if (levelThreeComplete) {
      interactionMessage = 'Level 3 is complete. Level 4 is unlocked; continue exploring the Hidden Geode.';
      messageUntil = elapsed + 4;
      announcement.textContent = interactionMessage;
      updateHud(false);
      return;
    }
    if (!levelThreePuzzleComplete) {
      interactionMessage = getLevelThreeProgressMessage();
      messageUntil = elapsed + 4;
      announcement.textContent = interactionMessage;
      interactionEffects.push({
        x: levelThreeExitGate.x,
        y: levelThreeExitGate.y,
        start: elapsed,
        color: '#ff9cbe',
      });
      playErrorSound();
      updateHud(Math.hypot(player.vx, player.vy) > 24);
      return;
    }

    levelThreeComplete = true;
    levelFourUnlocked = true;
    victoryVisible = true;
    pressedKeys.clear();
    levelThreeCompletionStatus.textContent = `FINAL SCORE ${levelThreeScore} · CRYSTALS ${levelThreeCollectedCrystals.size} / ${levelThreeCrystalClusters.length + levelThreeHiddenCrystalClusters.length} · RARE ${getLevelThreeRareCount()}`;
    arrivalScreen.hidden = true;
    levelThreeVictoryScreen.hidden = false;
    interactionMessage = 'Level 3 completed. The Hidden Geode is restored and Level 4 is unlocked.';
    announcement.textContent = interactionMessage;
    messageUntil = elapsed + 4;
    playVictorySound();
    saveProgress();
    updateHud(false);
    continueAfterLevelThreeButton.focus();
  }

  function interactWithLevelThreeSecretEntrance(entrance) {
    const alreadyFound = discoveredLevelThreeSecrets.has(entrance.id);
    if (!alreadyFound) {
      discoveredLevelThreeSecrets.add(entrance.id);
      interactionEffects.push({
        x: entrance.x,
        y: entrance.y - 20,
        start: elapsed,
        color: entrance.colors.light,
      });
      interactionMessage = `Hidden chamber discovered: ${entrance.name}. Its geodes are revealed.`;
      playActivationSound();
      saveProgress();
    } else {
      interactionMessage = `${entrance.name} is already open. Explore the hidden geode chamber.`;
    }
    messageUntil = elapsed + 4;
    announcement.textContent = interactionMessage;
    updateHud(Math.hypot(player.vx, player.vy) > 24);
  }

  function interactWithLevelThreeCrystal(cluster) {
    if (levelThreeCollectedCrystals.has(cluster.id)) return;
    const points = getLevelThreeCrystalPoints(cluster);
    levelThreeCollectedCrystals.add(cluster.id);
    levelThreeDiscoveredCrystals.add(cluster.id);
    levelThreeScore += points;
    interactionEffects.push({
      x: cluster.x,
      y: cluster.y - 18,
      start: elapsed,
      color: cluster.colors.light,
      rare: cluster.rare === true,
      points,
    });
    const typeLabel = levelThreeCollectionTypes.find((type) => type.id === cluster.type).label;
    interactionMessage = cluster.rare
      ? `Rare ${typeLabel.toLowerCase()} crystal ${cluster.name} collected! +${points} points. Score: ${levelThreeScore}.`
      : `${typeLabel} crystal ${cluster.name} collected. +${points} points. Score: ${levelThreeScore}.`;
    messageUntil = elapsed + 4;
    announcement.textContent = interactionMessage;
    playCrystalCollectionSound(cluster.rare === true);
    saveProgress();
    updateHud(Math.hypot(player.vx, player.vy) > 24);
  }

  function interactWithCrystal() {
    if (!gameActive) return;
    if (activeLevel === 2 && nearbyBarrierSwitch) {
      interactWithLevelTwoBarrierSwitch(nearbyBarrierSwitch);
      return;
    }
    if (activeLevel === 2 && nearbyLevelTwoExitGate) {
      interactWithLevelTwoExitGate();
      return;
    }
    if (activeLevel === 3 && nearbySecretEntrance) {
      interactWithLevelThreeSecretEntrance(nearbySecretEntrance);
      return;
    }
    if (activeLevel === 3 && nearbyCrystal) {
      interactWithLevelThreeCrystal(nearbyCrystal);
      return;
    }
    if (activeLevel === 3 && nearbyLevelThreeExitGate) {
      interactWithLevelThreeExitGate();
      return;
    }
    if (activeLevel === 4 && nearbyLevelFourExitGate) {
      interactWithLevelFourExitGate();
      return;
    }
    if (activeLevel === 5 && nearbyLevelFiveExitGate) {
      interactWithLevelFiveExitGate();
      return;
    }
    if (activeLevel === 3 && nearbyNode) {
      interactWithLevelThreeNode(nearbyNode);
      return;
    }
    if (activeLevel === 4 && nearbyNode) {
      interactWithLevelFourNode(nearbyNode);
      return;
    }
    if (activeLevel === 5 && nearbyNode) {
      interactWithLevelFiveNode(nearbyNode);
      return;
    }
    if (nearbyNode) {
      if (activeLevel === 2) {
        interactWithLevelTwoNode(nearbyNode);
        return;
      }

      if (puzzleComplete) {
        interactionMessage = 'Level 1 is complete. The crystal exit is open.';
        messageUntil = elapsed + 3.5;
        announcement.textContent = interactionMessage;
        updateHud(Math.hypot(player.vx, player.vy) > 24);
        return;
      }

      const expectedNode = pantographNodes[activatedNodes.size];
      if (nearbyNode.id !== expectedNode.id) {
        interactionEffects.push({
          x: nearbyNode.x,
          y: nearbyNode.y,
          start: elapsed,
          color: '#ff718d',
        });
        interactionMessage = `Out of sequence. Activate ${expectedNode.name} first.`;
        messageUntil = elapsed + 3.5;
        announcement.textContent = interactionMessage;
        playErrorSound();
        updateHud(Math.hypot(player.vx, player.vy) > 24);
        return;
      }

      activatedNodes.add(nearbyNode.id);
      interactionEffects.push({
        x: nearbyNode.x,
        y: nearbyNode.y,
        start: elapsed,
        color: nearbyNode.colors.light,
      });
      if (activatedNodes.size === pantographNodes.length) {
        puzzleComplete = true;
        levelTwoUnlocked = true;
        victoryVisible = true;
        pressedKeys.clear();
        arrivalScreen.hidden = true;
        victoryScreen.hidden = false;
        interactionMessage = 'Pantograph connected! The crystal exit gate is unlocked.';
        announcement.textContent = 'Level 1 complete. The pantograph opened the crystal exit gate.';
        playVictorySound();
        continueButton.focus();
      } else {
        interactionMessage = `${nearbyNode.name} node activated. ${activatedNodes.size} of ${pantographNodes.length} nodes connected.`;
        playActivationSound();
      }
      messageUntil = elapsed + 3.5;
      saveProgress();
      updateHud(Math.hypot(player.vx, player.vy) > 24);
      return;
    }
    if (!nearbyCrystal) return;
    const activeDiscoveries = getActiveCrystalDiscoveries();
    const activeCrystalClusters = getActiveCrystalClusters();
    const crystalTotal = activeLevel === 3
      ? levelThreeCrystalClusters.length + levelThreeHiddenCrystalClusters.length
      : activeCrystalClusters.length;
    const isNewDiscovery = !activeDiscoveries.has(nearbyCrystal.id);
    activeDiscoveries.add(nearbyCrystal.id);
    interactionEffects.push({
      x: nearbyCrystal.x,
      y: nearbyCrystal.y - 18,
      start: elapsed,
      color: nearbyCrystal.colors.light,
    });
    interactionMessage = isNewDiscovery
      ? `${nearbyCrystal.name} crystal attuned. ${activeDiscoveries.size} of ${crystalTotal} discovered.`
      : `The ${nearbyCrystal.name} crystal answers your touch.`;
    messageUntil = elapsed + 3.5;
    announcement.textContent = interactionMessage;
    playActivationSound();
    saveProgress();
    updateHud(Math.hypot(player.vx, player.vy) > 24);
  }

  function continueExploring() {
    if (!puzzleComplete) return;
    victoryVisible = false;
    victoryScreen.hidden = true;
    arrivalScreen.hidden = false;
    interactionMessage = 'Level 1 complete. The exit gate is open; explore the chamber.';
    messageUntil = elapsed + 4;
    announcement.textContent = interactionMessage;
    lastInteractionMessage = '';
    updateHud(false);
    restartButton.focus();
  }

  function continueAfterLevelThree() {
    if (!levelThreeComplete) return;
    victoryVisible = false;
    levelThreeVictoryScreen.hidden = true;
    player.x = 720;
    player.y = 730;
    player.vx = 0;
    player.vy = 0;
    player.facing = 1;
    pressedKeys.clear();
    nearbyCrystal = null;
    nearbyNode = null;
    nearbySecretEntrance = null;
    nearbyLevelThreeObstacle = null;
    nearbyLevelThreeExitGate = false;
    arrivalScreen.hidden = false;
    gameActive = true;
    interactionMessage = 'Level 3 is complete. Level 4 is unlocked; keep exploring the Hidden Geode.';
    messageUntil = elapsed + 4;
    announcement.textContent = interactionMessage;
    lastPlayerStatus = '';
    lastInteractionMessage = '';
    lastTopbarStatus = '';
    updateHud(false);
    returnLevelOneButton.focus();
  }

  function openLevelTwoIntro() {
    if (!levelTwoUnlocked || !puzzleComplete) return;
    savedLevelOnePosition = { x: player.x, y: player.y, facing: player.facing };
    activeLevel = 2;
    gameShell.classList.remove('level-three-active', 'level-four-active', 'level-four-entering');
    gameActive = false;
    victoryVisible = false;
    pressedKeys.clear();
    homeScreen.hidden = true;
    arrivalScreen.hidden = true;
    victoryScreen.hidden = true;
    levelTwoVictoryScreen.hidden = true;
    levelThreeVictoryScreen.hidden = true;
    levelThreeIntroScreen.hidden = true;
    levelFourIntroScreen.hidden = true;
    levelFourPauseScreen.hidden = true;
    levelFourResultsScreen.hidden = true;
    gamePaused = false;
    levelTwoIntroScreen.hidden = false;
    lastTopbarStatus = '';
    updateHud(false);
    statusLabel.textContent = 'LEVEL 2 UNLOCKED';
    announcement.textContent = 'Level 2: Crystal Challenge is unlocked. Start the new cave when you are ready.';
    startLevelTwoButton.focus();
  }

  function continueToLevelThree() {
    openLevelThreeIntro();
  }

  function openLevelThreeIntro() {
    if (!levelThreeUnlocked || !levelTwoComplete) return;
    if (activeLevel === 2) {
      savedLevelTwoPosition = { x: player.x, y: player.y, facing: player.facing };
    }
    activeLevel = 3;
    gameShell.classList.remove(
      'level-two-active',
      'level-three-active',
      'level-four-active',
      'level-four-entering',
    );
    levelTwoVictoryScreen.hidden = true;
    levelTwoIntroScreen.hidden = true;
    levelThreeVictoryScreen.hidden = true;
    levelThreeIntroScreen.hidden = false;
    levelFourIntroScreen.hidden = true;
    arrivalScreen.hidden = true;
    homeScreen.hidden = true;
    victoryScreen.hidden = true;
    victoryVisible = false;
    gameActive = false;
    nearbyLevelThreeObstacle = null;
    nearbyLevelThreeExitGate = false;
    saveProgress();
    lastTopbarStatus = '';
    updateHud(false);
    statusLabel.textContent = 'LEVEL 3 UNLOCKED';
    lastTopbarStatus = 'LEVEL 3 UNLOCKED';
    announcement.textContent = 'Level 3: Hidden Geode is unlocked. Discover all three chambers and gather five crystal colors for the final pantograph.';
    startLevelThreeButton.focus();
  }

  function returnToLevelTwo() {
    if (!levelTwoUnlocked) return;
    activeLevel = 2;
    gameShell.classList.remove(
      'level-three-active',
      'level-three-entering',
      'level-four-active',
      'level-four-entering',
    );
    gameShell.classList.add('level-two-active');
    if (savedLevelTwoPosition) {
      player.x = savedLevelTwoPosition.x;
      player.y = savedLevelTwoPosition.y;
      player.facing = savedLevelTwoPosition.facing;
    }
    levelThreeIntroScreen.hidden = true;
    levelTwoVictoryScreen.hidden = true;
    levelThreeVictoryScreen.hidden = true;
    levelFourIntroScreen.hidden = true;
    levelTwoIntroScreen.hidden = true;
    victoryScreen.hidden = true;
    homeScreen.hidden = true;
    arrivalScreen.hidden = false;
    victoryVisible = false;
    gameActive = true;
    pressedKeys.clear();
    player.vx = 0;
    player.vy = 0;
    nearbyCrystal = null;
    nearbyNode = null;
    nearbyBarrierSwitch = null;
    nearbySecretEntrance = null;
    nearbyLevelThreeObstacle = null;
    nearbyLevelThreeExitGate = false;
    nearbyLevelTwoExitGate = false;
    interactionMessage = levelTwoComplete
      ? 'Level 2 is complete. Explore the cave or enter the Hidden Geode.'
      : getLevelTwoProgressMessage();
    messageUntil = elapsed + 4;
    lastPlayerStatus = '';
    lastTopbarStatus = '';
    updateHud(false);
    announcement.textContent = levelTwoComplete
      ? 'Returned to the completed Level 2 cave. Level 3 remains unlocked.'
      : 'Returned to Level 2. Your saved crystal progress is ready.';
    returnLevelOneButton.focus();
  }

  function startLevelTwo() {
    if (!levelTwoUnlocked || !puzzleComplete) return;
    activeLevel = 2;
    gameShell.classList.remove('level-three-active', 'level-four-active', 'level-four-entering');
    gameShell.classList.add('level-two-entering');
    gameShell.classList.add('level-two-active');
    player.x = 720;
    player.y = 730;
    player.vx = 0;
    player.vy = 0;
    player.facing = 1;
    pressedKeys.clear();
    nearbyCrystal = null;
    nearbyNode = null;
    nearbyBarrierSwitch = null;
    nearbySecretEntrance = null;
    nearbyLevelThreeObstacle = null;
    nearbyLevelThreeExitGate = false;
    nearbyLevelTwoExitGate = false;
    interactionEffects = [];
    interactionMessage = getLevelTwoProgressMessage();
    messageUntil = 0;
    gameActive = true;
    homeScreen.hidden = true;
    arrivalScreen.hidden = false;
    victoryScreen.hidden = true;
    levelTwoVictoryScreen.hidden = true;
    levelThreeVictoryScreen.hidden = true;
    levelThreeIntroScreen.hidden = true;
    levelFourIntroScreen.hidden = true;
    levelTwoIntroScreen.hidden = true;
    lastPlayerStatus = '';
    lastInteractionMessage = '';
    lastCrystalCount = '';
    lastNodeCount = '';
    lastMechanismStatus = '';
    lastMechanismHint = '';
    lastTopbarStatus = '';
    updateHud(false);
    announcement.textContent = 'Level 2: Crystal Challenge. Activate the five nodes in order, open all four color barriers, then reach the final exit gate and press E.';
    returnLevelOneButton.focus();
  }

  function startLevelThree() {
    if (!levelThreeUnlocked || !levelTwoComplete) return;
    activeLevel = 3;
    gameShell.classList.remove('level-two-active', 'level-four-active', 'level-four-entering');
    gameShell.classList.remove('level-three-entering');
    gameShell.classList.add('level-three-entering', 'level-three-active');
    player.x = 720;
    player.y = 730;
    player.vx = 0;
    player.vy = 0;
    player.facing = 1;
    pressedKeys.clear();
    nearbyCrystal = null;
    nearbyNode = null;
    nearbyBarrierSwitch = null;
    nearbySecretEntrance = null;
    nearbyLevelThreeObstacle = null;
    nearbyLevelThreeExitGate = false;
    nearbyLevelTwoExitGate = false;
    interactionEffects = [];
    interactionMessage = getLevelThreeProgressMessage();
    messageUntil = 0;
    gameActive = true;
    homeScreen.hidden = true;
    arrivalScreen.hidden = false;
    victoryScreen.hidden = true;
    levelTwoVictoryScreen.hidden = true;
    levelTwoIntroScreen.hidden = true;
    levelThreeVictoryScreen.hidden = true;
    levelThreeIntroScreen.hidden = true;
    levelFourIntroScreen.hidden = true;
    lastPlayerStatus = '';
    lastInteractionMessage = '';
    lastCrystalCount = '';
    lastNodeCount = '';
    lastMechanismStatus = '';
    lastMechanismHint = '';
    lastTopbarStatus = '';
    updateHud(false);
    announcement.textContent = 'Level 3: Hidden Geode. Discover all three chambers, collect one crystal of each color, then attune the five pantograph nodes in order.';
    returnLevelOneButton.focus();
  }

  function openLevelFourIntro() {
    if (!levelFourUnlocked || !levelThreeComplete) return;
    if (activeLevel === 3) {
      savedLevelThreePosition = { x: player.x, y: player.y, facing: player.facing };
    }
    activeLevel = 4;
    gameShell.classList.remove(
      'level-two-active',
      'level-three-active',
      'level-four-active',
      'level-four-entering',
    );
    homeScreen.hidden = true;
    arrivalScreen.hidden = true;
    victoryScreen.hidden = true;
    levelTwoVictoryScreen.hidden = true;
    levelThreeVictoryScreen.hidden = true;
    levelTwoIntroScreen.hidden = true;
    levelThreeIntroScreen.hidden = true;
    levelFourIntroScreen.hidden = false;
    levelFourPauseScreen.hidden = true;
    levelFourResultsScreen.hidden = true;
    levelFourVictoryScreen.hidden = true;
    gamePaused = false;
    levelFourPausedByVisibility = false;
    victoryVisible = false;
    gameActive = false;
    pressedKeys.clear();
    nearbyCrystal = null;
    nearbyNode = null;
    nearbyBarrierSwitch = null;
    nearbySecretEntrance = null;
    nearbyLevelThreeObstacle = null;
    nearbyLevelThreeExitGate = false;
    nearbyLevelTwoExitGate = false;
    saveProgress();
    lastTopbarStatus = '';
    updateHud(false);
    statusLabel.textContent = 'LEVEL 4 UNLOCKED';
    lastTopbarStatus = 'LEVEL 4 UNLOCKED';
    announcement.textContent = 'Level 4: Crystal Master is unlocked. Explore the ancient terraces and geode halls.';
    startLevelFourButton.focus();
  }

  function startLevelFour() {
    if (!levelFourUnlocked || !levelThreeComplete) return;
    const showCompletedVictory = levelFourComplete;
    const showSavedResults = !showCompletedVictory
      && (levelFourChallengeFinished || levelFourPuzzleComplete);
    if (!levelFourChallengeStarted && !showSavedResults) {
      levelFourChallengeStarted = true;
      levelFourTimeRemaining = levelFourTimeLimitSeconds;
      levelFourScore = 0;
      levelFourTimeBonus = 0;
      lastLevelFourWarningSecond = 31;
      levelFourTimerSaveElapsed = 0;
    }
    if (levelFourPuzzleComplete) levelFourChallengeFinished = true;
    activeLevel = 4;
    gameShell.classList.remove('level-three-active', 'level-three-entering');
    gameShell.classList.add('level-four-active', 'level-four-entering');
    player.x = 720;
    player.y = 730;
    player.vx = 0;
    player.vy = 0;
    player.facing = 1;
    pressedKeys.clear();
    nearbyCrystal = null;
    nearbyNode = null;
    nearbyBarrierSwitch = null;
    nearbySecretEntrance = null;
    nearbyLevelThreeObstacle = null;
    nearbyLevelThreeExitGate = false;
    nearbyLevelTwoExitGate = false;
    interactionEffects = [];
    interactionMessage = getLevelFourProgressMessage();
    messageUntil = 0;
    gamePaused = false;
    levelFourPausedByVisibility = false;
    gameActive = !showSavedResults && !showCompletedVictory;
    victoryVisible = false;
    homeScreen.hidden = true;
    arrivalScreen.hidden = false;
    victoryScreen.hidden = true;
    levelTwoVictoryScreen.hidden = true;
    levelThreeVictoryScreen.hidden = true;
    levelTwoIntroScreen.hidden = true;
    levelThreeIntroScreen.hidden = true;
    levelFourIntroScreen.hidden = true;
    levelFourPauseScreen.hidden = true;
    levelFourResultsScreen.hidden = true;
    levelFourVictoryScreen.hidden = true;
    lastPlayerStatus = '';
    lastInteractionMessage = '';
    lastCrystalCount = '';
    lastNodeCount = '';
    lastMechanismStatus = '';
    lastMechanismHint = '';
    lastTopbarStatus = '';
    saveProgress();
    updateHud(false);
    announcement.textContent = `Level 4: Crystal Master. ${getLevelFourProgressMessage()}`;
    if (showCompletedVictory) {
      showLevelFourVictory();
    } else if (showSavedResults) {
      showLevelFourResults();
    } else {
      playCrystalMasterArrivalSound();
      returnLevelOneButton.focus();
    }
  }

  function openLevelFiveIntro() {
    if (!levelFiveUnlocked || !levelFourComplete) return;
    if (activeLevel === 4) {
      savedLevelFourPosition = { x: player.x, y: player.y, facing: player.facing };
    }
    activeLevel = 5;
    gameShell.classList.remove('level-four-active', 'level-four-entering', 'level-five-active');
    gameShell.classList.add('level-five-entering');
    homeScreen.hidden = true;
    arrivalScreen.hidden = true;
    victoryScreen.hidden = true;
    levelTwoVictoryScreen.hidden = true;
    levelThreeVictoryScreen.hidden = true;
    levelFourVictoryScreen.hidden = true;
    levelTwoIntroScreen.hidden = true;
    levelThreeIntroScreen.hidden = true;
    levelFourIntroScreen.hidden = true;
    levelFourPauseScreen.hidden = true;
    levelFourResultsScreen.hidden = true;
    levelFiveIntroScreen.hidden = false;
    finalWinScreen.hidden = true;
    finalLoseScreen.hidden = true;
    gameActive = false;
    gamePaused = false;
    victoryVisible = false;
    pressedKeys.clear();
    nearbyCrystal = null;
    nearbyNode = null;
    nearbyLevelFiveExitGate = false;
    saveProgress();
    lastTopbarStatus = '';
    updateHud(false);
    statusLabel.textContent = 'LEVEL 5 UNLOCKED';
    announcement.textContent = 'Level 5: Geode Final Challenge is unlocked. Enter the final cavern when you are ready.';
    startLevelFiveButton.focus();
  }

  function startLevelFive() {
    if (!levelFiveUnlocked || !levelFourComplete) return;
    if (!levelFiveChallengeStarted) {
      levelFiveChallengeStarted = true;
      levelFiveTimeRemaining = levelFiveTimeLimitSeconds;
      levelFiveScore = 0;
      levelFiveTimeBonus = 0;
      lastLevelFourWarningSecond = 31;
      levelFiveTimerSaveElapsed = 0;
    }
    activeLevel = 5;
    gameShell.classList.remove('level-four-active', 'level-four-entering');
    gameShell.classList.add('level-five-active', 'level-five-entering');
    if (savedLevelFivePosition) {
      player.x = savedLevelFivePosition.x;
      player.y = savedLevelFivePosition.y;
      player.facing = savedLevelFivePosition.facing;
    } else {
      player.x = 720;
      player.y = 804;
      player.facing = 1;
    }
    player.vx = 0;
    player.vy = 0;
    pressedKeys.clear();
    nearbyCrystal = null;
    nearbyNode = null;
    nearbyBarrierSwitch = null;
    nearbySecretEntrance = null;
    nearbyLevelThreeObstacle = null;
    nearbyLevelThreeExitGate = false;
    nearbyLevelTwoExitGate = false;
    nearbyLevelFourExitGate = false;
    nearbyLevelFiveExitGate = false;
    interactionEffects = [];
    interactionMessage = getLevelFiveInteractionMessage();
    messageUntil = 0;
    gameActive = true;
    gamePaused = false;
    victoryVisible = false;
    homeScreen.hidden = true;
    arrivalScreen.hidden = false;
    victoryScreen.hidden = true;
    levelTwoVictoryScreen.hidden = true;
    levelThreeVictoryScreen.hidden = true;
    levelFourVictoryScreen.hidden = true;
    levelTwoIntroScreen.hidden = true;
    levelThreeIntroScreen.hidden = true;
    levelFourIntroScreen.hidden = true;
    levelFourPauseScreen.hidden = true;
    levelFourResultsScreen.hidden = true;
    levelFiveIntroScreen.hidden = true;
    finalWinScreen.hidden = true;
    finalLoseScreen.hidden = true;
    lastPlayerStatus = '';
    lastInteractionMessage = '';
    lastCrystalCount = '';
    lastTopbarStatus = '';
    saveProgress();
    updateHud(false);
    announcement.textContent = levelFiveChallengeFailed
      ? 'Level 5: time expired. Reset the final challenge when you are ready to retry.'
      : levelFivePuzzleComplete
        ? 'Level 5: final pantograph completed. The master geode is awake and its gate is open.'
        : 'Level 5: final pantograph challenge. Activate 12 nodes in three stages before the five-minute timer expires.';
    playCrystalMasterArrivalSound();
    returnLevelOneButton.focus();
  }

  function returnToLevelFour() {
    if (!levelFourComplete || !levelFiveUnlocked) return;
    if (activeLevel === 5 && gameActive) {
      savedLevelFivePosition = { x: player.x, y: player.y, facing: player.facing };
    }
    activeLevel = 4;
    gameShell.classList.remove('level-five-active', 'level-five-entering');
    gameShell.classList.add('level-four-active');
    if (savedLevelFourPosition) {
      player.x = savedLevelFourPosition.x;
      player.y = savedLevelFourPosition.y;
      player.facing = savedLevelFourPosition.facing;
    } else {
      player.x = 720;
      player.y = 730;
      player.facing = 1;
    }
    player.vx = 0;
    player.vy = 0;
    pressedKeys.clear();
    nearbyCrystal = null;
    nearbyNode = null;
    nearbyBarrierSwitch = null;
    nearbySecretEntrance = null;
    nearbyLevelThreeObstacle = null;
    nearbyLevelThreeExitGate = false;
    nearbyLevelTwoExitGate = false;
    nearbyLevelFourExitGate = false;
    nearbyLevelFiveExitGate = false;
    levelFiveIntroScreen.hidden = true;
    arrivalScreen.hidden = false;
    homeScreen.hidden = true;
    levelFourVictoryScreen.hidden = true;
    gameActive = true;
    gamePaused = false;
    victoryVisible = false;
    interactionMessage = 'Level 4 is complete. Level 5 remains unlocked; return to the final geode whenever you are ready.';
    messageUntil = elapsed + 4;
    lastPlayerStatus = '';
    lastInteractionMessage = '';
    lastTopbarStatus = '';
    updateHud(false);
    announcement.textContent = 'Returned to the completed Crystal Master vault. Level 5 remains unlocked.';
    returnLevelOneButton.focus();
  }

  function returnToLevelThree() {
    if (!levelFourUnlocked || !levelThreeComplete) return;
    saveProgress();
    activeLevel = 3;
    gameShell.classList.remove('level-four-active', 'level-four-entering');
    gameShell.classList.add('level-three-active');
    if (savedLevelThreePosition) {
      player.x = savedLevelThreePosition.x;
      player.y = savedLevelThreePosition.y;
      player.facing = savedLevelThreePosition.facing;
    }
    player.vx = 0;
    player.vy = 0;
    pressedKeys.clear();
    nearbyCrystal = null;
    nearbyNode = null;
    nearbyBarrierSwitch = null;
    nearbySecretEntrance = null;
    nearbyLevelThreeObstacle = null;
    nearbyLevelThreeExitGate = false;
    nearbyLevelTwoExitGate = false;
    levelFourIntroScreen.hidden = true;
    levelFourPauseScreen.hidden = true;
    levelFourResultsScreen.hidden = true;
    levelFourVictoryScreen.hidden = true;
    levelThreeIntroScreen.hidden = true;
    levelThreeVictoryScreen.hidden = true;
    arrivalScreen.hidden = false;
    homeScreen.hidden = true;
    gameActive = true;
    gamePaused = false;
    levelFourPausedByVisibility = false;
    victoryVisible = false;
    interactionMessage = 'Level 3 is complete. Level 4 is unlocked; continue exploring the Hidden Geode.';
    messageUntil = elapsed + 4;
    lastPlayerStatus = '';
    lastInteractionMessage = '';
    lastTopbarStatus = '';
    updateHud(false);
    announcement.textContent = 'Returned to the completed Hidden Geode. Level 4 remains unlocked.';
    returnLevelOneButton.focus();
  }

  function returnToLevelOne() {
    if (!levelTwoUnlocked) return;
    activeLevel = 1;
    gameShell.classList.remove(
      'level-two-active',
      'level-three-active',
      'level-four-active',
      'level-four-entering',
    );
    if (savedLevelOnePosition) {
      player.x = savedLevelOnePosition.x;
      player.y = savedLevelOnePosition.y;
      player.facing = savedLevelOnePosition.facing;
    }
    player.vx = 0;
    player.vy = 0;
    pressedKeys.clear();
    nearbyCrystal = null;
    nearbyNode = null;
    nearbyBarrierSwitch = null;
    nearbySecretEntrance = null;
    nearbyLevelThreeObstacle = null;
    nearbyLevelThreeExitGate = false;
    nearbyLevelTwoExitGate = false;
    gameActive = true;
    homeScreen.hidden = true;
    arrivalScreen.hidden = false;
    victoryScreen.hidden = true;
    levelTwoVictoryScreen.hidden = true;
    levelTwoIntroScreen.hidden = true;
    levelThreeIntroScreen.hidden = true;
    levelFourIntroScreen.hidden = true;
    levelThreeVictoryScreen.hidden = true;
    interactionMessage = 'Level 1 is complete. Continue exploring the Crystal Beginning.';
    messageUntil = elapsed + 4;
    lastPlayerStatus = '';
    lastInteractionMessage = '';
    lastTopbarStatus = '';
    updateHud(false);
    announcement.textContent = 'Returned to the completed Level 1 chamber. Level 2 remains unlocked.';
    returnButton.focus();
  }

  function restartExpedition() {
    if (activeLevel === 5) {
      player.x = 720;
      player.y = 804;
      player.vx = 0;
      player.vy = 0;
      player.facing = 1;
      savedLevelFivePosition = null;
      pressedKeys.clear();
      interactionEffects = [];
      nearbyCrystal = null;
      nearbyNode = null;
      interactionMessage = getLevelFiveInteractionMessage();
      messageUntil = 0;
      lastPlayerStatus = '';
      lastInteractionMessage = '';
      lastTopbarStatus = '';
      saveProgress();
      updateHud(false);
      announcement.textContent = 'Level 5 restarted. Your Level 4 score, crystal inventory, and unlock are preserved.';
      returnLevelOneButton.focus();
      return;
    }

    if (activeLevel === 4) {
      player.x = 720;
      player.y = 730;
      player.vx = 0;
      player.vy = 0;
      player.facing = 1;
      pressedKeys.clear();
      interactionEffects = [];
      nearbyCrystal = null;
      nearbyNode = null;
      nearbyBarrierSwitch = null;
      nearbySecretEntrance = null;
      nearbyLevelThreeObstacle = null;
      nearbyLevelThreeExitGate = false;
      nearbyLevelTwoExitGate = false;
      interactionMessage = `Level 4 restarted. Your puzzle progress and Level 3 score and inventory are saved. ${getLevelFourProgressMessage()}`;
      messageUntil = elapsed + 4;
      lastPlayerStatus = '';
      lastInteractionMessage = '';
      lastTopbarStatus = '';
      saveProgress();
      updateHud(false);
      announcement.textContent = 'Level 4 restarted. Your puzzle progress, score, crystal inventory, and Level 4 unlock are preserved.';
      returnLevelOneButton.focus();
      return;
    }

    if (activeLevel === 3) {
      player.x = 720;
      player.y = 730;
      player.vx = 0;
      player.vy = 0;
      player.facing = 1;
      pressedKeys.clear();
      interactionEffects = [];
      nearbyCrystal = null;
      nearbyNode = null;
      nearbyBarrierSwitch = null;
      nearbySecretEntrance = null;
      nearbyLevelThreeObstacle = null;
      nearbyLevelThreeExitGate = false;
      nearbyLevelTwoExitGate = false;
      interactionMessage = getLevelThreeProgressMessage();
      messageUntil = 0;
      lastPlayerStatus = '';
      lastInteractionMessage = '';
      lastCrystalCount = '';
      lastTopbarStatus = '';
      saveProgress();
      updateHud(false);
      announcement.textContent = 'Level 3 restarted. Your chambers, crystal inventory, pantograph links, and score are saved.';
      returnLevelOneButton.focus();
      return;
    }

    if (activeLevel === 2) {
      if (levelTwoComplete) {
        player.x = 720;
        player.y = 730;
        player.vx = 0;
        player.vy = 0;
        player.facing = 1;
        pressedKeys.clear();
        interactionMessage = 'Level 2 is complete. Your progress and Level 3 unlock are saved.';
        messageUntil = elapsed + 4;
        saveProgress();
        updateHud(false);
        returnLevelOneButton.focus();
        return;
      }
      player.x = 720;
      player.y = 730;
      player.vx = 0;
      player.vy = 0;
      player.facing = 1;
      pressedKeys.clear();
      levelTwoDiscoveredCrystals.clear();
      activatedLevelTwoNodes.clear();
      openedLevelTwoBarriers.clear();
      levelTwoPuzzleComplete = false;
      interactionEffects = [];
      nearbyCrystal = null;
      nearbyNode = null;
      nearbyBarrierSwitch = null;
      nearbySecretEntrance = null;
      nearbyLevelThreeObstacle = null;
      nearbyLevelThreeExitGate = false;
      nearbyLevelTwoExitGate = false;
      interactionMessage = getLevelTwoProgressMessage();
      messageUntil = 0;
      lastPlayerStatus = '';
      lastInteractionMessage = '';
      lastCrystalCount = '';
      lastTopbarStatus = '';
      saveProgress();
      updateHud(false);
      announcement.textContent = 'Level 2 restarted. Activate the five nodes in order to reconnect the pantograph.';
      returnLevelOneButton.focus();
      return;
    }

    player.x = 720;
    player.y = 680;
    player.vx = 0;
    player.vy = 0;
    player.facing = 1;
    pressedKeys.clear();
    discoveredCrystals.clear();
    levelTwoDiscoveredCrystals.clear();
    levelThreeDiscoveredCrystals.clear();
    levelThreeCollectedCrystals.clear();
    usedLevelThreeCrystals.clear();
    levelThreePuzzleCrystalUsage.clear();
    activatedLevelThreeNodes.clear();
    levelThreeScore = 0;
    discoveredLevelThreeSecrets.clear();
    activatedNodes.clear();
    activatedLevelTwoNodes.clear();
    openedLevelTwoBarriers.clear();
    puzzleComplete = false;
    levelTwoPuzzleComplete = false;
    levelTwoUnlocked = false;
    levelTwoComplete = false;
    levelThreeUnlocked = false;
    levelThreePuzzleComplete = false;
    levelThreeComplete = false;
    levelFourUnlocked = false;
    levelFourPuzzleComplete = false;
    levelFourComplete = false;
    levelFiveUnlocked = false;
    levelFourChallengeStarted = false;
    levelFourChallengeFinished = false;
    levelFourChallengeFailed = false;
    levelFourTimeRemaining = levelFourTimeLimitSeconds;
    levelFourScore = 0;
    levelFourTimeBonus = 0;
    levelFourTimerSaveElapsed = 0;
    levelFiveChallengeStarted = false;
    levelFiveChallengeFinished = false;
    levelFiveChallengeFailed = false;
    levelFivePuzzleComplete = false;
    levelFiveTimeRemaining = levelFiveTimeLimitSeconds;
    levelFiveScore = 0;
    levelFiveHighScore = 0;
    levelFiveTimeBonus = 0;
    levelFiveFailedNodeCount = 0;
    finalGameResult = null;
    finalGameScore = 0;
    finalGameHighScore = 0;
    finalResultDismissed = false;
    levelFiveTimerSaveElapsed = 0;
    gamePaused = false;
    levelFourPausedByVisibility = false;
    activatedLevelFourNodes.clear();
    usedLevelFourCrystals.clear();
    levelFourPuzzleCrystalUsage.clear();
    rewardedLevelFourNodes.clear();
    rewardedLevelFourRareCrystals.clear();
    activatedLevelFiveNodes.clear();
    usedLevelFiveCrystals.clear();
    levelFivePuzzleCrystalUsage.clear();
    rewardedLevelFiveNodes.clear();
    rewardedLevelFiveRareCrystals.clear();
    rewardedLevelFiveStages.clear();
    savedLevelOnePosition = null;
    savedLevelTwoPosition = null;
    savedLevelThreePosition = null;
    savedLevelFourPosition = null;
    savedLevelFivePosition = null;
    gameShell.classList.remove('level-four-active', 'level-four-entering', 'level-five-active', 'level-five-entering');
    victoryVisible = false;
    victoryScreen.hidden = true;
    levelTwoVictoryScreen.hidden = true;
    finalWinScreen.hidden = true;
    finalLoseScreen.hidden = true;
    levelTwoIntroScreen.hidden = true;
    levelThreeIntroScreen.hidden = true;
    levelFourIntroScreen.hidden = true;
    levelThreeVictoryScreen.hidden = true;
    levelFourVictoryScreen.hidden = true;
    arrivalScreen.hidden = false;
    interactionEffects = [];
    nearbyCrystal = null;
    nearbyNode = null;
    nearbyBarrierSwitch = null;
    nearbySecretEntrance = null;
    nearbyLevelThreeObstacle = null;
    nearbyLevelThreeExitGate = false;
    nearbyLevelFiveExitGate = false;
    interactionMessage = 'Approach a marked node or a glowing crystal.';
    messageUntil = 0;
    lastPlayerStatus = '';
    lastInteractionMessage = '';
    lastCrystalCount = '';
    lastNodeCount = '';
    lastMechanismStatus = '';
    lastMechanismHint = '';
    lastTopbarStatus = '';
    saveProgress();
    updateHud(false);
    announcement.textContent = 'Expedition restarted. Activate the three pantograph nodes and explore the crystals.';
  }

  function render(timestamp) {
    frameId = 0;
    if (!running) return;
    const delta = lastFrame ? Math.min((timestamp - lastFrame) / 1000, 0.05) : 0;
    lastFrame = timestamp;
    elapsed += delta;
    if (gameActive && !gamePaused) updateGame(delta);
    updateLevelFourTimer(delta);
    updateSceneCamera();
    context.setTransform(
      scene.scale * pixelRatio,
      0,
      0,
      scene.scale * pixelRatio,
      scene.left * pixelRatio,
      scene.top * pixelRatio,
    );
    drawBackground(elapsed);
    if (gameActive) {
      if (activeLevel === 1) {
        drawExitGate(elapsed);
        drawPantographConnections(elapsed);
        drawEnergySource(elapsed);
        drawPantographNodes(elapsed);
      } else if (activeLevel === 2) {
        drawLevelTwoObstacles(elapsed);
        drawLevelTwoPantographConnections(elapsed);
        drawLevelTwoBarrierLinks(elapsed);
        drawLevelTwoEnergyCore(elapsed);
        drawPantographNodes(elapsed, levelTwoPantographNodes, activatedLevelTwoNodes);
        drawLevelTwoBarriers(elapsed);
        drawLevelTwoExitGate(elapsed);
      } else if (activeLevel === 3) {
        drawLevelThreeObstacles(elapsed);
        drawLevelThreePantographConnections(elapsed);
        drawLevelThreeExitGate(elapsed);
        drawPantographNodes(elapsed, levelThreePantographNodes, activatedLevelThreeNodes);
      } else if (activeLevel === 4) {
        drawLevelFourExitGate(elapsed);
        drawLevelFourMasterCrystal(elapsed);
        drawLevelFourPantographConnections(elapsed);
        drawPantographNodes(elapsed, levelFourPantographNodes, activatedLevelFourNodes);
      } else if (activeLevel === 5) {
        drawLevelFivePantographConnections(elapsed);
        drawPantographNodes(elapsed, levelFivePantographNodes, activatedLevelFiveNodes);
      }
      drawInteractionEffects(elapsed);
      drawExplorer(elapsed);
    }
    frameId = requestAnimationFrame(render);
  }

  function setScreen(showArrival) {
    if (activeLevel === 4 || activeLevel === 5) saveProgress();
    activeLevel = 1;
    gameShell.classList.remove(
      'level-two-active',
      'level-three-active',
      'level-four-active',
      'level-four-entering',
      'level-five-active',
      'level-five-entering',
    );
    homeScreen.hidden = showArrival;
    arrivalScreen.hidden = !showArrival;
    victoryScreen.hidden = true;
    levelTwoVictoryScreen.hidden = true;
    levelThreeIntroScreen.hidden = true;
    levelTwoIntroScreen.hidden = true;
    levelThreeVictoryScreen.hidden = true;
    levelFourIntroScreen.hidden = true;
    levelFiveIntroScreen.hidden = true;
    levelFourVictoryScreen.hidden = true;
    levelFourPauseScreen.hidden = true;
    levelFourResultsScreen.hidden = true;
    finalWinScreen.hidden = true;
    finalLoseScreen.hidden = true;
    victoryVisible = false;
    gamePaused = false;
    levelFourPausedByVisibility = false;
    gameActive = showArrival;
    pressedKeys.clear();
    nearbyCrystal = null;
    nearbyNode = null;
    nearbyBarrierSwitch = null;
    nearbySecretEntrance = null;
    nearbyLevelThreeObstacle = null;
    nearbyLevelThreeExitGate = false;
    nearbyLevelFiveExitGate = false;
    nearbyLevelTwoExitGate = false;
    lastTopbarStatus = '';
    if (showArrival) {
      updateHud(false);
    } else {
      updateHud(false);
      statusLabel.textContent = 'EXPEDITION READY';
    }
    announcement.textContent = showArrival
      ? 'The first crystal cavern is ready to explore. Use the arrow keys or WASD to move, E to activate nearby pantograph nodes, or E to attune to other crystals.'
      : 'Welcome to G1123: Geode Pantograph, Level 1: Crystal Beginning.';
    (showArrival ? returnButton : startButton).focus();
  }

  startButton.addEventListener('click', () => setScreen(true));
  returnButton.addEventListener('click', () => setScreen(false));
  restartButton.addEventListener('click', restartExpedition);
  continueButton.addEventListener('click', openLevelTwoIntro);
  continueToLevelThreeButton.addEventListener('click', continueToLevelThree);
  continueAfterLevelThreeButton.addEventListener('click', continueAfterLevelThree);
  startLevelFourFromVictoryButton.addEventListener('click', openLevelFourIntro);
  returnFromLevelTwoVictoryButton.addEventListener('click', returnToLevelTwo);
  returnFromLevelThreeButton.addEventListener('click', returnToLevelTwo);
  exploreLevelOneButton.addEventListener('click', continueExploring);
  startLevelTwoButton.addEventListener('click', startLevelTwo);
  startLevelThreeButton.addEventListener('click', startLevelThree);
  startLevelFourButton.addEventListener('click', startLevelFour);
  pauseLevelFourButton.addEventListener('click', toggleLevelFourPause);
  resumeLevelFourButton.addEventListener('click', toggleLevelFourPause);
  continueLevelFourButton.addEventListener('click', continueLevelFourExploration);
  continueAfterLevelFourVictoryButton.addEventListener('click', continueAfterLevelFourVictory);
  enterLevelFiveFromVictoryButton.addEventListener('click', openLevelFiveIntro);
  startLevelFiveButton.addEventListener('click', startLevelFive);
  returnFromLevelFiveButton.addEventListener('click', returnToLevelFour);
  playAgainButton.addEventListener('click', () => {
    performFinalResultAction(playAgainFromFinalResult);
  });
  finalWinMainMenuButton.addEventListener('click', () => {
    performFinalResultAction(returnToMainMenuFromFinalResult);
  });
  retryFinalChallengeButton.addEventListener('click', () => {
    performFinalResultAction(retryFinalChallengeFromResult);
  });
  finalLoseMainMenuButton.addEventListener('click', () => {
    performFinalResultAction(returnToMainMenuFromFinalResult);
  });
  retryLevelFourButton.addEventListener('click', restartLevelFourChallenge);
  returnFromLevelFourResultsButton.addEventListener('click', returnToLevelThree);
  resetLevelFourPuzzleButton.addEventListener('click', resetLevelFourPuzzle);
  resetLevelFivePuzzleButton.addEventListener('click', resetLevelFivePuzzle);
  returnFromLevelTwoButton.addEventListener('click', returnToLevelOne);
  enterLevelTwoButton.addEventListener('click', openLevelTwoIntro);
  enterLevelThreeButton.addEventListener('click', openLevelThreeIntro);
  enterLevelFourButton.addEventListener('click', openLevelFourIntro);
  enterLevelFiveButton.addEventListener('click', openLevelFiveIntro);
  returnFromLevelFourButton.addEventListener('click', returnToLevelThree);
  returnLevelOneButton.addEventListener('click', () => {
    if (activeLevel === 4) {
      returnToLevelThree();
    } else if (activeLevel === 5) {
      returnToLevelFour();
    } else if (activeLevel === 3) {
      returnToLevelTwo();
    } else {
      returnToLevelOne();
    }
  });
  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !levelFourVictoryScreen.hidden) {
      continueAfterLevelFourVictory();
      return;
    }
    if (event.key === 'Escape' && !levelFiveIntroScreen.hidden) {
      returnToLevelFour();
      return;
    }
    if (event.key === 'Escape' && !levelFourIntroScreen.hidden) {
      returnToLevelThree();
      return;
    }
    if (event.key === 'Escape' && !levelThreeIntroScreen.hidden) {
      returnToLevelTwo();
      return;
    }
    if (event.key === 'Escape' && !levelTwoVictoryScreen.hidden) {
      returnToLevelTwo();
      return;
    }
    if (event.key === 'Escape' && !levelTwoIntroScreen.hidden) {
      returnToLevelOne();
      return;
    }
    if (event.key === 'Escape' && gameActive && activeLevel === 3) {
      returnToLevelTwo();
      return;
    }
    if (event.key === 'Escape' && gameActive && activeLevel === 4) {
      returnToLevelThree();
      return;
    }
    if (event.key === 'Escape' && gameActive && activeLevel === 5) {
      returnToLevelFour();
      return;
    }
    if (event.key === 'Escape' && gameActive && activeLevel === 2) {
      returnToLevelOne();
      return;
    }
    if (event.key === 'Escape' && gameActive) {
      setScreen(false);
      return;
    }
    if (event.code === 'KeyP' && (activeLevel === 4 || activeLevel === 5) && gameActive && !event.repeat) {
      event.preventDefault();
      toggleLevelFourPause();
      return;
    }
    if (!gameActive || victoryVisible) return;
    if (gamePaused) return;
    if (movementCodes.has(event.code)) {
      event.preventDefault();
      pressedKeys.add(event.code);
    } else if (event.code === 'KeyE' && !event.repeat) {
      interactWithCrystal();
    }
  });
  window.addEventListener('keyup', (event) => pressedKeys.delete(event.code));
  window.addEventListener('blur', () => pressedKeys.clear());
  document.addEventListener('visibilitychange', () => {
    if (
      document.hidden
      && (activeLevel === 4 || activeLevel === 5)
      && gameActive
      && (
        (activeLevel === 4 && levelFourChallengeStarted && !levelFourChallengeFinished)
        || (activeLevel === 5 && levelFiveChallengeStarted && !levelFiveChallengeFinished)
      )
      && !gamePaused
    ) {
      levelFourPausedByVisibility = true;
      toggleLevelFourPause();
    } else if (!document.hidden && levelFourPausedByVisibility) {
      levelFourPausedByVisibility = false;
      toggleLevelFourPause();
    }
  });
  window.addEventListener('resize', resizeCanvas, { passive: true });
  canvas.addEventListener('animationend', (event) => {
    if (event.animationName === 'level-two-reveal') {
      gameShell.classList.remove('level-two-entering');
    } else if (event.animationName === 'level-three-reveal') {
      gameShell.classList.remove('level-three-entering');
    } else if (event.animationName === 'level-four-reveal') {
      gameShell.classList.remove('level-four-entering');
    } else if (event.animationName === 'level-five-reveal') {
      gameShell.classList.remove('level-five-entering');
    }
  });
  levelFourScoreFlash.addEventListener('animationend', (event) => {
    if (event.animationName !== 'level-four-score-award') return;
    levelFourScoreFlash.classList.remove('is-awarding');
    levelFourScoreFlash.hidden = true;
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      running = false;
      window.cancelAnimationFrame(frameId);
      frameId = 0;
      lastFrame = 0;
    } else if (!running) {
      running = true;
      frameId = requestAnimationFrame(render);
    }
  });

  loadProgress();
  if (finalGameResult && !finalResultDismissed) showFinalGameResult(finalGameResult);
  resizeCanvas();
  frameId = requestAnimationFrame(render);
})();
