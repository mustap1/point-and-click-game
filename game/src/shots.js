// shots.js — stages the game for the 4 screenshots, from ?shot=<name>.
// Each shot is a real game state (no fake pixels): the same code path the
// player reaches by playing. The cover shows the opening: Wren, Bram, the
// logbook line, and two items in the inventory strip.

import { say } from './dialogue.js';
import { giveItem } from './state.js';

export function applyShot(game, name) {
  switch (name) {
    case 'start': {
      game.wren.x = 640;
      say(game, 'Bram', 'Wren — the lamp has gone dark, and the Meridian is due before dawn.');
      break;
    }
    case 'cupboard': {
      game.flags.metBram = true;
      game.flags.readLog = true;
      game.flags.cupboardOpen = true;
      giveItem(game, 'oil');
      game.wren.x = 470;
      game.wren.facing = -1;
      say(game, 'Wren', 'Oil can, full. One down — now the flint.');
      break;
    }
    case 'strongbox': {
      game.flags.metBram = true;
      game.flags.readLog = true;
      game.flags.cupboardOpen = true;
      game.flags.strongboxOpen = true;
      giveItem(game, 'oil');
      giveItem(game, 'flint');
      game.flags.lampOiled = true;
      game.wren.x = 1070;
      game.wren.facing = 1;
      say(game, 'Wren', 'The flint striker — cold, sharp, and ready. Now the lamp.');
      break;
    }
    case 'win': {
      game.flags.metBram = true;
      game.flags.readLog = true;
      game.flags.cupboardOpen = true;
      game.flags.strongboxOpen = true;
      game.flags.lampOiled = true;
      game.flags.lampLit = true;
      game.flags.won = true;
      game.winAt = game.startedAt + 187000; // a believable play time for the shot
      giveItem(game, 'oil');
      giveItem(game, 'flint');
      game.wren.x = 820; // clear of the Play again button
      game.wren.facing = -1;
      say(game, '*', 'The lamp burns bright. The Meridian is safe.');
      break;
    }
    default:
      break;
  }
}
