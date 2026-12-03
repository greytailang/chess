import {privateSite} from './deployment.mjs';
import {inEnglish,restoreView,translateView,useOpeningNames} from './locale.mjs';
import {compactGame,expandGame,gameKey,normalizeProgress,mergeProgress} from './progress-data.mjs';
import {saveProgressValue,startProgressSync} from './progress-sync.mjs';
import {identifyOpening,reviewAccuracy,reviewHighlight} from './review-metrics.mjs';
import {startingPosition} from './play-start.mjs';
import {bookTraining,bookCase,bookTheme,bookPanel,bookNavigation,bookThemePanel,bookProgress,completedStudies,restoreCompletedStudies,bookReveal,bookReset,bookResume,bookLine,bookAnalyse,bookMove,bookReply,bookReplyPending,bookDemo,bookSeek,bookSourceLabel,bookStartTrial,bookEndTrial,bookTrialHint} from './book-training.mjs';
import {opening,openingSetup,openingSide,openingStep,openingMove,openingPanel,openingCatalog,openingCatalogPanel,openingControls,openingHighlights,openingBoardControls,openingFollowBranch,openingSeek,openingProgress,completedOpenings,restoreCompletedOpenings,openingSelectSide,openingSelectFamily,openingAnswer} from './openings.mjs';
import {Chess} from './chess.mjs';
import {defaultDifficulty,difficultyOptions,engineProfile,classify,updateRating} from './assessment.mjs';
const $=id=>document.getElementById(id);
const names={k:'王',q:'后',r:'车',b:'象',n:'马',p:'兵'};
const icons={k:'♚',q:'♛',r:'♜',b:'♝',n:'♞',p:'♟'};
const labels={opening:['OPENINGS','开局学习','先看每步在争什么，再从棋盘上练出自己的开局计划。'],play:['PLAY','对弈','和电脑练习，或与朋友共用一块棋盘。'],drill:['STUDIES','局面训练','《国际象棋300个重要局面》'],review:['REVIEW','棋局复盘','回到任意一手，比较实际走法和引擎候选。']};
const game=new Chess();
let initialFen=game.fen(), boardSetup='standard', activeSetup='standard';
const localGame=()=>activeMode==='local';
let tab='play', selected='', marks=[], clue='', level=null, activeLevel=600, mode='practice', activeMode='practice', player='w', opponentBusy=false, coachingBusy=false, engineError=false, ended=false, epoch=0, reviewing=0;
let rating={elo:700,games:0}, annotations=[], reviewWorker=null, reviewDone=false, reviewError=false, analysed=0, rated=false, ratingSummary='', outcome=null;
try{const saved=JSON.parse(localStorage.getItem('first-move-rating'));if(Number.isFinite(saved?.elo)&&Number.isInteger(saved.games))rating=saved}catch{}
function selectedDifficulty(options=difficultyOptions(rating)){
 return options.includes(level)?level:defaultDifficulty(rating);
}
const board=$('board'), panel=$('panel');
const moves=()=>game.history({verbose:true});
const archiveKey='first-move-recent-games';
let recentGames=[];
try{recentGames=JSON.parse(localStorage.getItem(archiveKey)||'[]').slice(0,3)}catch{}
let archivedGame=null, finishedGame=null, reviewDemo=null;
const reviewMoves=()=>archivedGame?.history??moves();
const reviewFen=()=>archivedGame?.fen??initialFen;
function saveRecent(){
 saveProgressValue(archiveKey,recentGames);
}
function recentGameList(){
 return '<section class="review-recent"><h3>最近三盘</h3><div class="actions">'+recentGames.map((entry,i)=>
  '<button data-recent="'+i+'" aria-pressed="'+(entry===(archivedGame??finishedGame))+'">'+
  new Date(entry.time).toLocaleString('zh-CN')+' · '+entry.result+'</button>').join('')+
  '</div>'+(recentGames.length?'':'<p>完成一盘后会自动保存到这里。</p>')+'</section>';
}
const isBook=()=>tab==='drill';
const flip=()=>isBook()?bookTraining.side==='b':tab==='opening'?openingSide()==='b':(tab==='review'?(archivedGame?.player??player):player)==='b';
function engine(position,depth,history=[],budget,spread){
 return new Promise((resolve,reject)=>{
  const worker=new Worker('engine.mjs',{type:'module'});
  let completed=[];
  const finish=(error,result)=>{
   clearTimeout(timer);
   worker.terminate();
   if(error&&completed.length)resolve(completed);
   else if(error)reject(error);
   else resolve(result);
  };
  const timer=setTimeout(()=>finish(Error('engine timeout')),budget?budget+1200:8000);
  worker.onmessage=({data})=>{
   if(Array.isArray(data.partial)){completed=data.partial;return}
   if(data.error||!Array.isArray(data.result))finish(Error('engine response'));
   else finish(null,data.result);
  };
  worker.onerror=()=>finish(Error('worker'));
  worker.onmessageerror=()=>finish(Error('worker message'));
  try{worker.postMessage({fen:position,depth,history,budget,spread})}
  catch(error){finish(error);}
 });
}
function reviewBoard(ply=reviewing){
 const position=new Chess(tab==='review'?reviewFen():initialFen);
 for(const move of (tab==='review'?reviewMoves():moves()).slice(0,ply)) position.move(move);
 return position;
}
function reviewDemoMoves(){
 const item=annotations[reviewing];
 if(!reviewDemo||!item)return [];
 const history=reviewMoves();
 return reviewDemo.line==='played'?
  history.slice(reviewing,reviewing+2):
  [item.best.move,item.best.reply].filter(Boolean);
}
function reviewPosition(){
 const position=reviewBoard();
 for(const move of reviewDemoMoves().slice(0,reviewDemo?.step??0))position.move(move);
 return position;
}
function shown(){return isBook()?(bookTraining.position||game):tab==='opening'?opening.position:tab==='play'?(previewPly===null?game:reviewBoard(previewPly)):reviewPosition()}
function status(position){
 if(position.isCheckmate()) return position.turn()==='w'?'黑方胜 · 将死':'白方胜 · 将死';
 if(position.isDraw()) return position.isStalemate()?'和棋 · 无子可走':'和棋';
 if(tab==='play'&&ended) return outcome===0?'已认输':'训练已结束';
 if(tab==='play'&&opponentBusy) return '电脑思考中';
 return (position.turn()==='w'?'白方':'黑方')+'走棋'+(position.isCheck()?' · 被将军':'');
}
function action(id,label,primary=false,disabled=false){return '<button id="'+id+'" '+(primary?'class="primary" ':'')+(disabled?'disabled':'')+'>'+label+'</button>'}
function badge(item){
 return item?'<span class="badge '+item.tone+'" title="'+item.label+'">'+item.tag+'</span>':'';
}
function renderAssessment(){
 const card=$('assessment');
 card.hidden=tab==='review';
 if(card.hidden){card.replaceChildren();return}
 if(tab==='play'){
  card.innerHTML='<div title="'+(rating.games?'基于 '+rating.games+' 场正式对弈':'完成正式对弈后估算')+'"><span>站内积分</span><strong>'+(rating.games?rating.elo:'待评估')+'</strong></div>';
  return;
 }
 const openingTab=tab==='opening';
 const {done,total}=openingTab?openingProgress():bookProgress();
 const title=openingTab?'开局进度':'研读进度';
 const detail=openingTab?'完整走完一条练习棋路后计入':'试走正确或展开原书讲解后计入';
 card.innerHTML='<div title="'+detail+'"><span>'+title+'</span><strong>'+done+' / '+total+'</strong><progress aria-label="'+title+'。'+detail+'" max="'+total+'" value="'+done+'"></progress></div>';
}
let gameStarted=false;
let previewPly=null;
let immersive=false, startNoticeTimer;
function setImmersive(enabled, newGame=false){
 immersive=enabled;
 document.body.classList.toggle('immersive',enabled);
 $('focus-bar').hidden=!enabled;
 $('focus-bar').firstElementChild.textContent=tab==='opening'?'棋盘验证':'沉浸对弈';
 $('exit-focus').textContent=tab==='opening'?'返回开局说明':'退出沉浸模式';
 clearTimeout(startNoticeTimer);
 $('game-start-notice').textContent=newGame?'新局开始 · 白方先走':'';
 if(newGame){
  startNoticeTimer=setTimeout(()=>{$('game-start-notice').textContent=''},2400);
 }
}
function exitImmersive(){
 setImmersive(false);
 render();
 $(tab==='opening'?'opening-verify':'enter-focus')?.focus();
}
$('exit-focus').addEventListener('click',exitImmersive);
document.addEventListener('keydown',event=>{
 if(event.key==='Escape'&&immersive&&!$('promotion').open&&!$('game-result').open&&!$('book-scan-dialog').open){
  event.preventDefault();
  exitImmersive();
 }
});
function reviewArrows(item, reversed){
 const actual=item.played.move, best=item.best.move, second=item.second?.move;
 const same=(a,b)=>a?.from===b?.from&&a?.to===b?.to;
 const arrows=[[actual,'actual'],[best,same(actual,best)?'match':'best']];
 if(second&&!same(second,actual)&&!same(second,best))arrows.unshift([second,'second']);
 if(same(actual,best))arrows.splice(arrows.length-2,1);
 const center=square=>{
  const x='abcdefgh'.indexOf(square[0]),y=8-Number(square[1]);
  return [reversed?7-x:x,reversed?7-y:y].map(n=>n*10+5);
 };
 return '<svg class="review-arrows" viewBox="0 0 80 80" aria-hidden="true">'+arrows.map(([move,kind])=>{
  const [x,y]=center(move.from),[tx,ty]=center(move.to);
  const angle=Math.atan2(ty-y,tx-x)*180/Math.PI;
  const length=Math.hypot(tx-x,ty-y);
  return '<g class="'+kind+'" transform="translate('+x+' '+y+') rotate('+angle+')"><path d="M 0 0 H '+(length-3.4)+'"/><polygon points="'+(length-4)+',-2 '+length+',0 '+(length-4)+',2"/></g>';
 }).join('')+'</svg>';
}
function renderReadyBoard(){
 const overlay=$('board-ready');
 const ready=tab==='play'&&!gameStarted;
 overlay.hidden=!ready;
 board.inert=ready;
 if(!ready)return;
 const isLocal=mode==='local';
 const modeLabel={practice:'人机练习',rated:'正式对弈',local:'双人对弈'}[mode];
 const colorLabel=isLocal?{w:'白方在下',b:'黑方在下',random:'随机朝向'}[colorSelection]:
  {w:'执白',b:'执黑',random:'随机执棋'}[colorSelection];
 const difficulty=isLocal?(boardSetup==='shuffle'?'随机底线':'标准开局'):'电脑 '+selectedDifficulty()+' Elo';
 overlay.innerHTML='<div class="ready-card"><h2>棋局尚未开始</h2>'+
  '<p>'+modeLabel+' · '+difficulty+' · '+colorLabel+'</p>'+
  '<div class="actions">'+action('start-ready','开始对弈',true)+action('adjust-ready','调整设置')+'</div></div>';
}
function myReviewMistakes(history){
 const playerColor=archivedGame?.player??player;
 return annotations.flatMap((item,i)=>item.tone==='bad'&&history[i]?.color===playerColor?[i]:[])
  .sort((a,b)=>(annotations[b].best.score-annotations[b].played.score)-(annotations[a].best.score-annotations[a].played.score))
  .slice(0,3).sort((a,b)=>a-b);
}
function reviewControls(){
 const history=reviewMoves();
 const actual=history[reviewing];
 const en=inEnglish();
 const positionLabel=actual?
  (en?'Before ':'落子前 · ')+notation(actual,reviewing):
  (en?'Final position':'终局');
 const line=reviewDemoMoves();
 const desc=reviewDemo?(reviewDemo.line==='played'?(en?'Actual game':'实战'):(en?'Engine line':'引擎首选'))+
  ' · '+line.slice(0,reviewDemo.step).map((move,i)=>notation(move,reviewing+i)).join(' '):positionLabel;
 const mistakes=myReviewMistakes(history);
 const mistakeIndex=mistakes.indexOf(reviewing);
 let guide='';
 if(reviewDone&&mistakes.length){
  const next=mistakeIndex>=0&&mistakeIndex+1<mistakes.length;
  const label=next?'下一处我的失误':mistakeIndex>=0?'重看我的关键失误':'看我的关键失误';
  guide='<div class="review-guide">'+action('review-my-mistakes',label,true)+
   (mistakeIndex>=0?'<span>'+(en?'Mistake ':'失误 ')+(mistakeIndex+1)+' / '+mistakes.length+'</span>':'')+'</div>';
 }else if(reviewDone&&history.length){
  guide='<p class="review-guide">'+(en?'No major mistakes found in your moves.':'你的走法中未发现明显失误。')+'</p>';
 }
 const demoButton=(id,label,selected)=>'<button id="'+id+'" aria-pressed="'+selected+
  '"'+(selected?' class="primary"':'')+'>'+label+'</button>';
 const comparison=annotations[reviewing]?'<div class="actions review-compare">'+
  demoButton('review-show-actual','演示实战',reviewDemo?.line==='played')+
  demoButton('review-show-best','演示引擎首选',reviewDemo?.line==='best')+
  (reviewDemo&&line.length>1?action('review-show-reply',reviewDemo.line==='played'?'看实战应手':'看引擎应手',false,reviewDemo.step>=line.length):'')+
  (reviewDemo?action('review-reset-demo','回到落子前'):'')+'</div>':'';
 return (history.length?'<div class="review-board-controls"><p id="review-position-label" tabindex="-1" aria-live="polite">'+desc+'</p>'+
  '<div class="actions pager">'+action('prev','上一手',false,reviewing===0)+
  action('forward','下一手',false,reviewing===history.length)+
  action('prevKey','上一关键步',false,!annotations.some((item,i)=>item?.key&&i<reviewing))+
  action('nextKey','下一关键步',false,!annotations.some((item,i)=>item?.key&&i>reviewing))+'</div>'+
  comparison+guide+'</div>':'')+recentGameList();
}
function render(){
 const focusedReviewControl=tab==='review'&&$('board-controls').contains(document.activeElement)?document.activeElement.id:'';
 document.querySelector('#language-switch').textContent=inEnglish()?'中文':'EN';
 document.querySelector('#language-switch').setAttribute('aria-label',inEnglish()?'切换到中文':'Switch to English');
 renderAssessment();
 renderReadyBoard();
 const [eyebrow,title,subtitle]=labels[tab];
 document.querySelector("main").dataset.mode=tab;
 $('eyebrow').textContent=eyebrow;
 $('title').textContent=title;
 $('subtitle').textContent=subtitle;
 document.querySelectorAll('[data-tab]').forEach(el=>el.setAttribute('aria-current',String(el.dataset.tab===tab)));
 const position=shown(), history=position.history({verbose:true}), last=isBook()&&!(bookTraining.trial?.ply??bookTraining.ply)?null:history.at(-1), reverse=flip();
 const bookScan=privateSite&&isBook()&&!bookTraining.position;
 const gameHistory=tab==='play'?moves():[];
 const viewing=tab==='play'&&previewPly!==null;
 const viewedPly=previewPly??gameHistory.length;
 const upcoming=viewing?gameHistory[viewedPly]:null;
 $('board-controls').innerHTML=isBook()?bookNavigation(action):tab==='play'?
  '<div class="actions history-controls" aria-label="棋局回看">'+action('peek-prev','回看上一手',false,viewedPly===0)+
  action('peek-next','向前一手',false,!viewing)+action('peek-live','回到实战',viewing,!viewing)+'</div>':tab==='review'?reviewControls():'';

 const verifying=tab==='opening'&&immersive;
 document.querySelector('.workspace').hidden=tab==='opening'&&!verifying;
 $('opening-flow').hidden=tab!=='opening'||verifying;
 $('opening-plan').hidden=tab!=='opening'||verifying;
 if(verifying)$('board-controls').innerHTML=openingBoardControls(action);
 $('book-flow').hidden=!isBook();
 if(isBook()){
  const flow=$('book-flow');
  const left=flow.querySelector('.book-themes')?.scrollLeft||0;
  flow.innerHTML=bookThemePanel();
  flow.querySelector('.book-themes').scrollLeft=left;
 }
 if(tab==='opening'){
  const old=$('opening-flow').querySelector('.catalog-card');
  const left=old?.dataset.family===opening.family?old.querySelector('.opening-catalog')?.scrollLeft||0:0;
  $('opening-flow').innerHTML=openingCatalogPanel();
  $('opening-flow').querySelector('.opening-catalog').scrollLeft=left;
 }
 const openingSquares=verifying?openingHighlights():[];
 const targets=selected&&tab!=='review'?position.moves({square:selected,verbose:true}).map(m=>m.to):[];
 $('board-label').textContent=isBook()?'选局 '+(bookTraining.index+1)+' · '+bookTheme()[1]:tab==='opening'?'开局棋盘':tab==='play'?'训练棋盘':'复盘棋盘';
 $('turn').textContent=tab==='play'&&!gameStarted?'待开局':bookScan?'原书棋图':status(position);
 $('boardfoot').textContent=viewing?'只读回看 · '+viewedPly+'/'+gameHistory.length+' 手'+
  (upcoming?' · 下一手 '+upcoming.san+(upcoming.captured?' 吃了'+(upcoming.color==='w'?'黑':'白')+names[upcoming.captured]:''):''):isBook()?(bookScan?'原书局面图 · 先想走法，再看讲解':bookTraining.trial?(inEnglish()?'Trying a book alternative':'正在试走原书讨论的走法'):bookTraining.finished?(bookLine()?'棋路已完成':'已完成对照'):bookTraining.revealed?'逐手演示':bookReplyPending()?'已停在你走完的局面 · 点击「看对方应手」继续':'轮到你 · 在棋盘上试走'):tab==='opening'?(opening.practice?'练习'+(openingSide()==='w'?'白':'黑')+'方计划':'逐手演示')+' · '+history.map(notation).join('  '):tab==='play'?(localGame()?'双人轮流走 · '+(activeSetup==='shuffle'?'随机底线 · ':''):'不限时 · 你执'+(player==='w'?'白':'黑')+' · ')+'先选棋子，再选目标格':reviewDemo?'':'已走 '+reviewing+' / '+reviewMoves().length+' 个半回合';
 board.classList.toggle('book-scan',bookScan);
 board.innerHTML=bookScan?'<img class="book-plate" alt="选局 '+(bookTraining.index+1)+' 的原书棋图" src="book-diagrams/'+(bookTraining.index+1)+'.webp">':'';
 if(!bookScan)for(let row=0;row<8;row++) for(let col=0;col<8;col++){
  const file='abcdefgh'[reverse?7-col:col],rank=reverse?row+1:8-row,square=file+rank;
  const piece=position.get(square), el=document.createElement('button');
  el.className=['sq',(row+col)%2?'dark':'',square===selected?'selected':'',marks.includes(square)?'mark':'',openingSquares.includes(square)?'opening-highlight':'',!openingSquares.length&&last&&[last.from,last.to].includes(square)?'last':'',targets.includes(square)?piece?'capture':'dot':''].join(' ');
  el.dataset.square=square;
  el.setAttribute('aria-label',square+(piece?(piece.color==='w'?' 白':' 黑')+names[piece.type]:' 空格'));
  if(tab==='review'||(tab==='opening'&&!opening.practice)) el.tabIndex=-1;
  el.innerHTML=(piece?'<span aria-hidden="true" class="piece '+(piece.color==='w'?'white':'')+'">'+icons[piece.type]+'</span>':'')+(col===0?'<span aria-hidden="true" class="coord rank">'+rank+'</span>':'')+(row===7?'<span aria-hidden="true" class="coord file">'+file+'</span>':'');
  board.append(el);
 }
 const reviewed=tab==='review'&&!reviewDemo&&annotations[reviewing];
 if(reviewed){
  board.insertAdjacentHTML('beforeend',reviewArrows(reviewed,reverse));
  $('boardfoot').insertAdjacentHTML('beforeend','<span class="arrow-legend"><i class="actual"></i>实战 <i class="best"></i>首选 <i class="second"></i>次选 <i class="match"></i>实战＝首选</span>');
 }

 if(isBook()){
  panel.innerHTML=bookPanel(action);
 }else if(tab==='opening'){
  $('opening-plan').innerHTML=openingPanel();
  const scroll=panel.scrollTop;
  panel.innerHTML=verifying?openingControls(action):'';
  panel.scrollTop=scroll;
 }else if(tab==='play'){
  const coachOpen=panel.querySelector('#focus-coach')?.open;
  const movesOpen=panel.querySelector('#focus-moves')?.open;
  const playTool=(id,title,content,open)=>{
   if(immersive)return '<details class="card focus-tool" id="'+id+'"'+(open?' open':'')+'><summary>'+title+'</summary>'+content+'</details>';
   return '<div class="card"><h2>'+title+'</h2>'+content+'</div>';
  };
  const canHint=gameStarted&&previewPly===null&&activeMode==='practice'&&!opponentBusy&&!coachingBusy&&!ended&&!game.isGameOver()&&game.turn()===player;
  const practice=activeMode==='practice';
  const options=difficultyOptions(rating), selected=selectedDifficulty(options);
  const difficultyButtons=options.map(elo=>'<button data-difficulty="'+elo+'" aria-pressed="'+(elo===selected)+'">'+elo+'</button>').join('');
  const localSetup=mode==='local';
  const modeButtons=[['practice','人机练习','可提示、悔棋'],['rated','正式对弈','与电脑下棋，计入站内估分'],['local','双人对弈','共用棋盘，轮流走']].map(([value,label,description])=>
   '<button data-mode="'+value+'" aria-pressed="'+(mode===value)+'">'+label+'<small>'+description+'</small></button>').join('');
  const colorButtons=[['w',localSetup?'白方在下':'执白 · 先走'],['b',localSetup?'黑方在下':'执黑 · 后走'],['random','随机']].map(([value,label])=>
   '<button data-color="'+value+'" aria-pressed="'+(colorSelection===value)+'">'+label+'</button>').join('');
  const setupOptions=localSetup?'<div class="setup-group"><strong>开局摆法</strong><div class="segments" role="group" aria-label="开局摆法">'+
   [['standard','标准开局'],['shuffle','随机底线']].map(([value,label])=>'<button data-board-setup="'+value+'" aria-pressed="'+(boardSetup===value)+'">'+label+'</button>').join('')+
   '</div>'+(boardSetup==='shuffle'?'<p>每局随机摆放双方底线棋子，黑白摆法相同，王在两车之间，兵原位，白方先走。本模式取消王车易位。</p>':'')+'</div>':
   '<div class="setup-group"><strong>电脑难度 · 站内 Elo</strong><div class="elo-options" role="group" aria-label="新局难度">'+difficultyButtons+'</div></div>';
  const currentGame=localGame()?'双人对弈 · '+(activeSetup==='shuffle'?'随机底线':'标准开局'):
   (practice?'人机练习':'正式对弈')+' · 电脑 '+activeLevel+' Elo';
  const undo=(practice||localGame())?action('undo','悔棋',false,!(localGame()?history.length:history.some(m=>m.color===player))||ended||opponentBusy||previewPly!==null):'';
  const finish=practice||localGame()||ended||game.isGameOver()?action('finish','结束并复盘',false,!history.length):action('resign','认输并复盘',false,!history.length);
  panel.innerHTML='<div class="card setup-card">'+(gameStarted?'<p>当前棋局：'+currentGame+'。</p>':'')+
   '<div class="setup-group"><strong>对弈模式</strong><div class="segments game-modes" role="group" aria-label="新局模式">'+modeButtons+'</div></div>'+
   setupOptions+'<div class="setup-group"><strong>'+(localSetup?'棋盘朝向':'执棋方')+'</strong><div class="segments" role="group" aria-label="'+(localSetup?'棋盘朝向':'新局执棋')+'">'+colorButtons+'</div></div>'+
   '<div class="actions">'+(gameStarted?action('new','开始新局',true):'')+undo+(ended?action('review-finished','查看复盘',true,!gameHistory.length):finish)+(!immersive&&gameStarted?action('enter-focus','沉浸模式'):'' )+'</div>'+
   (engineError?'<p role="alert">电脑暂未算出走法。本局棋步已保留，可以重试。</p>'+action('retry','重试'):'')+'</div>'+
  (practice?playTool('focus-coach','局中教练','<p>我有将军、吃子或制造威胁的机会吗？走完以后，对手最强的回应是什么？</p>'+action('hint',coachingBusy?'正在分析…':'看一个候选走法',false,!canHint)+(clue?'<div class="coach" role="status">'+clue+'</div>':''),coachOpen):'')+
  playTool('focus-moves','走子记录',moveList(history,false),movesOpen);
 }else{
  const all=reviewMoves(), item=annotations[reviewing], actual=all[reviewing];
  const progress=all.length?('已分析 '+analysed+' / '+all.length+' 手'):'还没有走子';
  const details=item?commentaryFor(item):reviewDone?'已到棋局末尾。':actual?'正在分析这一手…':'回到上一手查看点评。';
  panel.innerHTML=reviewOverview(all)+'<div class="card"><h2>回看这盘棋</h2><p>'+progress+' · 点击棋谱回到落子前 · 点关键步按钮跳过普通走法</p>'+(all.length?'<progress max="'+all.length+'" value="'+analysed+'"></progress>':'')+
   (actual?'<p class="review-title">'+notation(actual,reviewing)+' '+badge(item)+' '+(item?.label||'')+(item?.key?' · 关键步':'')+'</p>':'')+
   '<div class="coach">'+(reviewError?'分析中断，可重新分析。':details)+'</div>'+
   (reviewError?action('retryReview','重新分析'):'')+'</div>'+
   (!archivedGame&&ratingSummary?'<div class="card"><h2>本局评分</h2><p>'+ratingSummary+'</p></div>':'')+'<div class="card"><h2>带标记的棋谱</h2>'+moveList(all,true)+'</div>';
 }
 translateView(document.body);
 if(focusedReviewControl){
  const control=$(focusedReviewControl);
  (control&&!control.disabled?control:$('review-position-label'))?.focus({preventScroll:true});
 }
}
let colorSelection='w';
function moveList(history,interactive){
 if(!history.length) return '<p>还没有走子。</p>';
 return '<div class="moves">'+history.map((m,i)=>interactive?'<button data-ply="'+i+'" class="'+(i===reviewing?'current':'')+'" title="'+(annotations[i]?.label||'待分析')+'">'+notation(m,i)+' '+badge(annotations[i])+'</button>':'<span>'+notation(m,i)+'</span>').join('')+'</div>';
}
function notation(move,i){return (Math.floor(i/2)+1)+(i%2?'… ':'. ')+move.san}
function describe(move){
 const head=names[move.piece]+'从 '+move.from+' 到 '+move.to+'（'+move.san+'）';
 if(move.san.endsWith('#')) return head+'，直接将死。';
 if(move.captured) return head+'，吃掉对手的'+names[move.captured]+(move.san.includes('+')?'，同时将军。':'。先检查对手能不能反吃。');
 if(move.san.includes('+')) return head+'，迫使对方应将。看看对手还有哪些应对。';
 if(move.san.startsWith('O-O')) return head+'，把王转移到侧翼，同时让车更靠近中心。';
 if(['b','n'].includes(move.piece)&&/[18]$/.test(move.from)) return head+'，让轻子离开底线。观察它新控制了哪些格子。';
 return head+'。比较走完后双方控制的格子，再检查对手的将军和吃子。';
}
async function reply(){
 if(localGame()||ended||opponentBusy||game.isGameOver()||game.turn()===player) return;
 const id=epoch;
 const {depth,spread}=engineProfile(activeLevel);
 const history=moves();
 opponentBusy=true; engineError=false; render();
 try{
  const list=await engine(initialFen,depth,history,2400,spread);
  if(id!==epoch)return;
  if(!list.length)throw Error('no engine moves');
  const options=list.filter(x=>x.score>=list[0].score-spread);
  game.move(options[Math.floor(Math.random()*options.length)].move);
 }catch{if(id===epoch)engineError=true}
 if(id===epoch){
  opponentBusy=false;
  if(game.isGameOver()) finishGame();
  else if(tab==='review') startReview();
  else render();
 }
}
function switchTab(next){
 if(tab===next) return;
 if(immersive)setImmersive(false);
 tab=next; marks=[]; selected='';
 if(isBook())bookResume();
 if(tab==='review'){reviewDemo=null;archivedGame=finishedGame?null:recentGames[0]??null;reviewing=0;startReview()}
 render();
 if(isBook())$('book-flow').querySelector('[data-book-case][aria-pressed="true"]')?.scrollIntoView({block:'nearest'});
}
async function squareClick(square){
 const position=shown();
 if((tab==='play'&&(!gameStarted||previewPly!==null))||(isBook()&&(!bookTraining.position||bookTraining.revealed||(bookTraining.trial?bookTraining.trial.ply===bookTraining.trial.route.moves.length:bookTraining.finished)||bookTraining.busy||bookReplyPending()))||(tab==='opening'&&(!opening.practice||opening.done))||tab==='review'||(tab==='play'&&(opponentBusy||ended||game.isGameOver()||(!localGame()&&game.turn()!==player)))) return;
 const piece=position.get(square);
 const candidates=selected?position.moves({square:selected,verbose:true}).filter(m=>m.to===square):[];
 if(!candidates.length){
  selected=piece?.color===position.turn()&&selected!==square?square:'';
  render(); board.querySelector('[data-square="'+square+'"]')?.focus({preventScroll:true}); return;
 }
 let move=candidates[0];
 if(candidates.length>1){
  const dialog=$('promotion');
  dialog.returnValue=''; dialog.showModal();
  await new Promise(resolve=>dialog.addEventListener('close',resolve,{once:true}));
  move=candidates.find(m=>m.promotion===dialog.returnValue);
  if(!move||position!==shown()) return;
 }
 selected=''; marks=[];
 if(isBook()){
  if(!bookLine()){void bookAnalyse(move,fen=>engine(fen,2),()=>{if(isBook())render()});return}
  bookMove(move);render();$('book-reply')?.focus({preventScroll:true});return}
 if(tab==='opening'){
  openingMove(move);render();
  if(opening.done){
   const finish=$('opening-finish');
   finish?.focus({preventScroll:true});
   finish?.scrollIntoView({block:'nearest'});
  }
  return;
 }
 epoch++; coachingBusy=false; clue=''; stopReview();
 game.move(move);
 if(game.isGameOver()) finishGame();
 else{render();reply()}
}
function changePly(ply){
 if(!Number.isInteger(ply)||ply<0||ply>reviewMoves().length)return;
 reviewing=ply; reviewDemo=null; marks=[]; render();
}
async function hint(){
 const id=epoch;
 coachingBusy=true; clue=''; marks=[]; render();
 try{
  const [best]=await engine(new Chess().fen(),3,moves());
  if(id===epoch&&best){clue=describe(best.move); if(tab==='play') marks=[best.move.from,best.move.to]}
 }catch{if(id===epoch) clue='分析暂时失败，可以再试一次。'}
 if(id===epoch){coachingBusy=false;render()}
}
function commentaryFor(item){
 const best=item.best, played=item.played;
 const same=played.move.san===best.move.san;
 const before=reviewBoard();
 const color=before.turn(), enemy=color==='w'?'b':'w';
 const material={p:1,n:3,b:3,r:5,q:9,k:0};
 const balance=position=>position.board().flat().reduce((sum,piece)=>
  piece?sum+(piece.color===color?1:-1)*material[piece.type]:sum,0);
 function examine(line){
  const position=new Chess(before.fen()), move=line.move, reply=line.reply;
  position.move(move);
  if(position.isCheckmate())return {reason:'直接将死，对手没有合法应手。',balance:balance(position)};
  if(position.isStalemate())return {reason:'对手没有合法走法，局面逼和。',balance:balance(position)};
  const targets=position.board().flat().filter(piece=>piece&&piece.color===enemy&&piece.type!=='k'&&
   position.attackers(piece.square,color).includes(move.to)&&
   !before.attackers(piece.square,color).includes(move.from));
  targets.sort((a,b)=>material[b.type]-material[a.type]);
  const facts=[];
  if(move.captured)facts.push('吃掉 '+move.to+' 的'+names[move.captured]);
  if(move.promotion)facts.push('兵升变为'+names[move.promotion]);
  if(position.isCheck())facts.push('将军，迫使对方先应将');
  if(move.san.startsWith('O-O'))facts.push('王离开中央，车参与中央线路');
  if(targets.length)facts.push('新攻击 '+targets.slice(0,2).map(piece=>piece.square+' 的'+names[piece.type]).join('、'));
  if(!facts.length){
   const center=['d4','e4','d5','e5'].filter(square=>
    position.attackers(square,color).includes(move.to)&&!before.attackers(square,color).includes(move.from));
   if(center.length)facts.push('新控制中心格 '+center.join('、'));
  }
  if(reply){
   position.move(reply);
   facts.push('引擎预计对手应 '+reply.san+(reply.captured?'，吃掉 '+reply.to+' 的'+names[reply.captured]:''));
  }
  return {reason:facts.join('。')+(facts.length?'。':''),balance:balance(position)};
 }
 const recommended=examine(best), actual=same?recommended:examine(played);
 const gap=Math.max(0,best.score-played.score);
 let comparison='';
 if(same)comparison='实战走出了引擎首选。';
 else if(best.score>99000&&played.score<99000)comparison='首选保留了引擎算到的将死，实战错过了这个机会。';
 else if(played.score< -99000&&best.score> -99000)comparison='实战让对手获得引擎算到的将死，首选能避开这条将死路线。';
 else if(recommended.balance>actual.balance)comparison='按这两条应手比较，首选的子力差多 '+(recommended.balance-actual.balance)+' 分（兵＝1 分）。';
 else if(gap<=18)comparison='两步的引擎评分接近，实战也是可选走法。';
 else comparison='首选高约 '+(gap/100).toFixed(1)+' 兵分。当前搜索给出了差距，具体长远计划仍需结合局面判断。';
 return '<div class="review-explanation"><div><strong>'+(same?'实战也是首选':'引擎首选')+' · '+best.move.san+'</strong>'+
  (recommended.reason?'<div>'+recommended.reason+'</div>':'')+'</div>'+
  (same?'':'<div><strong>实战 · '+played.move.san+'</strong>'+(actual.reason?'<div>'+actual.reason+'</div>':'')+'</div>')+
  '<div class="review-takeaway">'+comparison+'</div></div>';
}
let reviewSignature='';
function stopReview(){
 reviewDemo=null;
 reviewWorker?.terminate();reviewWorker=null;annotations=[];analysed=0;reviewDone=false;reviewError=false;reviewSignature='';
}
function recordRating(history){
 if(activeMode!=='rated'||rated||outcome===null)return;
 rated=true;
 const played=history.filter(move=>move.color===player).length;
 if(played<4&&!game.isGameOver()){
  ratingSummary='本局走子较少，未计入站内估分。';
  return;
 }
 if(!played)return;
 const previous=rating;
 rating={...updateRating(previous,activeLevel,outcome),updated:Date.now()};
 const diff=rating.elo-previous.elo;
 ratingSummary='站内估分 '+rating.elo+'（'+(diff>=0?'+':'')+diff+'）。下一局推荐档位 '+rating.recommendation+'。';
 saveProgressValue('first-move-rating',rating);
}
function summarizePractice(){
 if(archivedGame||activeMode!=='practice'||!ended||!reviewDone)return;
 const history=moves();
 const personal=annotations.filter((_,i)=>history[i].color===player);
 const strong=personal.filter(item=>item.tone==='good'||item.tone==='bright').length;
 const errors=personal.filter(item=>item.tone==='bad').length;
 ratingSummary='你的 '+personal.length+' 手中，引擎标为好棋或强手的有 '+strong+' 手，失误或漏着有 '+errors+' 手。练习局不计入站内 Elo。';
}
function startReview(){
 const history=reviewMoves();
 if(!history.length){stopReview();return}
 const signature=reviewFen()+'|'+history.map(m=>m.san).join(' ');
 if(signature===reviewSignature&&!reviewError){summarizePractice();return}
 stopReview();reviewSignature=signature;
 const worker=new Worker('engine.mjs',{type:'module'});
 reviewWorker=worker;
 worker.onerror=()=>{worker.terminate();reviewWorker=null;reviewError=true;if(tab==='review')render()};
 worker.onmessage=({data})=>{
  if(worker!==reviewWorker)return;
  if(data.error){worker.onerror();return}
  if(data.done){reviewDone=true;worker.terminate();reviewWorker=null;summarizePractice()}
  else if(data.best&&data.played){
   const highlight=reviewHighlight(data.played,data.best,data.second);
   const grade=highlight?{tone:'bright',tag:'✦',label:'亮点',key:true}:classify(data.played,data.best);
   annotations[data.step]={...grade,best:data.best,second:data.second,played:data.played};
   analysed++;
  }
  if(tab==='review')render();
  else if(data.done)renderAssessment();
 };
 worker.postMessage({fen:reviewFen(),review:true,history});
}
function reviewOverview(history){
 if(!history.length)return '';
 const opening=identifyOpening(reviewFen(),history,openingCatalog);
 const bookPlies=opening?.plies??0;
 const sides=['w','b'].map(color=>{
  const items=annotations.filter((_,i)=>i>=bookPlies&&history[i]?.color===color);
  const accuracy=reviewAccuracy(items);
  const count=tone=>items.filter(item=>item.tone===tone).length;
  return '<div><span>'+(color==='w'?'白方':'黑方')+'</span><strong>'+ (accuracy===null?'—':accuracy+'%')+
   '</strong><small>✦ 亮点 '+count('bright')+' · 好棋 '+count('good')+' · 可行 '+count('fine')+
   ' · 欠佳 '+count('warn')+' · 失误 '+count('bad')+'</small><small>已评 '+items.length+' 手</small></div>';
 }).join('');
 const jumps=(tone,label)=>{
  const indices=annotations.flatMap((item,i)=>i>=bookPlies&&item.tone===tone?[i]:[]);
  if(tone==='bad')indices.sort((a,b)=>(annotations[b].best.score-annotations[b].played.score)-(annotations[a].best.score-annotations[a].played.score));
  if(!indices.length)return '';
  return '<h3>'+label+'</h3><div class="actions">'+indices.slice(0,4).map(i=>
   '<button data-ply="'+i+'">'+(history[i].color==='w'?'白 ':'黑 ')+notation(history[i],i)+' · '+annotations[i].label+'</button>').join('')+'</div>';
 };
 const openingLabel=opening?opening.name+(opening.variation&&opening.variation!=='代表路线'?' · '+opening.variation:''):
  reviewFen()===new Chess().fen()?'未匹配到站内开局':'自定义起始局面';
 return '<section class="card review-overview"><h2>复盘评分</h2><p>开局 · '+openingLabel+'</p>'+
  '<p>站内估算准确率'+(reviewDone?'':'（分析中）')+'</p><div class="review-sides">'+sides+'</div>'+
  '<details><summary>评分怎么算</summary><p>前 '+bookPlies+' 手匹配站内开局谱，从统计中剔除。其余每手按实战与引擎首选的评分差换算成 0–100 分，再按执棋方取平均。亮点标记只给明显优于次选或在当前搜索深度下唯一找到将杀的引擎首选。</p></details>'+
  jumps('bad','优先复盘')+jumps('bright','值得回看')+'</section>';

}
function finishGame(resigned=false){
 if(ended)return;
 epoch++;ended=true;opponentBusy=false;coachingBusy=false;
 if(resigned)outcome=0;
 else if(game.isCheckmate())outcome=game.turn()===player?0:1;
 else if(game.isDraw())outcome=.5;
 previewPly=null;
 const result=resigned?'你已认输':game.isCheckmate()?(game.turn()==='w'?'黑方获胜 · 将死':'白方获胜 · 将死'):game.isDraw()?(game.isStalemate()?'和棋 · 逼和':'和棋'):'棋局已结束';
 const history=moves();
 recordRating(history);
 if(history.length){
  finishedGame={time:Date.now(),fen:initialFen,history,player,result};
  recentGames=[finishedGame,...recentGames].slice(0,3);
  saveRecent();
 }
 if(tab==='review'){startReview();render();return}
 render();
 if(tab!=='play')return;
 $('result-title').textContent=result;
 $('result-text').textContent=ratingSummary||'可以查看复盘，或沿用本局设置再下一盘。';
 $('game-result').returnValue='';
 translateView($('game-result'));
 $('game-result').showModal();
}
function startNewGame(rematch=false){
   gameStarted=true;
   archivedGame=null; finishedGame=null;
   previewPly=null;
   epoch++; stopReview(); rated=false; ratingSummary=''; outcome=null;
   if(!rematch){
    activeSetup=mode==='local'?boardSetup:'standard';
    player=colorSelection==='random'?(Math.random()<.5?'w':'b'):colorSelection;
    activeMode=mode; activeLevel=selectedDifficulty();
   }
   initialFen=startingPosition(activeSetup==='shuffle');
   game.load(initialFen); ended=false; opponentBusy=false; coachingBusy=false; engineError=false; clue=''; selected=''; marks=[];
   setImmersive(true,true); render(); window.scrollTo(0,0); $('exit-focus').focus(); reply();
}
$('game-result').addEventListener('close',()=>{
 const choice=$('game-result').returnValue;
 if(choice==='review')switchTab('review');
 if(choice==='rematch')startNewGame(true);
});
document.querySelector('nav').addEventListener('click',event=>{if(event.target.dataset.tab) switchTab(event.target.dataset.tab)});
board.addEventListener('click',event=>{const el=event.target.closest('[data-square]');if(el) squareClick(el.dataset.square)});
document.querySelector('main').addEventListener('change',event=>{
 const {id,value}=event.target;
 if(id==='difficulty') level=Number(value);
 if(id==='color') colorSelection=value;
 if(id==='mode') mode=value;
});
const scanDialog=$('book-scan-dialog');
function refreshBookScan(){
 const page=bookTraining.reference;
 const label=bookSourceLabel(page);
 $('book-scan-title').textContent=label;
 const image=$('book-scan-image');
 image.src='book-pages/'+page+'.webp';
 image.alt=label;
 $('book-scan-scroll').scrollTop=0;
 $('book-scan-prev').disabled=page===bookCase().page;
 $('book-scan-next').disabled=page===bookCase().end;
}
function openBookScan(){
 $('book-scan-prev').textContent=inEnglish()?'Previous page':'上一页';
 $('book-scan-next').textContent=inEnglish()?'Next page':'下一页';
 $('book-scan-close').textContent=inEnglish()?'Close':'关闭';
 refreshBookScan();
 scanDialog.showModal();
}
function turnBookPage(offset){
 const page=bookTraining.reference+offset;
 const {page:first,end}=bookCase();
 if(page<first||page>end)return;
 bookTraining.reference=page;
 if(scanDialog.open){
  refreshBookScan();
  const target=$(offset<0?'book-scan-prev':'book-scan-next');
  if(target.disabled)$('book-scan-close').focus();
 }else{
  const id=offset<0?'book-page-prev':'book-page-next';
  render();
  const target=$(id);
  (target?.disabled?$('book-scan-open'):target)?.focus({preventScroll:true});
 }
}
$('book-scan-prev').addEventListener('click',()=>turnBookPage(-1));
$('book-scan-next').addEventListener('click',()=>turnBookPage(1));
scanDialog.addEventListener('keydown',event=>{
 if(event.key!=='ArrowLeft'&&event.key!=='ArrowRight')return;
 event.preventDefault();
 turnBookPage(event.key==='ArrowLeft'?-1:1);
});
scanDialog.addEventListener('close',()=>{
 render();
 $('book-scan-open')?.focus({preventScroll:true});
});
document.querySelector('main').addEventListener('click',event=>{
 const control=event.target.closest('button');
 if(!control)return;
 const {id,dataset}=control;
 if(dataset.difficulty!==undefined){level=Number(dataset.difficulty);render();return}
 if(dataset.mode){mode=dataset.mode;render();return}
 if(dataset.boardSetup){boardSetup=dataset.boardSetup;render();return}
 if(dataset.color){colorSelection=dataset.color;render();return}
 if(dataset.openingInsight){
  opening.insight=dataset.openingInsight;
  render();
  panel.querySelector('[data-opening-insight][aria-pressed="true"]')?.focus({preventScroll:true});
  return;
 }
 if(dataset.openingFamily){openingSelectFamily(dataset.openingFamily);selected='';render();return}
 if(dataset.openingBranch!==undefined){
  openingFollowBranch(Number(dataset.openingBranch));selected='';render();
  $('opening-next')?.focus({preventScroll:true});return;
 }
 if(dataset.openingPly!==undefined){
  openingSeek(Number(dataset.openingPly));render();
  panel.querySelector('[aria-current="step"]')?.focus({preventScroll:true});return;
 }
 if(dataset.bookTrial!==undefined){
  bookStartTrial(Number(dataset.bookTrial));selected='';render();
  $('book-turn-status')?.focus({preventScroll:true});return;
 }
 if(dataset.bookReplayPly!==undefined){
  bookSeek(Number(dataset.bookReplayPly));selected='';render();
  panel.querySelector('[data-book-replay-ply][aria-current="step"]')?.focus({preventScroll:true});
  return;
 }
 if(dataset.bookOpening){
  const index=openingCatalog.findIndex(lesson=>lesson.page===Number(dataset.bookOpening));
  if(index>=0){opening.family=String(openingCatalog[index].family);openingSetup(index,false);switchTab('opening');$('opening-plan').scrollIntoView({block:'start'});}
  return;
 }
 if(dataset.bookCategory||dataset.bookCase){
  bookReset(Number(dataset.bookCategory||dataset.bookCase)-1);selected='';marks=[];render();
  if(dataset.bookCase)document.querySelector('main[data-mode=drill] .workspace').scrollIntoView({block:'start'});
  return;
 }
 if(dataset.openingSide){openingSelectSide(dataset.openingSide);selected='';marks=[];render();return}
 if(dataset.opening!==undefined){const index=Number(dataset.opening);if(index!==opening.index){openingSetup(index,false);selected='';marks=[];render()}return}
 if(dataset.recent!==undefined){
  const entry=recentGames[Number(dataset.recent)];
  if(entry){archivedGame=entry===finishedGame?null:entry;reviewing=0;marks=[];stopReview();startReview();render()}
  return;
 }
 if(dataset.ply!==undefined){changePly(Number(dataset.ply));return}
 switch(id){
  case 'book-hint':bookTraining.hinted=!bookTraining.hinted;render();break;
  case 'book-reveal':bookReveal();render();break;
  case 'book-restart':bookReset();selected='';render();break;
  case 'book-trial-hint':bookTrialHint();render();$('book-turn-status')?.focus({preventScroll:true});break;
  case 'book-trial-end':bookEndTrial();selected='';render();$('book-turn-status')?.focus({preventScroll:true});break;
  case 'book-reply':bookReply();selected='';render();$('book-turn-status')?.focus({preventScroll:true});break;
  case 'book-demo':bookDemo();selected='';render();($('book-demo')?.disabled?$('book-replay-back'):$('book-demo'))?.focus({preventScroll:true});break;
  case 'book-replay-back':bookSeek(bookTraining.ply-1);selected='';render();($('book-replay-back')?.disabled?$('book-demo'):$('book-replay-back'))?.focus({preventScroll:true});break;
  case 'book-prev':bookReset(bookTraining.index-1);selected='';render();break;
  case 'book-next':bookReset(bookTraining.index+1);selected='';render();break;
  case 'book-page-prev':turnBookPage(-1);break;
  case 'book-page-next':turnBookPage(1);break;
  case 'book-scan-open':openBookScan();break;
  case 'opening-timeline-toggle':
   opening.timelineOpen=!opening.timelineOpen;render();$('opening-timeline-toggle')?.focus({preventScroll:true});break;
  case 'opening-learn': openingSetup(opening.index,false);selected='';render();break;
  case 'opening-practice': openingSetup(opening.index,true);selected='';render();break;
  case 'opening-reset': openingSetup();selected='';render();break;
  case 'opening-prev': openingStep(-1);render();($('opening-prev').disabled?$('opening-next'):$('opening-prev')).focus({preventScroll:true});break;
  case 'opening-verify':
   openingSetup(opening.index,false);selected='';setImmersive(true);render();window.scrollTo(0,0);$('opening-next')?.focus();break;
  case 'opening-next': openingStep(1);render();($('opening-next').disabled?$('opening-practice'):$('opening-next')).focus({preventScroll:true});break;
  case 'opening-answer': openingAnswer();render();break;
  case 'peek-prev': previewPly=Math.max(0,(previewPly??moves().length)-1);selected='';render();break;
  case 'peek-next': previewPly=previewPly+1>=moves().length?null:previewPly+1;render();break;
  case 'peek-live': previewPly=null;render();break;
  case 'review-finished': switchTab('review');break;
  case 'enter-focus':
   setImmersive(true);render();window.scrollTo(0,0);$('exit-focus').focus();break;
  case 'adjust-ready':{
   const setting=panel.querySelector('.setup-card [aria-pressed="true"]');
   setting?.focus({preventScroll:true});
   panel.scrollIntoView({block:'nearest'});
   break;
  }
  case 'start-ready':
  case 'new':
   startNewGame();break;
  case 'undo':
   epoch++;stopReview();game.undo();if(!localGame()&&game.turn()!==player) game.undo();
   selected='';marks=[];clue='';coachingBusy=false;engineError=false;render();break;
  case 'finish': finishGame();break;
  case 'resign': finishGame(true);break;
  case 'retry': reply();break;
  case 'hint': hint();break;
  case 'prev': changePly(reviewing-1);break;
  case 'forward': changePly(reviewing+1);break;
  case 'prevKey': changePly(annotations.findLastIndex((a,i)=>a?.key&&i<reviewing));break;
  case 'nextKey': changePly(annotations.findIndex((a,i)=>a?.key&&i>reviewing));break;
  case 'review-my-mistakes':{
   const mistakes=myReviewMistakes(reviewMoves());
   changePly(mistakes[mistakes.indexOf(reviewing)+1]??mistakes[0]);
   break;
  }
  case 'review-show-actual':
  case 'review-show-best':
   reviewDemo={line:id==='review-show-actual'?'played':'best',step:1};
   render();break;
  case 'review-show-reply':
   if(reviewDemo){reviewDemo.step=reviewDemoMoves().length;render()}
   break;
  case 'review-reset-demo': reviewDemo=null;render();break;
  case 'retryReview': startReview();render();break;

 }
});
useOpeningNames(openingCatalog);
const languageSwitch=$('language-switch');
function setLanguage(language){
 document.documentElement.lang=language;
 document.title=language==='en'?'First Move · Chess Studio':'先手 · 国际象棋训练';
}
try{setLanguage(localStorage.getItem('first-move-language')==='en'?'en':'zh-CN')}catch{}
languageSwitch.addEventListener('click',()=>{
 const language=inEnglish()?'zh-CN':'en';
 restoreView(document.body);
 setLanguage(language);
 try{localStorage.setItem('first-move-language',language)}catch{}
 render();
});
render();

const syncButton=$('progress-sync');
const readProgress=()=>normalizeProgress({
  openings:completedOpenings(),studies:completedStudies(),
  recent:recentGames.filter(entry=>Array.isArray(entry?.history)).map(compactGame),
  rating
 });
function applyProgress(state){
  restoreCompletedOpenings(state.openings);
  restoreCompletedStudies(state.studies);
  if(state.rating)rating=state.rating;
  const existing=new Map(recentGames.filter(entry=>Array.isArray(entry?.history)).map(entry=>[gameKey(compactGame(entry)),entry]));
  recentGames=state.recent.map(entry=>existing.get(gameKey(entry))??expandGame(entry));
  try{
   localStorage.setItem(archiveKey,JSON.stringify(recentGames));
   localStorage.setItem('first-move-rating',JSON.stringify(rating));
  }catch{}
  render();
}
if(privateSite){
 const syncProgress=startProgressSync({
 read:readProgress,
 apply:applyProgress,
 status:text=>{
  syncButton.textContent=text;
  translateView(syncButton);
  syncButton.hidden=!text;
 }
});
syncButton.addEventListener('click',syncProgress);
}
const progressDialog=$('progress-dialog');
$('progress-transfer').addEventListener('click',()=>{
 $('progress-transfer-status').textContent='';
 translateView(progressDialog);
 progressDialog.showModal();
});
$('progress-export').addEventListener('click',()=>{
 const blob=new Blob([JSON.stringify({format:'first-move-progress',version:1,progress:readProgress()},null,2)],
  {type:'application/json'});
 const url=URL.createObjectURL(blob),link=document.createElement('a');
 link.href=url;link.download='first-move-progress.json';
 link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
});
const progressFile=$('progress-file');
$('progress-import').addEventListener('click',()=>progressFile.click());
progressFile.addEventListener('change',async()=>{
 const file=progressFile.files[0];
 progressFile.value='';
 if(!file)return;
 const status=$('progress-transfer-status');
 try{
  if(file.size>2000000)throw Error('size');
  const data=JSON.parse(await file.text());
  if(data?.format!=='first-move-progress'||data.version!==1||
   !Array.isArray(data.progress?.openings)||!Array.isArray(data.progress?.studies)||
   !Array.isArray(data.progress?.recent))throw Error('format');
  applyProgress(mergeProgress(readProgress(),normalizeProgress(data.progress)));
  saveProgressValue(archiveKey,recentGames);
  status.textContent=inEnglish()?'Progress merged.':'进度已合并。';
 }catch{
  status.textContent=inEnglish()?'Could not import this backup.':'无法导入此备份。';
 }
});

// Cloud transfers are explicit so a shared browser cannot silently send one
// learner's local progress to another learner's Google account.
const accountStatus=$('account-progress-status');
const accountButtons=['account-login','account-save','account-restore','account-logout'].map($);
const [loginButton,saveButton,restoreButton,logoutButton]=accountButtons;
let cloud, account, accountNotice;
function paintAccount(){
 if(accountNotice)accountStatus.textContent=inEnglish()?accountNotice.en:accountNotice.zh;
 const trigger=$('progress-transfer'),avatar=$('account-avatar');
 trigger.replaceChildren();avatar.replaceChildren();
 trigger.classList.toggle('account-trigger',Boolean(account));
 trigger.setAttribute('aria-label',account?(inEnglish()?'Account and sync':'账号与同步'):(inEnglish()?'Sign in / Sync':'登录 / 同步'));
 const makeAvatar=()=>{
  const fallback=document.createElement('span');
  fallback.className='avatar-fallback';
  fallback.textContent=(Array.from((account?.displayName||account?.email||'♛').trim())[0]||'♛').toUpperCase();
  if(account?.photoURL){
   const image=document.createElement('img');image.src=account.photoURL;image.alt='';image.referrerPolicy='no-referrer';
   image.addEventListener('error',()=>image.replaceWith(fallback),{once:true});
   return image;
  }
  return fallback;
 };
 if(account){trigger.append(makeAvatar());avatar.append(makeAvatar())}
 else trigger.textContent=inEnglish()?'Sign in / Sync':'登录 / 同步';
 avatar.hidden=!account;
 $('progress-description').hidden=Boolean(account);
 $('account-backup-title').textContent=account?.displayName||account?.email||(inEnglish()?'Sign in / Sync':'登录 / 同步');
 $('progress-title').textContent=inEnglish()?'Account and sync':'账号与同步';
 progressDialog.querySelector('.backup-heading button').textContent=inEnglish()?'Close':'关闭';
 $('progress-description').textContent=account?(inEnglish()?'Merge progress manually when needed.':'需要时手动合并进度。'):(inEnglish()?'You can use the site without signing in. Progress stays on this device.':'不登录也能使用，进度保存在本机。');
}

function accountMessage(zh,en){
 accountNotice={zh,en};
 accountStatus.textContent=inEnglish()?en:zh;
}
$('progress-transfer').addEventListener('click',paintAccount);
async function transferWithAccount(work){
 accountButtons.forEach(button=>button.disabled=true);
 try{await work()}
 catch(error){
  if(error.code==='permission-denied')accountMessage('云端同步权限尚未启用。','Cloud sync access is not enabled yet.');
  else if(error.code==='auth/popup-closed-by-user')accountMessage('已取消登录。','Sign-in cancelled.');
  else accountMessage('无法完成操作，请重试。','Could not complete the request. Try again.');
 }finally{accountButtons.forEach(button=>button.disabled=false)}
}
async function openCloud(){
 if(cloud)return cloud;
 const [{connectProgressCloud},{firebaseProgressConfig}]=await Promise.all([
  import('./progress-cloud.mjs'),import('./firebase-config.mjs?project=tool-1c6dc')
 ]);
 cloud=connectProgressCloud(firebaseProgressConfig);
 cloud.watch(user=>{
  account=user;
  loginButton.hidden=Boolean(user);
  [saveButton,restoreButton,logoutButton].forEach(button=>button.hidden=!user);
  accountNotice=null;
  accountMessage(user?'手动同步 · 需要时合并进度':'未登录 · 本机进度可正常使用',user?'Manual sync · Merge when needed':'Signed out · Local progress remains available');
  paintAccount();
 });
 return cloud;
}
$('progress-transfer').addEventListener('click',()=>{
 // Restore a prior session before showing account actions.
 if(!cloud)void transferWithAccount(openCloud);
});
loginButton.addEventListener('click',()=>transferWithAccount(async()=>{
 await (await openCloud()).login();
}));
logoutButton.addEventListener('click',()=>transferWithAccount(()=>cloud.logout()));
function applyAccountProgress(progress){
 applyProgress(mergeProgress(readProgress(),normalizeProgress(progress)));
}
saveButton.addEventListener('click',()=>transferWithAccount(async()=>{
 const user=account;
 const local=readProgress();
 const saved=await cloud.save(remote=>mergeProgress(normalizeProgress(remote??{}),local));
 if(account?.uid!==user.uid)return;
 applyAccountProgress(saved);
 accountMessage('已把本机进度合并到 Google 账号。','Local progress merged into your Google account.');
}));
restoreButton.addEventListener('click',()=>transferWithAccount(async()=>{
 const user=account;
 const saved=await cloud.restore();
 if(account?.uid!==user.uid)return;
 if(!saved){
  accountMessage('这个账号还没有棋站进度。','This account has no chess progress yet.');
  return;
 }
 applyAccountProgress(saved);
 accountMessage('已合并账号进度。','Account progress merged.');
}));

// Restore the login indicator only; progress transfers remain explicit.
void transferWithAccount(openCloud);
languageSwitch.addEventListener('click',paintAccount);
paintAccount();
