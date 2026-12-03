import {Chess, Move, DEFAULT_POSITION} from './chess.mjs';
import {opponentOpeningMoves} from './opponent-opening-book.mjs';
const values={p:100,n:320,b:335,r:500,q:900,k:0};
function evaluate(game){
 let score=0;
 for(const piece of game.board().flat()){
  if(!piece) continue;
  const file=piece.square.charCodeAt(0)-97, rank=Number(piece.square[1])-1;
  const center=7-Math.abs(file-3.5)-Math.abs(rank-3.5);
  const advance=piece.color==='w'?rank:7-rank;
  let bonus=0;
  if(piece.type==='p') bonus=advance*7+center*4;
  if(piece.type==='n'||piece.type==='b') bonus=center*9+(advance>0?12:0);
  if(piece.type==='k') bonus=advance<2&&(file<3||file>5)?25:0;
  score+=(piece.color===game.turn()?1:-1)*(values[piece.type]+bonus);
 }
 return score;
}
// The search traverses already-validated moves without rebuilding SAN and FEN
// at every node. Repetition counts follow the same rules as Chess.move/undo.
class SearchBoard extends Chess {
 legalMoves(){return this._moves()}
 play(move){
  this._makeMove(move);
  this._incPositionCount();
 }
 unplay(){
  this._decPositionCount(this._hash);
  this._undoMove();
 }
}
const priority=move=>(move.captured?10*values[move.captured]-values[move.piece]:0)+(move.promotion?800:0);
const searchExpired=Symbol('search timed out');
function search(game,depth,alpha,beta,ply,deadline){
 if(performance.now()>=deadline)throw searchExpired;
 const moves=game.legalMoves();
 if(!moves.length) return game.isCheck()?-100000+ply:0;
 if(game.isDrawByFiftyMoves()||game.isInsufficientMaterial()||game.isThreefoldRepetition()) return 0;
 if(!depth) return evaluate(game);
 moves.sort((a,b)=>priority(b)-priority(a));
 for(const move of moves){
  game.play(move);
  let score;
  try{score=-search(game,depth-1,-beta,-alpha,ply+1,deadline)}
  finally{game.unplay()}
  if(score>=beta) return score;
  alpha=Math.max(alpha,score);
 }
 return alpha;
}
function rootMoves(game){
 return game.legalMoves().map(raw=>({raw,move:new Move(game,raw)}))
  .sort((a,b)=>priority(b.move)-priority(a.move)+40*(Number(b.move.san.includes('+'))-Number(a.move.san.includes('+'))));
}
function searchRoot(game,roots,depth,withReply,deadline){
 return roots.map(({raw,move})=>{
  game.play(raw);
  let score,reply=null;
  try{
   if(withReply&&depth===2&&!game.isGameOver()){
    let responseScore=-Infinity;
    for(const response of rootMoves(game)){
     game.play(response.raw);
     let value;
     try{value=-search(game,0,-Infinity,Infinity,2,deadline)}
     finally{game.unplay()}
     if(value>responseScore){responseScore=value;reply=response.move}
    }
    score=-responseScore;
   }else score=-search(game,depth-1,-Infinity,Infinity,1,deadline);
  }finally{game.unplay()}
  return {move,score,reply};
 }).sort((a,b)=>b.score-a.score);
}
function searchBoard(fen,history){
 const game=new SearchBoard(fen);
 for(const move of history)game.move(move);
 return game;
}
export function rankMoves(fen,depth,history=[],withReply=false){
 const game=searchBoard(fen,history);
 return game.isGameOver()?[]:searchRoot(game,rootMoves(game),depth,withReply,Infinity);
}
function materialGain(move){
 return (values[move.captured]??0)+(move.promotion?values[move.promotion]-values.p:0);
}
// Evaluate a capture sequence on one square, allowing either side to stop trading.
function recaptureGain(game,target){
 let best=0;
 for(const move of game.legalMoves()){
  if(move.to!==target||!move.captured)continue;
  game.play(move);
  const gain=materialGain(move)-recaptureGain(game,target);
  game.unplay();
  best=Math.max(best,gain);
 }
 return best;
}
function tacticalOutcome(game,root){
 if(root.move.san.endsWith('#'))return 100000;
 game.play(root.raw);
 let loss=0;
 for(const reply of game.legalMoves()){
  game.play(reply);
  if(game.isCheck()&&!game.legalMoves().length){
   game.unplay();
   loss=100000;
   break;
  }
  if(materialGain(reply))loss=Math.max(loss,materialGain(reply)-recaptureGain(game,reply.to));
  game.unplay();
 }
 game.unplay();
 return loss===100000?-100000:materialGain(root.raw)-loss;
}
function guardedRoots(game,fen,history){
 const roots=rootMoves(game);
 const tactical=roots.map(root=>tacticalOutcome(game,root));
 const best=Math.max(...tactical);
 // If a loss is forced, still play the best defense the search can find.
 const safe=roots.filter((_,i)=>tactical[i]>=best-180);
 const book=fen===DEFAULT_POSITION?opponentOpeningMoves(history):new Set();
 const familiar=safe.filter(root=>book.has(root.move.san));
 return familiar.length?familiar:safe;
}
export function searchOpponent(fen,depth,history,budget,spread,onDepth){
 const deadline=performance.now()+budget;
 const game=searchBoard(fen,history);
 if(game.isGameOver())return [];
 const roots=guardedRoots(game,fen,history);
 const scoreWindow=Math.min(85,Math.ceil(spread*.65));
 let result=[];
 for(let current=1;current<=depth;current++){
  const scores=new Map();
  let best=-Infinity;
  try{
   for(const {raw,move} of roots){
    const floor=best-scoreWindow-1;
    game.play(raw);
    let score;
    try{score=-search(game,current-1,-Infinity,-floor,1,deadline)}
    finally{game.unplay()}
    scores.set(raw,{move,score,reply:null});
    best=Math.max(best,score);
   }
  }catch(error){if(error===searchExpired)break;throw error}
  roots.sort((a,b)=>scores.get(b.raw).score-scores.get(a.raw).score);
  result=roots.map(({raw})=>scores.get(raw)).filter(({score})=>score>=best-scoreWindow);
  onDepth(result,current);
 }
 return result;
}
if(typeof WorkerGlobalScope!=='undefined'&&self instanceof WorkerGlobalScope){
 self.onmessage=({data})=>{
  try{
   if(data.review){
    for(let i=0;i<data.history.length;i++){
     const list=rankMoves(data.fen,2,data.history.slice(0,i),true);
     self.postMessage({step:i,best:list[0],second:list[1],played:list.find(x=>x.move.san===data.history[i].san)});
    }
    self.postMessage({done:true});
   }else if(data.budget){
    const result=searchOpponent(data.fen,data.depth,data.history,data.budget,data.spread,
     (moves,depth)=>self.postMessage({partial:moves,depth}));
    self.postMessage({result});
   }else self.postMessage({result:rankMoves(data.fen,data.depth,data.history)});
  }catch{self.postMessage({error:true})}
 };
}
