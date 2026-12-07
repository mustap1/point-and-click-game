// dialogue.js — the dialogue bar at the bottom of the screen.
// Lines queue up and type out letter by letter; a click finishes the line,
// the next click moves on. The speaker's name is always shown, so the
// player always knows who is talking — Wren, Bram, or the room itself.

// Say a line. A "*" speaker is narration.
export function say(game, speaker, text) {
  game.dialogue.push({ speaker, text });
  if (game.typing.done && game.dialogue.length === 1) startTyping(game);
}

function startTyping(game) {
  const line = game.dialogue[0];
  if (!line) { game.typing.done = true; return; }
  game.typing = { text: line.text, shown: 0, done: false };
}

export function updateDialogue(game, dt) {
  if (game.typing.done || !game.dialogue.length) return;
  game.typing.shown += dt * 55; // letters per second
  if (game.typing.shown >= game.typing.text.length) {
    game.typing.shown = game.typing.text.length;
    game.typing.done = true;
  }
}

// Returns true when a click was consumed by the dialogue bar.
export function clickDialogue(game) {
  if (!game.dialogue.length) return false;
  if (!game.typing.done) {
    game.typing.shown = game.typing.text.length;
    game.typing.done = true;
    return true;
  }
  game.dialogue.shift();
  if (game.dialogue.length) startTyping(game);
  else game.typing = { text: '', shown: 0, done: true };
  return true;
}

export function drawDialogue(ctx, game) {
  // Bar.
  ctx.fillStyle = '#171008';
  ctx.fillRect(0, 580, 1280, 70);
  ctx.fillStyle = '#8a6a2f';
  ctx.fillRect(0, 580, 1280, 3);
  const line = game.dialogue[0];
  if (!line) {
    ctx.fillStyle = '#9a8a6a';
    ctx.font = 'italic 17px Georgia, serif';
    ctx.fillText('Click on something in the room — or on Bram, if you want advice.', 28, 622);
    return;
  }
  const speaker = line.speaker === '*' ? '' : line.speaker + ': ';
  const shown = line.text.slice(0, Math.floor(game.typing.shown));
  ctx.font = 'bold 19px Georgia, serif';
  ctx.fillStyle = line.speaker === 'Bram' ? '#9ec4e8' : line.speaker === 'Wren' ? '#f0b0a0' : '#c9b98a';
  ctx.fillText(speaker, 28, 612);
  const sx = 28 + ctx.measureText(speaker).width;
  ctx.font = '19px Georgia, serif';
  ctx.fillStyle = '#f2e6c8';
  // Word-wrap the shown text to two lines.
  const words = shown.split(' ');
  let lineText = '';
  let y = 612;
  for (const w of words) {
    const test = lineText ? lineText + ' ' + w : w;
    if (ctx.measureText(test).width > 1220 - sx && lineText) {
      ctx.fillText(lineText, sx, y);
      lineText = w;
      y = 636;
    } else lineText = test;
  }
  ctx.fillText(lineText, sx, y);
  if (game.typing.done) {
    ctx.fillStyle = '#9a8a6a';
    ctx.font = '14px Georgia, serif';
    ctx.fillText('click to continue ▸', 1150, 640);
  }
}
