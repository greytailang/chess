// Short, conservative continuations for the standard starting position.
const lines=[
 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6',
 'e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5',
 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7',
 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6',
 'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4',
 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3',
 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4',
 'e4 c5 Nc3 Nc6 Nf3',
 'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5',
 'e4 c6 d4 d5 e5 Bf5 Nf3',
 'e4 e6 d4 d5 Nc3 Nf6 e5 Nfd7',
 'e4 e6 d4 d5 e5 c5 c3 Nc6',
 'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7',
 'd4 d5 c4 c6 Nf3 Nf6 Nc3',
 'd4 d5 Nf3 Nf6 Bf4 e6 e3',
 'd4 Nf6 c4 e6 Nc3 Bb4',
 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6',
 'c4 e5 Nc3 Nf6 g3',
 'c4 Nf6 Nc3 e5',
 'Nf3 d5 d4 Nf6',
 'Nf3 Nf6 g3 g6 Bg2 Bg7',
].map(line=>line.split(' '));

export function opponentOpeningMoves(history){
 const prefix=history.map(move=>typeof move==='string'?move:move.san);
 return new Set(lines.filter(line=>line.length>prefix.length&&prefix.every((move,i)=>line[i]===move))
  .map(line=>line[prefix.length]));
}
