// puzzles.js — the story chain, and what every click does.
// The puzzles are solved from the story, not by combining everything with
// everything: the key opens the cupboard, the logbook gives the strongbox
// code (1897, the year the lamp was first lit), the oil goes in the lamp,
// and only then does the flint light it. Bram remembers what Wren did —
// his lines change with every flag the player sets.

import { say } from './dialogue.js';
import { giveItem, hasItem, addLog } from './state.js';
import { sfx } from './audio.js';

export const CODE = '1897';

// Where Wren stands to work on each hotspot.
export function walkTarget(id) {
  switch (id) {
    case 'window': return 215;
    case 'lamp': return 760;
    case 'cupboard': return 470;
    case 'logbook': return 230;
    case 'strongbox': return 1070;
    case 'bram': return 1100;
    case 'stairs': return 1210;
    default: return 640;
  }
}

function bramLines(game) {
  const f = game.flags;
  if (f.lampLit) return ['Bram: You did it, Wren. Forty years I kept this light — and tonight it is yours.'];
  if (f.lampOiled) return ['Bram: Oil is in. Now the spark — strike the flint on the lamp, and steady now.'];
  if (hasItem(game, 'flint')) return ['Bram: The flint! Strike it on the lamp. The Meridian is already out there.'];
  if (f.cupboardOpen) return ['Bram: Oil in hand, good. The flint is locked in the strongbox — the code is in my logbook.'];
  if (f.readLog) return ['Bram: The code is the year the lamp was first lit. It is written in the logbook, plain as day.'];
  return [
    'Bram: Wren — the lamp has gone dark, and the Meridian is due before dawn.',
    'Bram: Oil is in the cupboard, and the flint is locked in the strongbox. The code is in my logbook — the year the lamp was first lit.',
  ];
}

function clickBram(game) {
  game.flags.metBram = true;
  sfx('click');
  for (const line of bramLines(game)) say(game, 'Bram', line);
}

function clickWindow(game) {
  sfx('click');
  if (game.flags.lampLit) {
    say(game, '*', 'The beam sweeps the black water. Out there, the Meridian turns toward the light.');
  } else if (!game.flags.talkedWindow) {
    game.flags.talkedWindow = true;
    say(game, 'Wren', 'There she is — the Meridian, waiting in the dark. She needs this light.');
  } else {
    say(game, '*', 'The sea is black and the ship waits. The lamp must burn tonight.');
  }
}

function clickLogbook(game) {
  sfx('page');
  if (!game.flags.readLog) {
    game.flags.readLog = true;
    say(game, '*', 'The logbook falls open at the first page: "First lit in the year 1897. May it never go dark."');
    addLog(game, 'Logbook: the lamp was first lit in 1897.');
  } else {
    say(game, '*', '"First lit in the year 1897." The ink is faded, but the numbers are clear.');
  }
}

function clickCupboard(game) {
  const f = game.flags;
  if (f.cupboardOpen) {
    if (!hasItem(game, 'oil') && !f.lampOiled) {
      giveItem(game, 'oil');
      sfx('pickup');
      say(game, 'Wren', 'Oil can, full. One down — now the flint.');
      addLog(game, 'Took the oil can.');
    } else {
      say(game, '*', 'The cupboard stands open and empty.');
    }
    return;
  }
  if (game.selected === 'key') {
    f.cupboardOpen = true;
    game.selected = null;
    sfx('unlock');
    say(game, '*', 'The brass key turns. Inside, on the shelf: a full can of lamp oil.');
    addLog(game, 'Unlocked the cupboard with the Brass Key.');
  } else if (game.selected) {
    sfx('wrong');
    say(game, '*', 'That will not open a locked cupboard.');
  } else {
    sfx('click');
    say(game, '*', 'Locked. The keyhole is brass, and shaped like the key in your pocket.');
  }
}

function clickStrongbox(game) {
  const f = game.flags;
  if (f.strongboxOpen) {
    if (!hasItem(game, 'flint')) {
      giveItem(game, 'flint');
      sfx('pickup');
      say(game, 'Wren', 'The flint striker — cold, sharp, and ready. Now the lamp.');
      addLog(game, 'Took the flint striker.');
    } else {
      say(game, '*', 'The strongbox stands open and empty.');
    }
    return;
  }
  sfx('click');
  game.code.open = true;
  game.code.digits = '';
  say(game, '*', 'A four-number dial. Bram said the code is the year the lamp was first lit.');
}

function clickLamp(game) {
  const f = game.flags;
  if (f.lampLit) {
    say(game, '*', 'The lamp burns bright and steady. The room is warm with its light.');
    return;
  }
  if (game.selected === 'oil' && !f.lampOiled) {
    f.lampOiled = true;
    game.selected = null;
    sfx('lamp');
    say(game, 'Wren', 'Oil poured in, wick trimmed. It only needs a spark now.');
    addLog(game, 'Oiled the lamp.');
    return;
  }
  if (game.selected === 'flint') {
    if (!f.lampOiled) {
      sfx('wrong');
      say(game, '*', 'A spark with nothing to catch. The lamp needs oil first — the cupboard, Wren.');
      return;
    }
    f.lampLit = true;
    game.selected = null;
    game.winAt = performance.now();
    sfx('spark');
    setTimeout(() => sfx('lamp'), 250);
    setTimeout(() => { sfx('horn'); }, 900);
    say(game, '*', 'The spark catches. The great lamp flares — light pours out over the sea!');
    addLog(game, 'The lamp is lit!');
    return;
  }
  if (game.selected) {
    sfx('wrong');
    say(game, '*', 'That will not help the lamp.');
    return;
  }
  if (!f.lampOiled) {
    say(game, '*', 'The great lamp, dark and cold. It needs oil — and then a spark.');
  } else {
    say(game, '*', 'The lamp is oiled and waiting. It only needs a spark now.');
  }
}

function clickStairs(game) {
  sfx('click');
  say(game, '*', 'The stairs down to the sleeping rooms. Not tonight — the lamp comes first.');
}

// The action that runs when Wren arrives at a hotspot (or at once, when the
// click needs no walk). Item use is decided here, not in the input layer.
export function hotspotAction(game, id) {
  if (game.flags.won) return;
  switch (id) {
    case 'bram': clickBram(game); break;
    case 'window': clickWindow(game); break;
    case 'logbook': clickLogbook(game); break;
    case 'cupboard': clickCupboard(game); break;
    case 'strongbox': clickStrongbox(game); break;
    case 'lamp': clickLamp(game); break;
    case 'stairs': clickStairs(game); break;
    default: break;
  }
}

// ---- Strongbox code panel ----
// A panel drawn over the scene: ten digit buttons and a clear button.
// Returns true when the click landed on the panel (consumed).

export function codePanelRects() {
  const rects = [];
  for (let d = 1; d <= 9; d++) {
    const col = (d - 1) % 3;
    const row = Math.floor((d - 1) / 3);
    rects.push({ d: String(d), x: 545 + col * 62, y: 240 + row * 56, w: 52, h: 46 });
  }
  rects.push({ d: '0', x: 545 + 62, y: 240 + 3 * 56, w: 52, h: 46 });
  rects.push({ d: 'C', x: 545 + 2 * 62, y: 240 + 3 * 56, w: 52, h: 46 });
  return rects;
}

export function clickCodePanel(game, x, y) {
  if (!game.code.open) return false;
  // Clicking outside the panel closes it.
  if (x < 500 || x > 780 || y < 170 || y > 480) {
    game.code.open = false;
    return true;
  }
  for (const r of codePanelRects()) {
    if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) {
      if (r.d === 'C') {
        game.code.digits = '';
        sfx('click');
        return true;
      }
      game.code.digits += r.d;
      sfx('click');
      if (game.code.digits.length === 4) {
        if (game.code.digits === CODE) {
          game.flags.strongboxOpen = true;
          game.code.open = false;
          sfx('unlock');
          say(game, '*', 'Click — 1897. The strongbox swings open, and inside lies the flint striker.');
          addLog(game, 'Opened the strongbox: 1897.');
        } else {
          sfx('wrong');
          say(game, '*', 'Nothing. That is not the year the lamp was first lit.');
          game.code.digits = '';
        }
      }
      return true;
    }
  }
  return true; // inside the panel but not on a button: still consumed
}

export function drawCodePanel(ctx, game) {
  if (!game.code.open) return;
  ctx.save();
  ctx.fillStyle = 'rgba(10,6,3,0.72)';
  ctx.fillRect(0, 0, 1280, 580);
  ctx.fillStyle = '#2c1c0e';
  ctx.beginPath(); ctx.roundRect(500, 170, 280, 310, 10); ctx.fill();
  ctx.strokeStyle = '#c9a86a';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(500, 170, 280, 310, 10); ctx.stroke();
  ctx.fillStyle = '#f2e6c8';
  ctx.font = 'bold 18px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('Iron Strongbox', 640, 200);
  ctx.font = 'italic 14px Georgia, serif';
  ctx.fillStyle = '#c9b98a';
  ctx.fillText('The year the lamp was first lit', 640, 222);
  // The four dial windows.
  ctx.font = 'bold 26px Georgia, serif';
  for (let i = 0; i < 4; i++) {
    const ch = game.code.digits[i] || '–';
    ctx.fillStyle = '#171008';
    ctx.beginPath(); ctx.roundRect(548 + i * 36, 232, 28, 36, 4); ctx.fill();
    ctx.fillStyle = '#ffe9a8';
    ctx.fillText(ch, 562 + i * 36, 259);
  }
  // Digit buttons.
  for (const r of codePanelRects()) {
    ctx.fillStyle = '#4a3419';
    ctx.beginPath(); ctx.roundRect(r.x, r.y, r.w, r.h, 6); ctx.fill();
    ctx.strokeStyle = '#c9a86a';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(r.x, r.y, r.w, r.h, 6); ctx.stroke();
    ctx.fillStyle = '#f2e6c8';
    ctx.font = 'bold 22px Georgia, serif';
    ctx.fillText(r.d, r.x + r.w / 2, r.y + 31);
  }
  ctx.textAlign = 'left';
  ctx.restore();
}
