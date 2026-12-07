// character.js — draws Wren (the player) and Bram (the keeper), and walks Wren.
// Both read by silhouette: Wren is small with a red scarf and a bobbing step;
// Bram is tall, grey-bearded, blue-coated, and never leaves his post.

export function updateWalk(game, dt) {
  const w = game.wren;
  if (!w.moving) return;
  const speed = 270; // px per second
  const dx = w.targetX - w.x;
  const step = speed * dt;
  if (Math.abs(dx) <= step) {
    w.x = w.targetX;
    w.moving = false;
    if (w.onArrive) { const f = w.onArrive; w.onArrive = null; f(); }
    return;
  }
  w.x += Math.sign(dx) * step;
  w.facing = Math.sign(dx);
  w.step += dt * 12;
}

function drawWrenShape(ctx, x, y, facing, step, bob) {
  ctx.save();
  ctx.translate(x, y + bob);
  // Shadow.
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath(); ctx.ellipse(0, 2 - bob, 18, 5, 0, 0, Math.PI * 2); ctx.fill();
  const legSwing = Math.sin(step) * 6;
  // Legs.
  ctx.strokeStyle = '#2e2118';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-3, -26); ctx.lineTo(-3 + legSwing, 0); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(3, -26); ctx.lineTo(3 - legSwing, 0); ctx.stroke();
  // Brown coat.
  ctx.fillStyle = '#7a5230';
  ctx.beginPath();
  ctx.moveTo(-11, -52); ctx.quadraticCurveTo(0, -58, 11, -52);
  ctx.lineTo(13, -24); ctx.lineTo(-13, -24); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#5d3c1f';
  ctx.fillRect(-2, -52, 4, 28);
  // Arms.
  ctx.strokeStyle = '#7a5230';
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(-10, -48); ctx.lineTo(-16, -32 + Math.sin(step) * 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(10, -48); ctx.lineTo(16, -32 - Math.sin(step) * 2); ctx.stroke();
  // Head, hair, face.
  ctx.fillStyle = '#f0c8a0';
  ctx.beginPath(); ctx.arc(0, -60, 11, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#4a3018';
  ctx.beginPath(); ctx.arc(0, -63, 11, Math.PI, 0); ctx.fill();
  ctx.fillRect(-11, -63, 22, 4);
  // Eyes look where Wren faces.
  ctx.fillStyle = '#1c1c26';
  ctx.beginPath(); ctx.arc(4 * facing, -60, 1.8, 0, Math.PI * 2); ctx.fill();
  // Red scarf — the silhouette mark.
  ctx.strokeStyle = '#b03030';
  ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(-9, -52); ctx.lineTo(9, -52); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(6 * facing, -52); ctx.quadraticCurveTo(14 * facing, -44, 10 * facing, -36); ctx.stroke();
  ctx.restore();
}

export function drawWren(ctx, game) {
  const w = game.wren;
  const bob = w.moving ? Math.abs(Math.sin(w.step)) * -3 : 0;
  drawWrenShape(ctx, w.x, 500, w.facing, w.step, bob);
}

export function drawBram(ctx, game) {
  // Bram stands by the stairs, lantern in hand, watching the lamp.
  const x = 1185, y = 500;
  const sway = Math.sin(performance.now() / 1400) * 1.5;
  ctx.save();
  ctx.translate(x, y);
  // Shadow.
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath(); ctx.ellipse(0, 2, 24, 6, 0, 0, Math.PI * 2); ctx.fill();
  // Long blue coat.
  ctx.fillStyle = '#2f4a6b';
  ctx.beginPath();
  ctx.moveTo(-16, -96); ctx.quadraticCurveTo(0, -104, 16, -96);
  ctx.lineTo(20, -6); ctx.lineTo(-20, -6); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#22344d';
  ctx.fillRect(-3, -96, 6, 90);
  // Brass buttons.
  ctx.fillStyle = '#c9a86a';
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(0, -82 + i * 14, 2, 0, Math.PI * 2); ctx.fill(); }
  // Arms: one holds the lantern out.
  ctx.strokeStyle = '#2f4a6b';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-14, -88); ctx.lineTo(-24, -58); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(14, -88); ctx.lineTo(26 + sway, -62); ctx.stroke();
  // Lantern, gently glowing.
  ctx.fillStyle = '#8a6a2f';
  ctx.fillRect(22 + sway, -66, 14, 20);
  ctx.fillStyle = '#ffd977';
  ctx.fillRect(25 + sway, -62, 8, 12);
  ctx.fillStyle = 'rgba(255,217,119,0.25)';
  ctx.beginPath(); ctx.arc(29 + sway, -56, 20, 0, Math.PI * 2); ctx.fill();
  // Head and grey beard.
  ctx.fillStyle = '#e8c8a0';
  ctx.beginPath(); ctx.arc(0, -108, 13, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#d8d8d8';
  ctx.beginPath(); ctx.arc(0, -112, 13, Math.PI * 0.9, Math.PI * 2.1); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-10, -100); ctx.quadraticCurveTo(0, -82, 10, -100); ctx.lineTo(6, -112); ctx.lineTo(-6, -112); ctx.closePath(); ctx.fill();
  // Cap.
  ctx.fillStyle = '#2f4a6b';
  ctx.beginPath(); ctx.arc(0, -114, 13, Math.PI, 0); ctx.fill();
  ctx.fillRect(-14, -116, 28, 4);
  // Eyes.
  ctx.fillStyle = '#1c1c26';
  ctx.beginPath(); ctx.arc(-4, -108, 1.8, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(4, -108, 1.8, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
