import { DEFAULT_POSITION } from './chess.mjs';

export function startingPosition(randomBackRank) {
 const pieces = [...'rnbqkbnr'];
 if (!randomBackRank) return DEFAULT_POSITION;

 // Both sides get the same arrangement. Keep one bishop on each square color.
 let rank;
 do {
  for (let i = pieces.length - 1; i > 0; i--) {
   const j = Math.floor(Math.random() * (i + 1));
   [pieces[i], pieces[j]] = [pieces[j], pieces[i]];
  }
  rank = pieces.join('');
 } while (
  rank.indexOf('b') % 2 === rank.lastIndexOf('b') % 2 ||
  rank.indexOf('k') < rank.indexOf('r') ||
  rank.indexOf('k') > rank.lastIndexOf('r') ||
  rank === 'rnbqkbnr'
 );
 return rank + '/pppppppp/8/8/8/8/PPPPPPPP/' + rank.toUpperCase() + ' w - - 0 1';
}
