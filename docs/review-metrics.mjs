import {DEFAULT_POSITION} from './chess.mjs';

const families=[
 ['e4 c5','西西里防御'],['e4 e6','法兰西防御'],['e4 c6','卡罗–卡恩防御'],
 ['e4 d5','斯堪的纳维亚防御'],['e4 e5 Nf3 Nc6 Bc4','意大利开局'],
 ['e4 e5 Nf3 Nc6 Bb5','西班牙开局'],['e4 e5 Nf3 Nc6 d4','苏格兰开局'],
 ['d4 d5 c4','后翼弃兵'],['d4 d5 c4 e6','后翼弃兵拒绝型']
];

export function identifyOpening(fen, history, catalog){
 if(fen!==DEFAULT_POSITION)return null;
 const candidates=families.map(([line,name])=>({name,moves:line.split(' ')}));
 for(const lesson of catalog){
  for(const line of lesson.lines){
   candidates.push({name:lesson.name,moves:line.moves,variation:line.name});
  }
 }
 let best=null;
 for(const candidate of candidates){
  const count=candidate.moves.length;
  if(count<2||count<= (best?.plies??0)||count>history.length)continue;
  if(candidate.moves.every((san,i)=>san===history[i].san)){
   best={name:candidate.name,variation:candidate.variation,plies:count};
  }
 }
 return best;
}

export function reviewAccuracy(items){
 if(!items.length)return null;
 return Math.round(items.reduce((sum,item)=>{
  const loss=Math.max(0,item.best.score-item.played.score);
  return sum+100*Math.exp(-loss/160);
 },0)/items.length);
}

export function reviewHighlight(played,best,second){
 return !!second&&played.move.san===best.move.san&&(
  (best.score>99000&&second.score<99000)||
  (best.score>=-100&&best.score<99000&&best.score-second.score>=150)
 );
}
