// inventory.js — the inventory strip along the very bottom of the screen.
// Click an item to pick it up (it lifts and follows the cursor in spirit —
// here it highlights), then click a hotspot to use it there. Click again to
// put it back. The strip always shows at least the Brass Key and the Pocket
// Watch, so the first screenshot already reads as a point-and-click game.

import { ITEMS } from './state.js';

const STRIP_Y = 650;
const SLOT = 64;

function slotX(i) {
  return 24 + i * (SLOT + 10);
}

export function drawInventory(ctx, game) {
  ctx.fillStyle = '#100b06';
  ctx.fillRect(0, STRIP_Y, 1280, 70);
  ctx.fillStyle = '#8a6a2f';
  ctx.fillRect(0, STRIP_Y, 1280, 2);
  game.inventory.forEach((id, i) => {
    const x = slotX(i);
    const y = STRIP_Y + 6;
    const selected = game.selected === id;
    ctx.fillStyle = selected ? '#4a3419' : '#241a10';
    ctx.beginPath(); ctx.roundRect(x, y, SLOT, 54, 6); ctx.fill();
    ctx.strokeStyle = selected ? '#ffd977' : '#6a5a2a';
    ctx.lineWidth = selected ? 3 : 2;
    ctx.beginPath(); ctx.roundRect(x, y, SLOT, 54, 6); ctx.stroke();
    drawItemIcon(ctx, id, x + SLOT / 2, y + 21);
    ctx.fillStyle = selected ? '#ffe9a8' : '#d8c8a0';
    ctx.font = '11px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(ITEMS[id].name, x + SLOT / 2, y + 48);
    ctx.textAlign = 'left';
  });
  // What the selected item is, in one line.
  if (game.selected) {
    ctx.fillStyle = '#c9b98a';
    ctx.font = 'italic 15px Georgia, serif';
    ctx.fillText(`${ITEMS[game.selected].name} — ${ITEMS[game.selected].blurb}  (click a hotspot to use it, or click it again to put it away)`, 340, STRIP_Y + 44);
  } else if (game.hover) {
    ctx.fillStyle = '#9a8a6a';
    ctx.font = 'italic 15px Georgia, serif';
    ctx.fillText('Click an item, then click something in the room to use it there.', 340, STRIP_Y + 44);
  }
}

export function drawItemIcon(ctx, id, cx, cy) {
  ctx.save();
  ctx.translate(cx, cy);
  switch (id) {
    case 'key': {
      ctx.strokeStyle = '#d8b25e';
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(-6, 0, 8, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(2, 0); ctx.lineTo(16, 0); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(12, 0); ctx.lineTo(12, 6); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(16, 0); ctx.lineTo(16, 6); ctx.stroke();
      break;
    }
    case 'watch': {
      ctx.fillStyle = '#d8b25e';
      ctx.beginPath(); ctx.arc(0, 0, 11, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f2e6c8';
      ctx.beginPath(); ctx.arc(0, 0, 8, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#2c1c0e';
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -5); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(4, 2); ctx.stroke();
      ctx.fillStyle = '#d8b25e';
      ctx.fillRect(-2, -14, 4, 4);
      break;
    }
    case 'oil': {
      ctx.fillStyle = '#b8b8c0';
      ctx.beginPath(); ctx.roundRect(-11, -8, 22, 18, 4); ctx.fill();
      ctx.fillStyle = '#8f8f9a';
      ctx.fillRect(-11, -11, 7, 4);
      ctx.beginPath(); ctx.moveTo(10, -5); ctx.lineTo(19, -12); ctx.lineTo(19, -2); ctx.lineTo(10, 2); ctx.closePath(); ctx.fill();
      break;
    }
    case 'flint': {
      ctx.fillStyle = '#8a8f9a';
      ctx.beginPath(); ctx.moveTo(-12, 6); ctx.lineTo(-2, -10); ctx.lineTo(10, -6); ctx.lineTo(12, 6); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#ffd977';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-8, -4); ctx.lineTo(8, -8); ctx.stroke();
      break;
    }
    default:
      ctx.fillStyle = '#888';
      ctx.fillRect(-8, -8, 16, 16);
  }
  ctx.restore();
}

// Returns the item id clicked in the strip, or null.
export function inventoryAt(game, x, y) {
  if (y < STRIP_Y + 6 || y > STRIP_Y + 60) return null;
  for (let i = 0; i < game.inventory.length; i++) {
    const sx = slotX(i);
    if (x >= sx && x <= sx + SLOT) return game.inventory[i];
  }
  return null;
}
