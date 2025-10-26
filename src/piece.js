import { PIECES } from './constants.js';

function newPiece() {
  return PIECES[Math.floor(Math.random() * 7)];
}

console.log(newPiece());