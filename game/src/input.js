// input.js — mouse and keyboard, the only controls.
// Hover answers at once (cursor + name tag); a click walks Wren over and
// then does the thing; clicking an inventory item picks it up, and clicking
// a hotspot with it uses it there. Escape puts the item away.

import { hotspotAt } from './hotspots.js';
import { inventoryAt } from './inventory.js';
import { clickDialogue } from './dialogue.js';
import { hotspotAction, walkTarget, clickCodePanel } from './puzzles.js';
import { ensureAudio, sfx } from './audio.js';

function toGameCoords(canvas, e) {
  const r = canvas.getBoundingClientRect();
  return {
    x: ((e.clientX - r.left) / r.width) * 1280,
    y: ((e.clientY - r.top) / r.height) * 720,
  };
}

export function attachInput(canvas, game) {
  canvas.addEventListener('mousemove', (e) => {
    const p = toGameCoords(canvas, e);
    game.mouse = p;
    if (p.y >= 580) { game.hover = null; canvas.style.cursor = 'default'; return; }
    const h = hotspotAt(p.x, p.y);
    game.hover = h ? h.id : null;
    canvas.style.cursor = h ? 'pointer' : 'default';
  });

  canvas.addEventListener('mouseleave', () => {
    game.hover = null;
    game.mouse = { x: -1, y: -1 };
  });

  canvas.addEventListener('mousedown', (e) => {
    ensureAudio();
    const p = toGameCoords(canvas, e);
    // The code panel eats scene clicks first — but the dialogue bar still
    // advances dialogue, so its line never traps the panel open.
    if (game.code.open) {
      if (p.y >= 580 && p.y < 650) {
        if (clickDialogue(game)) sfx('click');
        return;
      }
      clickCodePanel(game, p.x, p.y);
      return;
    }
    // Dialogue bar: advance the line.
    if (p.y >= 580 && p.y < 650) {
      if (clickDialogue(game)) sfx('click');
      return;
    }
    // Inventory strip: pick up / put away.
    if (p.y >= 650) {
      const id = inventoryAt(game, p.x, p.y);
      if (id) {
        game.selected = game.selected === id ? null : id;
        sfx('click');
      }
      return;
    }
    // The win panel's Play again button.
    if (game.flags.won) {
      if (p.x >= 540 && p.x <= 740 && p.y >= 420 && p.y <= 466) {
        window.__restartGame?.();
      }
      return;
    }
    // Dialogue still showing? Let the player finish it first.
    if (game.dialogue.length) {
      if (clickDialogue(game)) sfx('click');
      return;
    }
    const h = hotspotAt(p.x, p.y);
    if (!h) return;
    // Walk over, then do the thing — walking and using answer at once.
    game.wren.targetX = walkTarget(h.id);
    game.wren.moving = true;
    game.wren.onArrive = () => hotspotAction(game, h.id);
    // If Wren is already there, act immediately.
    if (Math.abs(game.wren.x - game.wren.targetX) < 4) {
      game.wren.moving = false;
      game.wren.onArrive = null;
      hotspotAction(game, h.id);
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      game.selected = null;
      game.code.open = false;
    }
    if (e.key === ' ' || e.key === 'Enter') {
      if (game.dialogue.length) { clickDialogue(game); sfx('click'); }
    }
  });
}
