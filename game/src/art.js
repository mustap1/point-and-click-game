// art.js — paints the lamp room, the whole game in one picture.
// Everything is drawn with canvas shapes and gradients: no image files,
// so the scene is the code's own art. The lamp is the focal point; when it
// is lit the room warms and a beam sweeps the sea through the window.

// Fixed stars, so every render — and every screenshot — looks the same.
const STARS = [
  [150, 70, 1.6], [205, 45, 1.1], [255, 95, 1.4], [120, 130, 1.0], [290, 60, 1.2],
  [175, 150, 0.9], [235, 130, 1.3], [90, 90, 1.1], [310, 120, 0.9], [265, 155, 1.0],
];

function woodWall(ctx) {
  const g = ctx.createLinearGradient(0, 0, 0, 480);
  g.addColorStop(0, '#5a3d24');
  g.addColorStop(1, '#3d2716');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1280, 480);
  // Planks and grain.
  ctx.strokeStyle = 'rgba(0,0,0,0.25)';
  ctx.lineWidth = 2;
  for (let y = 40; y < 480; y += 56) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1280, y); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(255,220,160,0.05)';
  for (let i = 0; i < 26; i++) {
    const y = 18 + ((i * 67) % 460);
    const x = (i * 173) % 1200;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.bezierCurveTo(x + 40, y + 4, x + 90, y - 4, x + 130, y + 2); ctx.stroke();
  }
  // Warm wainscot line.
  ctx.fillStyle = '#2c1c0e';
  ctx.fillRect(0, 452, 1280, 8);
}

function woodFloor(ctx) {
  const g = ctx.createLinearGradient(0, 480, 0, 580);
  g.addColorStop(0, '#6b4a2c');
  g.addColorStop(1, '#4a3018');
  ctx.fillStyle = g;
  ctx.fillRect(0, 480, 1280, 100);
  ctx.strokeStyle = 'rgba(0,0,0,0.3)';
  ctx.lineWidth = 2;
  for (let x = 60; x < 1280; x += 130) {
    ctx.beginPath(); ctx.moveTo(x, 480); ctx.lineTo(x - 24, 580); ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(0, 530); ctx.lineTo(1280, 530); ctx.stroke();
  // A worn rug where Wren walks.
  ctx.fillStyle = '#7a2f2f';
  ctx.beginPath(); ctx.ellipse(640, 545, 280, 26, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#c9a86a';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(640, 545, 262, 21, 0, 0, Math.PI * 2); ctx.stroke();
}

function roundWindow(ctx, game) {
  const cx = 215, cy = 165, r = 118;
  // Brass ring.
  ctx.fillStyle = '#8a6a2f';
  ctx.beginPath(); ctx.arc(cx, cy, r + 12, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#1b2a4a';
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  ctx.save();
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.clip();
  // Night sky, moon, sea.
  const sky = ctx.createLinearGradient(0, cy - r, 0, cy + r);
  sky.addColorStop(0, '#0d1830');
  sky.addColorStop(1, '#274b6d');
  ctx.fillStyle = sky;
  ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  ctx.fillStyle = '#fff8d6';
  for (const [sx, sy, sr] of STARS) { ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI * 2); ctx.fill(); }
  // Moon.
  ctx.fillStyle = '#f4ead0';
  ctx.beginPath(); ctx.arc(285, 95, 24, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#d9cba6';
  ctx.beginPath(); ctx.arc(277, 89, 5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(293, 102, 4, 0, Math.PI * 2); ctx.fill();
  // Sea.
  ctx.fillStyle = '#16324a';
  ctx.fillRect(cx - r, cy + 38, r * 2, r);
  ctx.strokeStyle = 'rgba(220,235,255,0.35)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 4; i++) {
    const wy = cy + 55 + i * 16;
    ctx.beginPath(); ctx.moveTo(cx - r + 12, wy);
    ctx.bezierCurveTo(cx - 60, wy - 5, cx + 20, wy + 5, cx + r - 12, wy); ctx.stroke();
  }
  // The Meridian, far out, lamps lit.
  const shipX = game.flags.lampLit ? 150 : 185;
  ctx.fillStyle = '#0a0f1c';
  ctx.beginPath(); ctx.moveTo(shipX - 34, cy + 62); ctx.lineTo(shipX + 34, cy + 62);
  ctx.lineTo(shipX + 26, cy + 74); ctx.lineTo(shipX - 26, cy + 74); ctx.closePath(); ctx.fill();
  ctx.fillRect(shipX - 4, cy + 34, 4, 28);
  ctx.fillStyle = '#ffd977';
  ctx.beginPath(); ctx.arc(shipX - 18, cy + 58, 2.4, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(shipX + 8, cy + 58, 2.4, 0, Math.PI * 2); ctx.fill();
  // The beam, once the lamp burns, sweeps across the glass.
  if (game.flags.lampLit) {
    const a = game.beamAngle;
    ctx.save();
    ctx.globalAlpha = 0.35;
    ctx.fillStyle = '#ffe9a8';
    ctx.beginPath();
    ctx.moveTo(cx + 60, cy - 20);
    ctx.lineTo(cx + 60 + Math.cos(a) * 260, cy - 20 + Math.sin(a) * 260);
    ctx.lineTo(cx + 60 + Math.cos(a + 0.35) * 260, cy - 20 + Math.sin(a + 0.35) * 260);
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  ctx.restore();
  // Cross mullions.
  ctx.strokeStyle = '#8a6a2f';
  ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(cx - r, cy); ctx.lineTo(cx + r, cy); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx, cy - r); ctx.lineTo(cx, cy + r); ctx.stroke();
}

function deskAndLogbook(ctx, game) {
  // Desk under the window.
  ctx.fillStyle = '#4c3018';
  ctx.fillRect(96, 420, 210, 16);
  ctx.fillRect(106, 436, 12, 44);
  ctx.fillRect(284, 436, 12, 44);
  ctx.fillStyle = '#5d3c1f';
  ctx.fillRect(96, 420, 210, 6);
  // Logbook, open, cream pages.
  ctx.save();
  ctx.translate(200, 408);
  ctx.rotate(-0.06);
  ctx.fillStyle = '#7a1f1f';
  ctx.fillRect(-52, -14, 104, 30);
  ctx.fillStyle = '#f2e6c8';
  ctx.fillRect(-48, -11, 48, 24);
  ctx.fillRect(2, -11, 46, 24);
  ctx.strokeStyle = '#8a7a55';
  ctx.lineWidth = 1;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath(); ctx.moveTo(-42, -5 + i * 5); ctx.lineTo(-6, -5 + i * 5); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(8, -5 + i * 5); ctx.lineTo(42, -5 + i * 5); ctx.stroke();
  }
  ctx.restore();
  // Inkwell and quill.
  ctx.fillStyle = '#1c1c26';
  ctx.beginPath(); ctx.arc(268, 414, 7, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#e8e0c8';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(276, 420); ctx.quadraticCurveTo(292, 398, 300, 384); ctx.stroke();
}

function cupboard(ctx, game) {
  const open = game.flags.cupboardOpen;
  ctx.fillStyle = '#54341a';
  ctx.fillRect(360, 150, 150, 300);
  ctx.fillStyle = '#6b4423';
  ctx.fillRect(368, 158, 134, 284);
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 2;
  ctx.strokeRect(368, 158, 134, 284);
  ctx.beginPath(); ctx.moveTo(435, 158); ctx.lineTo(435, 442); ctx.stroke();
  // Brass knobs and keyhole.
  ctx.fillStyle = '#c9a86a';
  ctx.beginPath(); ctx.arc(424, 300, 6, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(446, 300, 6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#2c1c0e';
  ctx.beginPath(); ctx.arc(435, 322, 4, 0, Math.PI * 2); ctx.fill();
  ctx.fillRect(433, 322, 4, 8);
  if (open) {
    // Door swung open: dark inside, oil can on the shelf.
    ctx.fillStyle = '#1d1208';
    ctx.fillRect(372, 162, 62, 276);
    ctx.fillStyle = '#3a2c14';
    ctx.fillRect(372, 300, 62, 6);
    if (!game.inventory.includes('oil') && !game.flags.lampOiled) {
      drawOilCan(ctx, 403, 272, 1);
    }
  }
}

export function drawOilCan(ctx, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = '#b8b8c0';
  ctx.beginPath(); ctx.roundRect(-16, -12, 32, 26, 5); ctx.fill();
  ctx.fillStyle = '#8f8f9a';
  ctx.fillRect(-16, -16, 10, 6);
  ctx.beginPath(); ctx.moveTo(14, -8); ctx.lineTo(28, -18); ctx.lineTo(28, -4); ctx.lineTo(14, 2); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#5d3c1f';
  ctx.fillRect(-14, -6, 6, 14);
  ctx.restore();
}

function strongbox(ctx, game) {
  // Crate, clear of Bram.
  ctx.fillStyle = '#5d3c1f';
  ctx.fillRect(1000, 420, 140, 60);
  ctx.strokeStyle = 'rgba(0,0,0,0.3)';
  ctx.lineWidth = 2;
  ctx.strokeRect(1000, 420, 140, 60);
  ctx.beginPath(); ctx.moveTo(1000, 420); ctx.lineTo(1140, 480); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(1140, 420); ctx.lineTo(1000, 480); ctx.stroke();
  // Iron strongbox on top.
  const open = game.flags.strongboxOpen;
  ctx.fillStyle = '#3a3f4a';
  ctx.beginPath(); ctx.roundRect(1025, 372, 90, 50, 6); ctx.fill();
  ctx.fillStyle = '#565d6e';
  ctx.fillRect(1025, 372, 90, 12);
  ctx.fillStyle = '#c9a86a';
  ctx.beginPath(); ctx.arc(1070, 402, 8, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#2c1c0e';
  ctx.beginPath(); ctx.arc(1070, 402, 3, 0, Math.PI * 2); ctx.fill();
  if (open) {
    ctx.fillStyle = '#14161f';
    ctx.fillRect(1032, 380, 76, 8);
    if (!game.inventory.includes('flint')) {
      // Flint striker glinting inside.
      ctx.fillStyle = '#d7d7de';
      ctx.beginPath(); ctx.moveTo(1052, 384); ctx.lineTo(1070, 376); ctx.lineTo(1088, 384); ctx.closePath(); ctx.fill();
    }
  }
}

function greatLamp(ctx, game) {
  const lit = game.flags.lampLit;
  const oiled = game.flags.lampOiled;
  // Pedestal.
  ctx.fillStyle = '#4a3419';
  ctx.fillRect(820, 420, 130, 60);
  ctx.fillStyle = '#5d4423';
  ctx.fillRect(812, 412, 146, 12);
  // Brass stand.
  ctx.fillStyle = '#8a6a2f';
  ctx.fillRect(872, 330, 26, 84);
  ctx.beginPath(); ctx.arc(885, 330, 16, 0, Math.PI * 2); ctx.fill();
  // Fresnel lens: stacked glass rings.
  const cx = 885, cy = 250, r = 78;
  const glow = ctx.createRadialGradient(cx, cy, 10, cx, cy, r + 60);
  if (lit) {
    glow.addColorStop(0, 'rgba(255,230,150,0.95)');
    glow.addColorStop(0.4, 'rgba(255,200,90,0.45)');
    glow.addColorStop(1, 'rgba(255,200,90,0)');
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(cx, cy, r + 60, 0, Math.PI * 2); ctx.fill();
  } else if (oiled) {
    glow.addColorStop(0, 'rgba(200,170,90,0.25)');
    glow.addColorStop(1, 'rgba(200,170,90,0)');
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(cx, cy, r + 30, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = lit ? '#ffe9a8' : '#9aa4b0';
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  // Fresnel rings.
  ctx.strokeStyle = '#6a5a2a';
  ctx.lineWidth = 4;
  for (let i = 1; i <= 3; i++) {
    ctx.beginPath(); ctx.arc(cx, cy, (r * i) / 3.4, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(cx - r, cy); ctx.lineTo(cx + r, cy); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx, cy - r); ctx.lineTo(cx, cy + r); ctx.stroke();
  // Brass housing ring, so the lens reads as a lamp, not a target.
  ctx.strokeStyle = '#8a6a2f';
  ctx.lineWidth = 9;
  ctx.beginPath(); ctx.arc(cx, cy, r + 5, 0, Math.PI * 2); ctx.stroke();
  // Domed cap and chimney on top.
  ctx.fillStyle = '#8a6a2f';
  ctx.beginPath(); ctx.arc(cx, cy - r - 2, 34, Math.PI, 0); ctx.fill();
  ctx.fillRect(cx - 34, cy - r - 4, 68, 6);
  ctx.fillRect(cx - 8, cy - r - 30, 16, 26);
  ctx.fillStyle = '#6a5a2a';
  ctx.fillRect(cx - 12, cy - r - 32, 24, 5);
  // Side brackets tying the housing to the stand.
  ctx.fillStyle = '#8a6a2f';
  ctx.fillRect(cx - r - 12, cy - 8, 14, 16);
  ctx.fillRect(cx + r - 2, cy - 8, 14, 16);
  if (lit) {
    // The beam, sweeping out of the lamp across the room.
    ctx.save();
    ctx.globalAlpha = 0.28;
    ctx.fillStyle = '#ffe9a8';
    const a = game.beamAngle;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(a - 0.14) * 500, cy + Math.sin(a - 0.14) * 500);
    ctx.lineTo(cx + Math.cos(a + 0.14) * 500, cy + Math.sin(a + 0.14) * 500);
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }
}

function stairs(ctx) {
  // Four steps climbing up the right edge, with a handrail.
  ctx.fillStyle = '#54341a';
  for (let i = 0; i < 4; i++) {
    ctx.fillRect(1216 + i * 16, 480 - 14 * (i + 1), 16, 14 * (i + 1));
  }
  ctx.strokeStyle = '#2c1c0e';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(1216, 466); ctx.lineTo(1280, 410); ctx.stroke();
}

// Warm lamplight wash over the whole room once lit.
function litWash(ctx, game) {
  if (!game.flags.lampLit) return;
  const g = ctx.createRadialGradient(885, 250, 40, 885, 250, 700);
  g.addColorStop(0, 'rgba(255,210,110,0.16)');
  g.addColorStop(1, 'rgba(255,210,110,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1280, 580);
}

export function drawRoom(ctx, game) {
  woodWall(ctx);
  roundWindow(ctx, game);
  deskAndLogbook(ctx, game);
  cupboard(ctx, game);
  strongbox(ctx, game);
  stairs(ctx);
  greatLamp(ctx, game);
  woodFloor(ctx);
  litWash(ctx, game);
}
