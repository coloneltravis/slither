// src/index.js
import { Slither } from './slither';

document.addEventListener('DOMContentLoaded', () => {
    let game = Object.create(Slither);
    game.initGame();
});
