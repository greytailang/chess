import {Chess} from './chess.mjs';

const ids=(values,cap)=>Array.isArray(values)?[...new Set(values.filter(i=>
 Number.isInteger(i)&&i>=0&&i<cap))].sort((a,b)=>a-b):[];
const results=['你已认输','黑方获胜 · 将死','白方获胜 · 将死','和棋 · 逼和','和棋','棋局已结束'];

export function gameKey(game){
 return JSON.stringify([game.time,game.fen,game.san]);
}

export function compactGame(game){
 return {time:game.time,fen:game.fen,san:game.history.map(move=>move.san),player:game.player,result:game.result};
}

export function expandGame(game){
 const position=new Chess(game.fen);
 for(const san of game.san)position.move(san,{strict:true});
 return {time:game.time,fen:game.fen,history:position.history({verbose:true}),player:game.player,result:game.result};
}

function cleanGames(values){
 if(!Array.isArray(values))return [];
 return values.slice(0,3).flatMap(game=>{
  if(!Number.isSafeInteger(game?.time)||game.time<0||typeof game.fen!=='string'||game.fen.length>120||
   !['w','b'].includes(game.player)||!results.includes(game.result)||!Array.isArray(game.san)||
   !game.san.length||game.san.length>16000||!game.san.every(san=>typeof san==='string'&&san.length<=10))return [];
  try{return [compactGame(expandGame(game))]}catch{return []}
 });
}

function cleanRating(value){
 if(!Number.isInteger(value?.elo)||value.elo<250||value.elo>2000||
    !Number.isSafeInteger(value.games)||value.games<0)return null;
 return {elo:value.elo,games:value.games,
  recommendation:Number.isInteger(value.recommendation)&&value.recommendation>=600&&value.recommendation<=2000?value.recommendation:undefined,
  updated:Number.isSafeInteger(value.updated)&&value.updated>0?value.updated:0};
}

export function normalizeProgress(value={}){
 return {
  openings:ids(value.openings,1000),
  studies:ids(value.studies,300),
  recent:cleanGames(value.recent),
  rating:cleanRating(value.rating)
 };
}

export function mergeProgress(saved,incoming){
 const a=saved.rating,b=incoming.rating;
 const newer=b&&(!a||b.games>a.games||(b.games===a.games&&b.updated>a.updated));
 const recentByKey=new Map([...saved.recent,...incoming.recent].map(game=>[gameKey(game),game]));
 return {
  openings:ids([...saved.openings,...incoming.openings],1000),
  studies:ids([...saved.studies,...incoming.studies],300),
  recent:[...recentByKey.values()].sort((a,b)=>b.time-a.time||gameKey(a).localeCompare(gameKey(b))).slice(0,3),
  rating:newer?b:a
 };
}
