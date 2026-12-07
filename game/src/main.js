// main.js — boots "The Last Lighthouse" and runs its loop.
// One room, one night, one lamp: Wren, the keeper's apprentice, must relight
// the great lamp before the ship Meridian reaches the rocks. Talk to Bram,
// read the logbook, open the cupboard with the brass key, crack the
// strongbox with the year the lamp was first lit, oil the lamp, strike the
// flint — and the light comes back.

import { newGame, resetGame } from './state.js';
import { drawRoom } from './art.js';
import { drawWren, drawBram, updateWalk } from './character.js';
import { drawHotspotGlow } from './hotspots.js';
import { drawDialogue, updateDialogue } from './dialogue.js';
import { drawInventory } from './inventory.js';
import { drawCodePanel } from './puzzles.js';
import { applyShot } from './shots.js';
import { attachInput } from './input.js';
import { sfx } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

const game = newGame();
window.__game = game; // exposed for play-testing (screenshots, self-checks)
window.__restartGame = () => {
  resetGame(game);
  sfx('click');
};

// A ?shot=<name> query stages the game for screenshots (see shots.js).
const shot = new URLSearchParams(location.search).get('shot');
if (shot) applyShot(game, shot);

attachInput(canvas, game);

let last = performance.now();

function update(dt) {
  updateWalk(game, dt);
  updateDialogue(game, dt);
  // The beam sweeps while the lamp burns.
  if (game.flags.lampLit) {
    game.beamAngle += dt * 0.55;
    if (game.beamAngle > 0.9) game.beamAngle = -0.9;
  }
  // Win a breath after the lamp lights, so the player sees it catch.
  if (game.flags.lampLit && !game.flags.won && performance.now() - game.winAt > 1400) {
    game.flags.won = true;
    sfx('win');
  }
}

function drawWinPanel() {
  if (!game.flags.won) return;
  ctx.save();
  ctx.fillStyle = 'rgba(10,6,3,0.55)';
  ctx.fillRect(0, 0, 1280, 580);
  ctx.fillStyle = '#f2e6c8';
  ctx.font = 'bold 44px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('The Lamp Burns Bright', 640, 230);
  ctx.font = 'italic 22px Georgia, serif';
  ctx.fillStyle = '#ffe9a8';
  ctx.fillText('The beam finds the Meridian, and the ship turns safe toward the shore.', 640, 272);
  const secs = Math.max(1, Math.round((game.winAt - game.startedAt) / 1000));
  const timeText = secs >= 60
    ? `${Math.floor(secs / 60)} minute${Math.floor(secs / 60) === 1 ? '' : 's'} ${secs % 60} seconds`
    : `${secs} second${secs === 1 ? '' : 's'}`;
  ctx.font = '19px Georgia, serif';
  ctx.fillStyle = '#c9b98a';
  ctx.fillText(`The light came back in ${timeText}. Bram is already writing it in the logbook.`, 640, 308);
  // Play again.
  ctx.fillStyle = '#4a3419';
  ctx.beginPath(); ctx.roundRect(540, 420, 200, 46, 8); ctx.fill();
  ctx.strokeStyle = '#c9a86a';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(540, 420, 200, 46, 8); ctx.stroke();
  ctx.fillStyle = '#ffe9a8';
  ctx.font = 'bold 20px Georgia, serif';
  ctx.fillText('Play again', 640, 449);
  ctx.textAlign = 'left';
  ctx.restore();
}

function drawEventLog() {
  // The last few things that happened, small in the corner of the room.
  ctx.save();
  ctx.font = 'italic 14px Georgia, serif';
  ctx.textAlign = 'right';
  game.log.forEach((line, i) => {
    ctx.fillStyle = `rgba(242,230,200,${0.75 - i * 0.16})`;
    ctx.fillText(line, 1270, 24 + i * 20);
  });
  ctx.restore();
}

function render() {
  drawRoom(ctx, game);
  drawBram(ctx, game);
  drawWren(ctx, game);
  drawHotspotGlow(ctx, game);
  drawEventLog();
  drawDialogue(ctx, game);
  drawInventory(ctx, game);
  drawCodePanel(ctx, game);
  drawWinPanel();
}

function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  update(dt);
  render();
  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);
