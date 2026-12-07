// hotspots.js — what Wren can click on, and what the cursor says about it.
// A hotspot is a named rect in the scene. Hovering one shows its name and a
// hand cursor — the cursor answers back before the player commits a click.
// The lamp is the goal; Bram is the memory; the rest are the puzzle chain.

export const HOTSPOTS = [
  {
    id: 'window', name: 'Round Window', x: 97, y: 47, w: 236, h: 236,
    hint: 'The sea, the moon — and the Meridian, waiting out there.',
  },
  {
    id: 'lamp', name: 'The Great Lamp', x: 795, y: 160, w: 180, h: 260,
    hint: 'The great lamp. Dark, cold, and the whole night depends on it.',
  },
  {
    id: 'cupboard', name: 'Cupboard', x: 360, y: 150, w: 150, h: 300,
    hint: 'The oil cupboard. Locked — a brass keyhole glints in the door.',
  },
  {
    id: 'logbook', name: "Bram's Logbook", x: 140, y: 380, w: 170, h: 55,
    hint: "Bram's logbook, open on the desk. Forty years of nights in it.",
  },
  {
    id: 'strongbox', name: 'Iron Strongbox', x: 1020, y: 368, w: 120, h: 112,
    hint: 'An iron strongbox, shut with a four-number dial.',
  },
  {
    id: 'bram', name: 'Bram, the Keeper', x: 1150, y: 380, w: 80, h: 120,
    hint: 'Bram, keeper of this light for forty years.',
  },
  {
    id: 'stairs', name: 'Stairs Down', x: 1235, y: 300, w: 45, h: 180,
    hint: 'The stairs down to the sleeping rooms. Not tonight — the lamp comes first.',
  },
];

export function hotspotAt(x, y) {
  for (let i = HOTSPOTS.length - 1; i >= 0; i--) {
    const h = HOTSPOTS[i];
    if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h;
  }
  return null;
}

// A soft golden outline on the hovered hotspot, so it looks usable.
export function drawHotspotGlow(ctx, game) {
  const h = HOTSPOTS.find((s) => s.id === game.hover);
  if (!h || game.flags.won) return;
  ctx.save();
  ctx.strokeStyle = 'rgba(255,217,119,0.85)';
  ctx.lineWidth = 3;
  ctx.setLineDash([8, 6]);
  ctx.strokeRect(h.x - 4, h.y - 4, h.w + 8, h.h + 8);
  ctx.setLineDash([]);
  // The name tag under the cursor.
  const label = h.name;
  ctx.font = 'bold 17px Georgia, serif';
  const tw = ctx.measureText(label).width;
  const lx = Math.min(Math.max(game.mouse.x - tw / 2, 8), 1280 - tw - 20);
  const ly = Math.max(game.mouse.y - 34, 8);
  ctx.fillStyle = 'rgba(20,14,8,0.88)';
  ctx.beginPath(); ctx.roundRect(lx - 8, ly - 4, tw + 16, 26, 6); ctx.fill();
  ctx.fillStyle = '#ffe9a8';
  ctx.fillText(label, lx, ly + 15);
  ctx.restore();
}
