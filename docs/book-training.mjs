import {privateSite} from './deployment.mjs';
import { finalEndings } from './book-final-endings.mjs';
import { rookEndings } from './book-rook-endings.mjs';
import { bishopKnightEndings } from './book-bishop-knight-endings.mjs';
import {developmentStudies} from './book-development.mjs';
import {bookCaseContext} from './book-case-context.mjs';
import {exchangeStudies} from './book-exchanges.mjs';
import {moreExchangeStudies} from './book-exchanges-next.mjs';
import {lateExchangeStudies} from './book-exchanges-50.mjs';
import {maneuverStudies} from './book-maneuvers.mjs';
import {coordinationStudies} from './book-coordination.mjs';
import {pawnStudies} from './book-pawn-play.mjs';
import {flankStudies} from './book-flanks.mjs';
import {pawnEndings} from './book-pawn-endings.mjs';
import {knightEndings} from './book-knight-endings.mjs';
import {bishopEndings} from './book-bishop-endings.mjs';
import {bookPositions} from './book-positions.mjs';
import {inEnglish,translate} from './locale.mjs';
import {saveProgressValue} from './progress-sync.mjs';
import {bookNotes} from './book-notes.mjs';
import {bookGameVideos,bookGameExcerpts} from './book-game-videos.mjs';
import {bookCommentaryNotesByPosition} from './book-commentary-notes.mjs';
import {Chess} from './chess.mjs';
import {bookIndex} from './book-index.mjs';

const themes=[
 [30,'出子','数一数双方还有几枚轻子在底线。有没有一手既能出子，又能提高中心的控制力？'],
 [64,'子力交换','先判断谁的棋子更活跃。换掉哪枚棋子，会改变谁的空间或进攻机会？'],
 [78,'马的调动','先找马有支援的落脚点。对方的兵能赶走这匹马吗？'],
 [87,'象的调动','沿着象的斜线看过去。哪条线能给对方中心或王翼施压？'],
 [98,'车的调动','找开放线和半开放线。车进到哪条线后有实际的入侵点？'],
 [102,'后的调动','后能加入进攻的同时，又避免被轻子追赶吗？'],
 [108,'多子的调动','找一枚还没参与进攻的棋子，想办法让它和另一枚棋子攻击同一个目标。'],
 [114,'侧翼用兵','先看推进侧翼兵会打开哪条线，再看中心有没有反击。'],
 [130,'中心用兵','判断中心适合推进、交换还是保持张力。对手下一步能怎样回应？'],
 [135,'少兵区进攻','找对方兵链的接触点。哪次交换能留下可攻击的弱兵？'],
 [137,'后翼进攻','找到后翼的目标，再数有多少枚棋子能及时加入。'],
 [147,'王翼进攻','先确认己方王安全，再找能打开通向对方王的路线。'],
 [150,'实战选择','比较两条可行路线。哪条更容易执行，又能限制对手的反击？'],
 [167,'兵残局','数王到关键格的距离，想清楚轮到谁走，以及谁能先形成通路兵。'],
 [180,'马残局','计算马到关键格要几步。王和马能不能一起拦住通路兵？'],
 [191,'象残局','看象能控制哪种颜色的格子，再找兵应该停在哪里。'],
 [205,'马象残局','比较象的远程控制和马对封闭格子的控制，再决定是否换兵。'],
 [277,'车残局','先看车能不能从侧面将军，或走到通路兵身后。'],
 [300,'后残局','列出可能的连续将军，再计算推进通路兵时王会不会暴露。']
];
const lines=[
 {setup:'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 exd4 O-O d6 cxd4 Bb6',line:'Nc3',question:'白先。怎样让最后一匹马加入中心争夺？',hint:'看 b1 的马。白方已有中心空间，哪一步能多控制几个中心格？',why:'摩菲走 9.Nc3，迅速完成更多出子，用中心空间补偿此前弃掉的兵。原书还比较了 9.d5 的推进。'},
 {setup:'e4 e5 Nf3 Nc6 d4 exd4 Bc4 Bc5 Ng5',line:'Nh6 Nxf7 Nxf7 Bxf7+ Kxf7 Qh5+ g6 Qxc5 d6',question:'黑先。白马和象都指向 f7，怎样一边应对一边发展？',hint:'看看 g8 的马。如果走到 h6，它会保护哪一格？',why:'5...Nh6 出马并保护 f7。原书借这局说明，遇到过早进攻时，守住要点并继续出子常常能抢回主动。'},
 {setup:'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Bc5 d4 exd4 cxd4 Bb6 O-O Na5 Bd3 d5 exd5 Qxd5 Ba3 Be6 Nc3 Qd7',line:'d5 Bxd5 Nxd5 Qxd5 Bb5+ Qxb5 Re1+ Ne7 Rb1 Qa6 Rxe7+ Kf8 Qd5 Qc4 Rxf7+ Kg8 Rf8#',question:'白先。白方出子领先，怎样利用黑王还在中心？',hint:'看 d 兵能否推进、迫使双方交换，让象和车进入打开的线路。',why:'13.d5 打开中心。经过 d5 的交换，15.Bb5+ 能继续抢先手，让仍在中心的黑王应将。'},
 {setup:'e4 e5 f4 d5 exd5 e4 Nc3 Nf6 d3 Bb4 Bd2',line:'e3 Bxe3 O-O Bd2 Bxc3 bxc3 Re8+ Be2 Bg4 c4',question:'黑先。怎样利用白王仍在 e 线上，争取先手？',hint:'黑方的 e4 兵还能再走一步。算算白方吃兵后，黑车会不会得到开放线。',why:'6...e3 引出白象，黑方完成易位后用 ...Re8+ 沿 e 线进攻。选局 5 接着研究 11.c4 后的局面。'},
 {setup:'e4 e5 f4 d5 exd5 e4 Nc3 Nf6 d3 Bb4 Bd2 e3 Bxe3 O-O Bd2 Bxc3 bxc3 Re8+ Be2 Bg4 c4',line:'c6 dxc6 Nxc6 Kf1 Rxe2 Nxe2 Nd4 Qb1 Bxe2+ Kf2 Ng4+ Kg1 Nf3+ gxf3 Qd4+ Kg2 Qf2+ Kh3 Qxf3+ Kh4 Nh6 h3 Nf5+ Kg5 Qh5#',question:'黑先。用哪枚兵打开中心，比马上处理 c4 的白兵更有力？',hint:'看白方 d5 兵。黑方能否从侧面攻击它，并为自己的棋子打开线？',why:'11...c6 直接挑战 d5。若白兵吃到 c6，黑马可以吃回并出子，黑方更容易利用打开的中心。'},
 {setup:'d4 d5 c4 c6 Nc3 Nf6 e3 Bf5 cxd5 cxd5 Qb3',line:'Nc6 Qxb7 Bd7 Qb3 Rb8 Qd1 e5',question:'黑先。白后威胁 b7，黑方能怎样保住出子的主动权？',hint:'看看 b8 的马能否进入中心。',why:'6...Nc6 让黑方继续出子。白后吃 b7 后，黑方用 ...Bd7 和 ...Rb8 争取时间，等白后退回，再用 ...e5 打开中心。'},
 {setup:'e4 c6 d3 d5 Nd2 Nd7 Ngf3 e5',line:'d4 dxe4 Nxe4 exd4 Qxd4 Ngf6 Bg5 Be7 O-O-O',question:'白先。黑马在 d7 限制了后翼出子，白方怎样利用这个时机？',hint:'观察 d3 的兵能否和黑方中心兵接触。',why:'5.d4 立即挑战中心。中心交换后，白方出象并长易位，让车直接占据 d 线，扩大出子优势。'}
];
// Original continuations verified against the scanned commentary for positions 8–12.
const verifiedLines=[
 ['e4 dxe4 dxe4 Nxe4 Nd4 Nxd2 Bxd2 Bh7 Bc3','白先。怎样利用出子优势打开中心？','留意 e 兵能否逼出中心交换。','7.e4 允许黑方吃兵，换取开放中心和主动权。书中指出，11.Re1 比实战的 11.Bc3 更灵活。'],
 ['f4 exf4 O-O Na6 Rxf4 Nb4 Rh4','白先。从哪里突破，能用上出子优势？','看看 f 兵推进后，黑方还能不能封住中心。','12.f4 打开局面。白方随后易位并用车吃回 f4，避免给黑方时间封锁。'],
 ['O-O-O Bxc3 Nxc3 Nxc3 Qxc3 Qxc3+ bxc3 dxc4 Bxc4','白先。如何利用开放的 d 线？','想想有没有一手能同时安置白王和调动车。','11.O-O-O 把车带到 d 线，并威胁马跳到 d5。随后的交换去掉了黑方的活跃棋子。'],
 ['c5 b6 cxb6 axb6 f4','白先。怎样把出子领先变成实质压力？','比较调车和推进 c 兵。哪一种能改变兵形？','15.c5 主动开线。交换后，白方可以用 f4 加强空间，并把车放到 c 线和 d 线。'],
 ['Nc6 Nc3','黑先。哪一手出子能限制白方的选择？','观察 b8 马能否在发展时压住中心。','4...Nc6 进入泰曼诺夫体系。比起先走 ...a6，黑方先出马给中心施压，并保留之后的选择。']
];
for(const [i,[line,question,hint,why]] of verifiedLines.entries()){
 lines.push({fen:bookPositions[i+8],line,question,hint,why});
}

const localCopy=pair=>pair[inEnglish()?1:0];
for(const [number,study] of Object.entries({...developmentStudies,...exchangeStudies,...moreExchangeStudies,...lateExchangeStudies,...maneuverStudies,...coordinationStudies,...pawnStudies,...flankStudies,...pawnEndings,...knightEndings,...bishopEndings,...bishopKnightEndings,...rookEndings,...finalEndings})){
 const fen=bookPositions[number].replace(/ - - 0 1$/, ' '+(study.castle||'-')+' - 0 '+study.number);
 const main=study.main.split(' ');
 const routes=[{moves:main,start:0}];
 for(const [start,path,explanation,parent=0] of study.variants){
  const prefix=routes[parent].moves.slice(0,start);
  routes.push({moves:[...prefix,...path.split(' ')],start,explanation});
 }
 lines[Number(number)-1]={...study,fen,line:study.main,routes};
}
const studyCopy=text=>Array.isArray(text)?localCopy(text):text;

// Notes keyed by the learner's half-move within each book line.
const moveNotes=[
 {0:'白方用 b1 的马加强对 d5、e4 的控制，把已有的中心空间和时间优势变成对弃兵的补偿。'},
 {0:'黑马从 g8 到 h6，既出子又保护 f7。白方继续吃 f7 时，黑方有足够的棋子接应。',8:'黑方用 ...d6 赶白后，并为 c8 的象开路。白方还得花时间追上出子。'},
 {0:'推进 d 兵诱使交换。中心一开，白方已出动的棋子就能直接威胁还没易位的黑王。',4:'象离开 d3 时带将军，继续清理中心线路。即使黑后吃象，白车也能带将军进入 e 线。',6:'白车沿 e 线带将军。黑方必须应将，白方可以继续调动另一辆车。',16:'白车走到 f8 将死。前面的中心交换给了双车进入黑方阵地的路线。'},
 {0:'黑兵挺到 e3，引白象吃兵，腾出白王所在的 e 线。',2:'黑方先完成易位，让车准备进入 e 线。',6:'黑车沿 e 线将军，白方必须应将。',8:'黑象来到 g4，加入对中央的压力。白方走 c4 后，可在选局 5 继续研究怎样开线。'},
 {0:'...c6 直接攻击 d5。白兵吃到 c6 后，黑马吃回并完成出子，两条中心线随之打开。',4:'书中接着演示黑方沿开放线吃掉 e2 的象，再让马跳到 d4，与另一匹马配合攻击白王。',24:'刚才打开的中心线让黑方持续带将军推进，最后由黑后在 h5 将死。'},
 {0:'...Nc6 发展一匹马。白后若贪吃 b7，黑方能借它深入后翼的机会继续出子。',2:'...Bd7 发展象，为 ...Rb8 争取节奏。白后已经开始花时间撤退。',6:'白后退回底线以后，...e5 打开局面，让黑方出子领先的棋子发挥作用。'},
 {0:'黑方 d7 的马妨碍后翼发展，白方趁机用 d 兵冲击中心。',8:'白方长易位，把王移开中心，同时让车直接占据开放的 d 线。'}
];
const alternatives=[
 {0:{d5:'书中比较了安德森偏好的 9.d5。它打开 a1–h8 斜线，但 a2–g8 仍被堵住，黑方 b6 的象也变得更活跃。'}},
 {0:{Ne5:'书中指出 5...Ne5 看似兼顾攻守，却给了白方连续吃 f7、后到 h5 将军并吃掉 c5 黑象的机会。'}},
 {},{},
 {0:{b5:'书中也比较了 11...b5。它针对 c4 的白兵，留下了 d5 的白兵继续挡住中心线。'}},
 {0:{Bc8:'书中认为退象可以走，但会放慢黑方出子的速度。',Qb6:'书中指出白方可以先 Nxd5，等黑后交换后再用 Nxf6+ 带将军赢兵。'}},
 {0:{g3:'书中认为 g3 稍慢，给黑方时间整理两翼的棋子，白方也就错过了立刻打开中心的机会。'}}
];

let initial=0;
try{const i=Number(localStorage.getItem('first-move-book-position'));if(Number.isInteger(i)&&i>=0&&i<bookIndex.length)initial=i}catch{}
let studied=new Set();
try{studied=new Set(JSON.parse(localStorage.getItem('first-move-book-studied')||'[]').filter(i=>Number.isInteger(i)&&i>=0&&i<bookIndex.length))}catch{}
export const completedStudies=()=>[...studied];
export function restoreCompletedStudies(values){
 studied=new Set(values);
 try{localStorage.setItem('first-move-book-studied',JSON.stringify([...studied]))}catch{}
}
export const bookProgress=()=>({done:studied.size,total:bookIndex.length});
function markStudied(){
 studied.add(bookTraining.index);
 saveProgressValue('first-move-book-studied',[...studied]);
}
export function bookReveal(){
 const state=bookTraining;
 if(state.trial)return;
 if(!bookLine()?.routes){
  state.revealed=!state.revealed;
  return;
 }
 if(state.revealed){
  Object.assign(state,state.practiceBeforeReplay,{revealed:false,practiceBeforeReplay:null});
 }else{
  state.practiceBeforeReplay={...state};
  state.revealed=true;
 }
}
export const bookTraining={index:initial,position:null,revealed:false,hinted:false,feedback:'',feedbackKind:'',explanation:'',analysis:null,busy:false,trial:null,trialOffers:[],seenTrials:new Set(),ply:0,practiceBeforeReplay:null,finished:false,reference:0};
export function bookCase(){return bookIndex[bookTraining.index]}
export function bookLine(){return lines[bookTraining.index]}
export function bookTheme(){return themes.find(([max])=>bookTraining.index+1<=max)}
export function bookReset(index=bookTraining.index){
 const line=lines[index];
 let position=null;
 const fen=line?.fen||bookPositions[index+1];
 if(fen)position=new Chess(fen);
 else if(line){
  position=new Chess();
  for(const move of line.setup.split(' '))position.move(move);
 }
 Object.assign(bookTraining,{index,position,side:position?.turn(),revealed:false,hinted:false,feedback:'',feedbackKind:'',explanation:'',analysis:null,busy:false,trial:null,trialOffers:[],seenTrials:new Set(),ply:0,practiceBeforeReplay:null,finished:false,reference:bookIndex[index].page});
 try{localStorage.setItem('first-move-book-position',String(index))}catch{}
}
bookReset();
export function bookResume(){
 const current=bookTraining.index;
 if(bookTraining.trial||!studied.has(current))return;
 const next=bookIndex.findIndex((_,index)=>index>current&&!studied.has(index));
 const target=next===-1?bookIndex.findIndex((_,index)=>!studied.has(index)):next;
 if(target!==-1)bookReset(target);
}
export function bookReplyPending(){
 const {position,side,finished}=bookTraining;
 const trial=bookTraining.trial;
 if(trial)return trial.ply<trial.route.moves.length&&position.turn()!==side;
 return Boolean(bookLine()&&position&&!finished&&position.turn()!==side);
}
const pieceNames={p:'兵',n:'马',b:'象',r:'车',q:'后',k:'王'};
const replyNotes={
 1:{
  1:'白马吃掉 f7 的兵，同时攻击黑后和 h8 的车。看看刚走到 h6 的黑马能怎样回应。',
  3:'白象吃回 f7 并将军。看看黑王能不能吃掉这枚象。',
  5:'白后到 h5，将军的斜线经过 g6 通向 f7。黑方能用哪枚兵挡住这条线？',
  7:'白后转到 c5 吃象，黑方现在可以一边攻击白后，一边给 c8 的象开路。'
 }
};
function playBookPly(san,kind){
 const state=bookTraining;
 const move=state.position.move(san);
 const piece=pieceNames[move.piece];
 const detail=move.san.startsWith('O-O')
  ?(move.san.startsWith('O-O-O')?'完成后翼易位':'完成王翼易位')
  :piece+'从 '+move.from+' 到 '+move.to+(move.captured?'，吃掉'+pieceNames[move.captured]:'');
 const result=move.san.endsWith('#')?'，将死':move.san.endsWith('+')?'，将军':'';
 const notes=kind==='reply'?replyNotes[state.index]:moveNotes[state.index];
 state.explanation=notes?.[state.ply]||(state.ply===0&&bookLine().routes?bookLine().why:'');
 state.ply++;
 state.finished=state.ply===bookLine().line.split(' ').length;
 state.hinted=false;
 state.feedbackKind=state.finished&&kind!=='demo'?'done':kind;
 state.feedback=(kind==='correct'?'你走了 ':kind==='reply'?'对方走了 ':'演示 ')+move.san+'。'+detail+result+'。';
 if(state.finished)markStudied();
}
export async function bookAnalyse(move,rank,refresh){
 const state=bookTraining, position=state.position, fen=position.fen();
 state.busy=true;
 state.hinted=false;
 state.analysis=null;
 refresh();
 try{
  const options=await rank(fen);
  if(state.position!==position)return;
  const best=options[0], played=options.find(item=>item.move.san===move.san);
  if(!best||!played)throw Error('Missing analysis');
  state.analysis={played:played.move.san,best:best.move.san,close:best.score-played.score<=25};
  position.move(move);
  state.ply++;
  state.finished=true;
  markStudied();
 }catch{
  if(state.position===position)state.analysis={error:true};
 }finally{
  if(state.position===position){state.busy=false;refresh()}
 }
}
function bookAlternatives(entry,ply){
 const prefix=entry.line.split(' ').slice(0,ply).join(' ');
 return (entry.routes||[]).flatMap((route,index)=>
  index&&route.start===ply&&route.moves.slice(0,ply).join(' ')===prefix?[{route,index}]:[]);
}
function advanceTrial(san){
 const {trial,position}=bookTraining;
 if(!trial||trial.ply>=trial.route.moves.length)return;
 if(san!==trial.route.moves[trial.ply]){
  trial.retry=true;
  return;
 }
 position.move(san,{strict:true});
 trial.ply++;
 trial.retry=false;
 trial.hint=false;
}
export function bookStartTrial(index){
 const state=bookTraining, entry=bookLine();
 if(state.revealed||state.trial||!state.trialOffers.includes(index))return;
 const route=entry.routes[index];
 if(!route||route.moves.length<=route.start+1)return;
 const root=new Chess(entry.fen);
 for(const move of route.moves.slice(0,route.start))root.move(move,{strict:true});
 const checked=new Chess(root.fen());
 // Stop at any notation that cannot be played from the verified prefix.
 let end=route.start;
 for(const san of route.moves.slice(route.start)){
  try{checked.move(san,{strict:true});end++;}catch{break;}
 }
 if(end<=route.start+1)return;
 const before=state.position;
 state.trial={route:{...route,moves:route.moves.slice(0,end)},ply:route.start,before,retry:false};
 state.position=root;
 state.seenTrials.add(index);
}
export function bookEndTrial(){
 const state=bookTraining;
 if(!state.trial)return;
 state.position=state.trial.before;
 state.trial=null;
 state.trialOffers=state.trialOffers.filter(index=>!state.seenTrials.has(index));
}
export function bookMove(move){
 const state=bookTraining;
 const entry=bookLine();
 if(!entry||state.revealed||bookReplyPending())return;
 if(state.trial){advanceTrial(move.san);return;}
 if(state.finished)return;
 const main=entry.line.split(' ');
 const choices=bookAlternatives(entry,state.ply);
 state.trialOffers=[];
 if(move.san===main[state.ply]){
  state.trialOffers=choices.filter(({index})=>!state.seenTrials.has(index)).map(({index})=>index);
  playBookPly(move.san,'correct');
  return;
 }
 const plan=entry.plans?.[state.ply]?.[move.san];
 if(plan){
  state.feedbackKind='plan';
  state.feedback=move.san+' · 可以在当前局面试试原书更推荐的一步。';
  state.explanation=plan;
  return;
 }
 const matching=choices.filter(({route})=>route.moves[state.ply]===move.san);
 state.feedbackKind=matching.length?'alternate':'retry';
 state.feedback=matching.length?move.san+' 是原书讨论的另一种走法。可以在当前局面试试主线。':move.san+' 与本题练习路线不同。可以在当前局面再试一次。';
 state.explanation=matching[0]?.route.explanation||alternatives[state.index]?.[state.ply]?.[move.san]||'';
 for(const {route,index} of matching){
  state.seenTrials.add(index);
  if(route.moves.length>route.start+1)state.trialOffers.push(index);
 }
}
export function bookReply(){
 if(!bookReplyPending()||bookTraining.revealed)return;
 const {trial}=bookTraining;
 if(trial){advanceTrial(trial.route.moves[trial.ply]);return;}
 bookTraining.trialOffers=[];
 playBookPly(bookLine().line.split(' ')[bookTraining.ply],'reply');
}
export function bookDemo(){
 const entry=bookLine();
 if(!entry)return;
 const state=bookTraining;
 const route=entry.routes?.[0];
 if(route){
  if(state.ply<route.moves.length)bookSeek(state.ply+1);
 }else if(!state.finished)playBookPly(entry.line.split(' ')[state.ply],'demo');
}
export function bookSeek(ply){
 const state=bookTraining, entry=bookLine();
 const route=entry?.routes?.[0];
 if(!route||!state.revealed||!Number.isInteger(ply)||ply<0||ply>route.moves.length)return;
 const position=new Chess(entry.fen);
 for(const move of route.moves.slice(0,ply))position.move(move,{strict:true});
 Object.assign(state,{position,ply,finished:ply===route.moves.length,feedback:'',explanation:''});

}
const themeEnglish=['Development','Piece Exchanges','Knight Maneuvers','Bishop Maneuvers','Rook Maneuvers','Queen Maneuvers','Piece Coordination','Flank Pawn Play','Central Pawn Play','Minority Attack','Queenside Attack','Kingside Attack','Practical Decisions','Pawn Endgames','Knight Endgames','Bishop Endgames','Knight vs. Bishop Endgames','Rook Endgames','Queen Endgames'];
export function bookThemePanel(){
 const current=bookTraining.index+1;
 const active=themes.indexOf(bookTheme());
 const [end,name,hint]=themes[active];
 const start=active?themes[active-1][0]+1:1;
 const options=themes.map(([limit,label],i)=>'<button type="button" data-book-category="'+(i?themes[i-1][0]+1:1)+'" aria-pressed="'+(i===active)+'">'+(inEnglish()?themeEnglish[i]:label)+'</button>').join('');
 const cases=Array.from({length:end-start+1},(_,i)=>{
  const number=start+i;
  const done=studied.has(number-1);
  return '<button type="button" data-book-case="'+number+'" aria-label="选局 '+number+
   (done?'，已完成':'')+'" aria-pressed="'+(current===number)+'" data-completed="'+done+'"><span>'+number+'</span>'+
   (done?'<span class="book-case-check" aria-hidden="true"></span>':'')+'</button>';
 }).join('');
 const overview=active===0?'中心越开放，领先出子越容易变成现实威胁。发起进攻前，看看是否还有马、象或后翼的车没参战。中心封闭时，可以多花时间调子。初步出子完成后，有了明确的进攻目标，就可以把已经出动的棋子调到更好的位置。':active===1?'交换前先想换完后的局面：谁的棋子更自由？哪条线会打开？剩下的兵形和残局对谁有利？可以从交换对方最活跃的棋子开始比较。':hint;
 return '<section class="card book-theme-card"><h2>训练主题</h2><div class="book-themes" role="group" aria-label="训练主题">'+options+'</div><h3>'+(inEnglish()?themeEnglish[active]:name+' <small>'+themeEnglish[active]+'</small>')+'</h3><p>'+overview+'</p><h3>本主题选局 · '+start+'–'+end+'</h3><div class="book-case-grid" role="group" aria-label="本主题选局">'+cases+'</div></section>';
}
export function bookNavigation(action){
 const current=bookTraining.index+1;
 const active=themes.indexOf(bookTheme());
 const start=active?themes[active-1][0]+1:1;
 const end=themes[active][0];
 return '<section class="card case-navigation" aria-label="选局导航"><div class="case-nav-top"><strong>选局 '+current+'</strong><span>原书第 '+(bookCase().page-15)+' 页</span></div><div class="case-nav-controls">'+action('book-prev','上一局',false,current===start)+action('book-next','下一局',false,current===end)+'</div><p><a class="source-link" href="#book-flow">返回主题与选局</a></p></section>';
}
function bookTrialPanel(action){
 const {trial}=bookTraining;
 const {route,ply}=trial;
 const complete=ply===route.moves.length;
 const english=inEnglish();
 const title=english?'Practise a variation':'试走另一种走法';
 const status=complete?(english?'End of the book excerpt':'原书讨论到这里'):
  trial.retry?(english?'Try the next move in the book excerpt.':'试试原书讨论的下一手。'):
  ply===route.start||trial.hint?(english?'Try ':'试试 ')+route.moves[ply]:
  bookReplyPending()?(english?'See how the opponent responds.':'看看对方怎样应手。'):
  (english?'Your move.':'轮到你。');
 return '<section class="card"><h2>'+title+'</h2><p id="book-turn-status" tabindex="-1" aria-live="polite">'+status+'</p>'+
  (ply>route.start?'<p>'+route.moves.slice(route.start,ply).join(' ')+'</p>':'')+
  (complete&&route.explanation?'<p>'+studyCopy(route.explanation)+'</p>':'')+
  '<div class="actions">'+(bookReplyPending()?action('book-reply',english?'Show opponent’s reply':'看对方应手',true):'')+
  (!complete&&!bookReplyPending()&&ply>route.start?action('book-trial-hint',english?'Show the next move':'提示下一手'):'')+
  action('book-trial-end',english?'Return to the main line':'回到主线',complete)+'</div></section>';
}

export function bookTrialHint(){
 const trial=bookTraining.trial;
 if(trial){
  trial.retry=false;
  trial.hint=true;
 }
}

function bookTrialOffers(line){
 if(bookTraining.revealed||!bookTraining.trialOffers.length)return '';
 const english=inEnglish();
 return '<div class="coach book-trial-offers">'+bookTraining.trialOffers.map(index=>{
  const route=line.routes[index], san=route.moves[route.start];
  if(route.moves.length<=route.start+1)
   return '<p>'+san+' · '+studyCopy(route.explanation)+'</p>';
  const label=(english?'Try ':'试走 ')+san;
  const summary=bookTraining.feedbackKind==='alternate'?'':'<p>'+san+' · '+studyCopy(route.explanation)+'</p>';
  return '<div>'+summary+'<button type="button" data-book-trial="'+index+'">'+label+'</button></div>';
 }).join(' ')+'</div>';
}

function bookVideoLink(id,label,iconOnly=false){
 if(!id)return '';
 return ' <a class="book-video-link" href="https://www.youtube.com/watch?v='+id+
  '" target="_blank" rel="noopener noreferrer" aria-label="'+label+'" title="'+label+'">'+
  (iconOnly?'':label+' ')+'<span aria-hidden="true">↗</span></a>';
}

function bookCommentaryNotes(commentary){
 if(!commentary)return '';
 const english=inEnglish();
 return '<aside class="book-commentary-notes"><h3>'+(english?'Notes from the book':'原书补充说明')+'</h3>'+
  (commentary.comparison?'<p>'+localCopy(commentary.comparison)+'</p>':'')+'<ul>'+commentary.notes.map(([moves,zh,en])=>
   '<li><strong>'+moves+'</strong> '+(english?en:zh)+'</li>').join('')+'</ul>'+
  bookVideoLink(commentary.video,english?'Watch the 1936 comparison game on YouTube':'在 YouTube 回看 1936 年对照实战')+'</aside>';
}

export function bookPanel(action){
 if(bookTraining.trial)return bookTrialPanel(action);
 const item=bookCase(), line=bookLine(), [,,hint]=bookTheme(), number=bookTraining.index+1;
 const route=line?.routes?.[0];
 const reference=bookTraining.reference, pending=bookReplyPending(), analysis=bookTraining.analysis;
 const note=bookNotes[bookTraining.index];
 const background=number===1?(inEnglish()?translate(note[3]):note[3]).replace(inEnglish()?'Evans Gambit':'伊文思弃兵',
  '<button type="button" class="opening-crosslink" data-book-opening="26">'+(inEnglish()?'Evans Gambit':'伊文思弃兵 · Evans Gambit')+' <span aria-hidden="true">↗</span></button>'):note?.[3];
 const caseCopy=bookCaseContext[number];
 const side=inEnglish()?(bookTraining.side==='w'?'White to move':'Black to move'):(bookTraining.side==='w'?'白先':'黑先');
 const replayId=bookGameVideos[number];
 const excerptId=bookGameExcerpts[number];
 const videoLabel=replayId?
  (inEnglish()?'Watch the game on YouTube (opens in a new tab)':'在新标签页打开 YouTube 对局回放'):
  (inEnglish()?'Watch this endgame lesson on YouTube (opens in a new tab)':'在新标签页打开 YouTube 残局讲解');
 const video=bookVideoLink(replayId||excerptId,videoLabel,true);
 const context=caseCopy?'<h2>'+localCopy(caseCopy[0])+video+'</h2><p class="case-metadata">'+localCopy(caseCopy[1])+' · '+side+'</p><p>'+localCopy(caseCopy[2])+'</p>':
  note?'<h2>'+note[0]+video+'</h2><p class="case-metadata">'+note[1]+' · '+note[2]+'</p><p>'+background+'</p>':
  privateSite?'<h2>原书对局信息</h2><img class="case-context" src="book-context/'+number+'.webp" alt="第 '+number+' 局的原书对局资料。完整文字见讲解页。">':'<h2>'+ (inEnglish()?'Book position':'原书局面')+'</h2>';
 return '<section class="card">'+context+
 (line?'<p class="book-question">'+studyCopy(line.question)+'</p><p id="book-turn-status" class="book-turn-status" tabindex="-1">'+
 (bookTraining.finished?'棋路已完成':bookTraining.revealed?'演示中':pending?'等待对方应手':bookTraining.ply?'轮到你 · 找下一手':'轮到你')+
 ' · 棋路 '+bookTraining.ply+' / '+(bookTraining.revealed&&route?route.moves.length:line.line.split(' ').length)+' 手</p>':'')+
 (!line?'<p class="book-question">你会在这个局面走哪一手？</p><p>在原书局面试走，引擎会比较你的走法与它的候选着法。原书评注可单独查看。</p>':'')+
 '<div aria-live="polite">'+(bookTraining.busy?'<p>正在分析这一手…</p>':'')+
 (analysis?(analysis.error?'<p>分析暂时失败，可以再试一次。</p>':
 '<div class="book-feedback"><strong>引擎对照</strong><span>你的走法 · '+analysis.played+'</span><span>引擎首选 · '+analysis.best+'</span><p>'+
 (analysis.close?'当前搜索下，你的走法与首选评分接近。':'回到原局，对照两步控制的格子和可能的应手。')+'</p></div>'):'')+(bookTraining.feedback?'<div class="book-feedback '+bookTraining.feedbackKind+'"><strong>'+
 ({retry:'再试一次',plan:inEnglish()?'A playable plan':'可行的思路',alternate:inEnglish()?'Book alternative':'原书讨论的另一种走法',correct:'走对了',reply:'对方应手',done:'本题棋路完成',demo:'棋路演示'}[bookTraining.feedbackKind])+
 '</strong><span>'+bookTraining.feedback+'</span>'+
 (bookTraining.explanation?'<p>'+studyCopy(bookTraining.explanation)+'</p>':'')+
 (bookTraining.finished&&line&&bookTraining.feedbackKind!=='demo'?'<p>'+studyCopy(line.why)+'</p>':'')+'</div>':'')+'</div>'+bookTrialOffers(line)+
 '<div class="actions book-study-actions">'+
 (!line&&bookTraining.finished?action('book-restart','重新摆回原局'):'')+
 (pending&&!bookTraining.revealed?action('book-reply','看对方应手',true):'')+
 (!pending&&!bookTraining.finished&&!bookTraining.revealed?action('book-hint',bookTraining.hinted?'收起提示':'看提示'):'')+
 action('book-reveal',bookTraining.revealed?(inEnglish()?'Hide commentary':'收起讲解'):(inEnglish()?'Read book commentary':'看原书讲解'))+'</div>'+
 (bookTraining.hinted&&!bookTraining.finished&&!bookTraining.revealed?'<div class="coach">'+(bookTraining.ply?'先看看上一手制造了什么威胁。'+hint:(line?studyCopy(line.hint):hint))+'</div>':'')+'</section>'+
 (bookTraining.revealed?'<section class="card"><h2>'+
 (inEnglish()?'Book commentary':'原书讲解')+'</h2>'+
 (route?bookReplayPanel(line,route,action):line?'<p>'+studyCopy(line.why)+'</p><div class="actions">'+action('book-demo',bookTraining.finished?'棋路已演示完':'在棋盘演示下一手',false,bookTraining.finished)+action('book-restart','重新摆回原局')+'</div>':'')+
 bookCommentaryNotes(line?.commentary??bookCommentaryNotesByPosition[number])+bookSource(item,reference,action)+'</section>':'');
}

export function bookSourceLabel(page){
 return inEnglish()?'Printed page '+(page-15):'印刷页 '+(page-15);
}

function bookSource(item,reference,action){
 const label=bookSourceLabel(reference);
 return '<p>'+label+' · 300 Most Important Chess Positions</p>';
}

function bookReplayPanel(line,route,action){
 const state=bookTraining;
 const first=state.side==='b'?1:0;
 const notation=(san,ply)=>String(line.number+Math.floor((ply+first)/2))+((ply+first)%2?'…':'.')+san;
 const moves=route.moves.map((san,ply)=>'<button type="button" data-book-replay-ply="'+(ply+1)+'"'+
  (state.ply===ply+1?' aria-current="step"':'')+'>'+notation(san,ply)+'</button>').join('');
 return '<p>'+studyCopy(line.why)+'</p>'+
  '<h3>'+(inEnglish()?'Book main line':'原书主线')+'</h3>'+
  '<div class="actions book-replay-controls">'+action('book-replay-back','上一步',false,state.ply===0)+
  action('book-demo','下一步',false,state.finished)+action('book-restart','重新摆回原局')+'</div>'+
  '<div class="book-move-strip" aria-label="走子记录">'+moves+'</div>';
}
