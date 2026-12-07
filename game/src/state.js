// state.js — the whole game state for "The Last Lighthouse".
// One plain object, created fresh by newGame(), reset by resetGame().
// Flags track the story: the lamp can only be lit once it has oil, and the
// flint only comes out of the strongbox once Wren knows its code (1897).

export const ITEMS = {
  key: { id: 'key', name: 'Brass Key', blurb: 'Heavy, warm from your pocket. Fits the cupboard.' },
  watch: { id: 'watch', name: 'Pocket Watch', blurb: "Bram's old watch. It stopped at midnight, years ago." },
  oil: { id: 'oil', name: 'Oil Can', blurb: 'Full of lamp oil. Sloshes when you shake it.' },
  flint: { id: 'flint', name: 'Flint Striker', blurb: 'Steel and flint. One good strike makes a spark.' },
};

export function newGame() {
  return {
    // Story flags — Bram's lines and the puzzles read these.
    flags: {
      metBram: false,
      readLog: false,
      cupboardOpen: false,
      strongboxOpen: false,
      lampOiled: false,
      lampLit: false,
      won: false,
      talkedWindow: false,
    },
    inventory: ['key', 'watch'],
    selected: null, // id of the inventory item currently picked up, or null
    // Wren, the player character, walks the floor line y = 500.
    wren: { x: 640, targetX: 640, facing: 1, step: 0, moving: false },
    // Dialogue queue: { speaker, text } lines, shown one at a time.
    dialogue: [],
    typing: { text: '', shown: 0, done: true },
    // Strongbox code panel.
    code: { open: false, digits: '' },
    // Win screen.
    winAt: 0,
    startedAt: performance.now(),
    beamAngle: -0.6,
    hover: null, // id of the hotspot under the cursor
    mouse: { x: -1, y: -1 },
    log: [], // short event log, shown in the corner of the scene
  };
}

export function resetGame(game) {
  const fresh = newGame();
  for (const k of Object.keys(fresh)) game[k] = fresh[k];
}

export function hasItem(game, id) {
  return game.inventory.includes(id);
}

export function giveItem(game, id) {
  if (!game.inventory.includes(id)) game.inventory.push(id);
}

export function addLog(game, line) {
  game.log.unshift(line);
  if (game.log.length > 4) game.log.pop();
}
