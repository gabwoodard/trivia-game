#!/usr/bin/env node
import { program } from 'commander';
import gameState from '../src/lib/state.js';
import { mainMenu } from '../src/lib/game.js'; // named import

(async () => {
  try {
    await mainMenu(gameState);
  } catch (err) {
    console.error('Unexpected error:', err?.message || err);
    process.exit(1);
  }
})();

program.parse(process.argv);
