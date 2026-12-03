import {inEnglish,translate,useOpeningCopy} from './locale.mjs';
import {saveProgressValue} from './progress-sync.mjs';
import {openingPlans} from './opening-plans.mjs';
import {catalog,branches,families} from './opening-catalog.mjs';
import {openingNotes} from './opening-notes.mjs';
import {Chess} from './chess.mjs';
import {openingDiagram,openingAssessment,openingPopularity,openingGames,historyExtra} from './opening-guide.mjs';
import {variationNotes} from './variation-notes.mjs';

useOpeningCopy(openingNotes);

const lessons=[
 {name:'意大利开局',side:'w',page:18,line:'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4',idea:'先出子，再打开中心。白象瞄着 f7，c3 为 d4 做准备。',
 cues:['先用王前兵争中心。','出王翼马，顺便攻击 e5 的兵。','把王翼象放到能瞄住 f7 的斜线。','用 c 兵准备下一手 d4。','黑马已经出动。用 d 兵挑战 e5，打开中心。']},
 {name:'苏格兰开局',side:'w',page:104,line:'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nc3',idea:'用 d4 及早打开中心，练习让每次出子都带着任务。',
 cues:['先用王前兵占住中心。','出马，同时攻击 e5。','用另一枚中心兵挑战 e5。','用已经出动的马收回 d4 的兵。','出后翼马，保护 e4 的兵。']},
 {name:'西班牙开局',side:'w',page:42,line:'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O',idea:'用象向保护 e5 的黑马施压，随后完成王车易位。',
 cues:['先占住中心。','出马对 e5 施压。','用象攻击保护 e5 的黑马。','保留象对 c6 黑马的压力，并让开 a6 兵的攻击。','先把王转移到安全位置。']},
 {name:'卡罗–卡恩防御',side:'b',page:171,line:'e4 c6 d4 d5 e5 Bf5 Nf3 e6',idea:'黑方用 c6 支持 d5。白方推进 e5 时，先让浅格象出兵链，再走 e6。',
 cues:['先用 c 兵为 d5 准备支援。','白方已经用双兵占中心，用 d 兵挑战 e4。','让 c8 的象出到兵链外。','浅格象已经出动，用 e 兵支撑 d5。']},
 {name:'法兰西防御',side:'b',page:197,line:'e4 e6 d4 d5 e5 c5 c3 Nc6',idea:'白方的 e5 兵限制黑方空间。黑方用 c5 和 Nc6 共同攻击 d4 这个兵链根基。',
 cues:['先用 e 兵支持下一手 d5。','用 d 兵直接挑战 e4。','从侧面挑战白兵链的根基 d4。','出后翼马，增加对 d4 的压力。']},
 {name:'西西里防御',side:'b',page:244,line:'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6',idea:'黑方用翼兵交换白方的中心兵，形成不对称局面。此处演示通往纳伊多夫变例的一条路线。',
 cues:['用侧翼兵控制 d4。','先稳定 e5 格，并为出子留空间。','用 c 兵交换白方的 d 兵。','出王翼马攻击 e4。','控制 b5，为之后扩大后翼空间做准备。']},
 {name:'后翼弃兵拒绝型',side:'w',page:389,line:'d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3',idea:'用 c4 向 d5 施压，先出 c1 的象，再用 e3 支撑中心。',
 cues:['先用后前兵争中心。','用 c 兵挑战 d5。','出后翼马，再向 d5 施压。','先让 c1 的象出到兵链外，向 f6 的马施压。','用 e 兵撑住 d4，同时为 f1 的象开路。']},
 {name:'王印度防御',side:'b',page:588,line:'d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O',idea:'允许白方先占中心，黑方先完成王翼布阵，再考虑用 ...e5 或 ...c5 反击。',
 cues:['先出马控制 e4。','准备把王翼象移到长斜线。','把象放到已腾出的 g7。','稳住 e5 格，为中心反击做准备。','先把王转移到安全位置。']}
].map((lesson,index)=>({...lesson,family:[0,0,0,1,1,1,2,4][index],notes:openingNotes[index]}));
for(const [family,page,name,english,side,difficulty,line,plan] of catalog){
 lessons.push({family,page,name,side,line,idea:plan,notes:[english,difficulty,families[family],'原书目录','',plan]});
}
const baseNames={
 3:'接受型',18:'c3 与 d4',30:'Ng5 主线',42:'3...a6',104:'4...Nf6',159:'中心推进',
 171:'推进变例',197:'推进变例',244:'纳伊多夫变例',389:'正统体系入门',460:'开放式斯拉夫',
 493:'古典布阵',517:'封闭式',536:'鲁宾斯坦变例',588:'王翼布阵',675:'反色西西里'
};
for(const lesson of lessons){
 lesson.lines=[{
  name:baseNames[lesson.page]||'代表路线',moves:lesson.line.split(' '),page:lesson.page===244?246:lesson.page,plan:lesson.idea,cues:lesson.cues
 },...(branches[lesson.page]||[]).map(([name,english,line,plan,page])=>({name,english,moves:line.split(' '),plan,page:page||lesson.page}))];
}
export const openingCatalog=lessons;

let completed=new Set();
try{completed=new Set(JSON.parse(localStorage.getItem('first-move-openings-complete')||'[]').filter(i=>Number.isInteger(i)&&i>=0&&i<lessons.length))}catch{}
export const completedOpenings=()=>[...completed];
export function restoreCompletedOpenings(values){
 completed=new Set(values.filter(i=>i<lessons.length));
 try{localStorage.setItem('first-move-openings-complete',JSON.stringify([...completed]))}catch{}
}
export const openingProgress=()=>({done:completed.size,total:lessons.length});
export function openingSelectSide(side){
 if(side===openingSide())return;
 const index=lessons.findIndex((lesson,i)=>lesson.side===side&&visibleInFamily(lesson,i));
 if(index>=0)openingSetup(index,false);
 else{
  opening.family='recommended';
  openingSetup(lessons.findIndex(lesson=>lesson.side===side),false);
 }
}
function visibleInFamily(lesson,index){
 return opening.family==='all'||(opening.family==='recommended'?index<8:lesson.family===Number(opening.family));
}
export function openingSelectFamily(family){
 opening.family=family;
 if(visibleInFamily(lessons[opening.index],opening.index))return;
 const index=lessons.findIndex((lesson,i)=>lesson.side===openingSide()&&visibleInFamily(lesson,i));
 if(index>=0)openingSetup(index,false);
}
export function openingSelectLine(branch){
 if(!lessons[opening.index].lines[branch])return;
 opening.branch=branch;
 openingSetup(opening.index,false);
}
export const opening={index:0,branch:0,family:'recommended',position:new Chess(),practice:false,feedback:'',done:false};

export function openingSide(){return lessons[opening.index].side}
const lineName=line=>inEnglish()?(line.english||translate(line.name)):line.name;
const selectedLine=()=>lessons[opening.index].lines[opening.branch];
export function openingSetup(index=opening.index,practice=opening.practice){
 const branch=index===opening.index?opening.branch:0;
 Object.assign(opening,{index,branch,practice,position:new Chess(),feedback:'',done:false,timelineOpen:!practice,insight:'center'});
 if(practice&&openingSide()==='b')opening.position.move(selectedLine().moves[0]);
}
export function openingStep(delta){
 const line=selectedLine().moves;
 const n=opening.position.history().length;
 if(delta<0)opening.position.undo();
 else if(n<line.length)opening.position.move(line[n]);
}
export function openingMove(move){
 const line=selectedLine(), ply=opening.position.history().length;
 if(move.san!==line.moves[ply]){
  opening.feedback=move.san+' 是合法走法。本课要练的是当前提示里的计划，可以再走一次。';
  return;
 }
 opening.position.move(move);
 if(line.moves[ply+1])opening.position.move(line.moves[ply+1]);
 opening.done=opening.position.history().length>=line.moves.length;
 if(opening.done){
  completed.add(opening.index);
  saveProgressValue('first-move-openings-complete',[...completed]);
 }
 opening.feedback=opening.done?'路线已走完，可查看棋盘上的局势重点。':'走对了。看看对方的应手，再决定下一步。';
}
export function openingCatalogPanel(){
 const side=openingSide();
 const choices=lessons.map((item,i)=>{
  if(item.side!==side||!visibleInFamily(item,i))return '';
  const [en,level,,hint]=item.notes;
  return '<button class="opening-choice" data-opening="'+i+'" aria-pressed="'+(i===opening.index)+'"><strong>'+(inEnglish()?en:item.name)+'</strong>'+(inEnglish()?'':'<small>'+en+'</small>')+'<span>'+level+' · '+(item.lines.length>1?item.lines.length+' 条棋路':hint)+(completed.has(i)?' · 已练完':'')+'</span></button>';
 }).join('');
 const tabs=[['recommended','推荐起步'],['all','全部开局'],...families.map((name,i)=>[String(i),name])];
 return '<section class="card catalog-card" data-family="'+opening.family+'"><div class="section-heading"><div><h2>开局目录</h2><p>先选执棋方，再选开局。目录横向展开，可按原书章节筛选。</p></div><div class="segments" role="group" aria-label="开局执棋方"><button data-opening-side="w" aria-pressed="'+(side==='w')+'">执白</button><button data-opening-side="b" aria-pressed="'+(side==='b')+'">执黑</button></div></div><div class="filter-row" role="group" aria-label="开局分类">'+tabs.map(([value,name])=>'<button data-opening-family="'+value+'" aria-pressed="'+(opening.family===value)+'">'+name+'</button>').join('')+'</div><div class="opening-list opening-catalog">'+(choices||'<p>本类课程以另一方为练习视角。</p>')+'</div></section>';
}
function moveTags(text){
 return (inEnglish()?translate(text):text).replace(/(?:\d+[.…]+\s*)?(?:O-O(?:-O)?|[KQRBN]?[a-h1-8]?x?[a-h][1-8](?:=[QRBN])?)[+#]?(?![a-z0-9])/g,
  move=>'<code class="san-chip">'+move+'</code>');
}
export function openingPanel(){
 const lesson=lessons[opening.index];
 const [english,,type,,origin,plan]=lesson.notes;
 const history=origin||historyExtra(lesson.page);
 const branches=lesson.lines.slice(1,4).map(lineName).join(inEnglish()?', ':'、');
 return '<section class="card lesson-card"><h2>'+(inEnglish()?english:lesson.name)+'</h2>'+
  (inEnglish()?'':'<p class="opening-english">'+english+'</p>')+'<div class="plan-grid"><div>'+openingDiagram(lesson,lesson.lines[0])+openingPopularity(lesson)+'</div><div class="plan-copy">'+
  (history?'<p>'+moveTags(history)+'</p>':'')+'<p><strong>'+type+'</strong> · '+moveTags(plan)+'</p>'+
  (branches?'<p><strong>常见变例</strong> · '+moveTags(branches)+(lesson.lines.length>4?(inEnglish()?' and others':'等'):'')+'</p>':'')+
  '<h3>开局评价</h3><p>'+moveTags(openingAssessment(lesson))+'</p>'+
  '<button id="opening-verify" class="primary"><span>棋盘验证</span><span aria-hidden="true">→</span></button></div></div></section>';
}
function commonPrefix(a,b){
 let i=0;
 while(i<a.length&&i<b.length&&a[i]===b[i])i++;
 return i;
}
export function openingSeek(ply){
 if(opening.practice)return;
 const line=selectedLine().moves;
 opening.position=new Chess();
 for(const san of line.slice(0,ply))opening.position.move(san);
}
export function openingFollowBranch(branch){
 if(!lessons[opening.index].lines[branch])return;
 const prefix=commonPrefix(selectedLine().moves,lessons[opening.index].lines[branch].moves);
 openingSelectLine(branch);
 openingSeek(prefix);
}
const moveLabel=(san,i)=>(Math.floor(i/2)+1)+(i%2?'…':'.')+san;

export function openingBoardControls(action){
 const line=selectedLine(), history=opening.position.history({verbose:true}), ply=history.length;
 const last=history.at(-1);
 const lessonCue=last?.color===openingSide()?line.cues?.[Math.floor((ply-1)/2)]:'';
 const pieceNames={p:'兵',n:'马',b:'象',r:'车',q:'后',k:'王'};
 const explanation=lessonCue||(last?.san.startsWith('O-O')?'王车易位，王移向侧翼。':
  last?.captured?'吃掉了 '+last.to+' 的'+pieceNames[last.captured]+'。':
  last&&['n','b'].includes(last.piece)&&/[18]$/.test(last.from)?pieceNames[last.piece]+'从底线出动。':'');
 const recent=last?'刚走 '+moveLabel(last.san,ply-1)+' · '+last.from+' → '+last.to:'从起始局面开始';
 const status=opening.practice?(opening.feedback||'轮到你，请在棋盘上走一手。'):
  (explanation||(!last?'点「下一步」开始演示。':ply===line.moves.length?'演示完成，可以切换变例或自己试走。':'观察高亮的起点与落点，再继续下一步。'));
 return '<div class="opening-board-tools"><div class="actions">'+(opening.practice?
  action('opening-reset','从头练')+action('opening-answer','看这一手',false,opening.done):
  action('opening-prev','上一步',false,!ply)+action('opening-next','下一步',true,ply>=line.moves.length))+
  '</div><div class="opening-move-note" role="status"><strong>'+moveTags(recent)+'</strong><div>'+moveTags(status)+'</div></div></div>';
}

const center=['d4','e4','d5','e5'];
const homeSquares={w:['b1','g1','c1','f1'],b:['b8','g8','c8','f8']};

export function openingHighlights(){
 if(!opening.done)return [];
 if(opening.insight==='center')return center;
 return opening.position.board().flat().filter(piece=>piece&&
  ['n','b'].includes(piece.type)&&!homeSquares[piece.color].includes(piece.square)).map(piece=>piece.square);
}

function openingFinish(lesson,line){
 const position=opening.position;
 const developed=opening.insight==='development';
 const plan=openingPlans[lesson.page]?.[opening.branch]?.[2]||line.plan;
 const squares=openingHighlights();
 const pieces=squares.map(square=>({square,piece:position.get(square)})).filter(item=>item.piece);
 const occupied=pieces.filter(({piece})=>!developed||piece.color===openingSide());
 const names={p:'兵',n:'马',b:'象',r:'车',q:'后',k:'王'};
 const summary=occupied.map(({square,piece})=>(developed?'':piece.color==='w'?'白':'黑')+names[piece.type]+'在 '+square).join('、');
 return '<section id="opening-finish" class="opening-finish" tabindex="-1" aria-labelledby="opening-finish-title">'+
  '<h3 id="opening-finish-title">✓ 路线走完了</h3><p>'+lineName(line)+'</p>'+
  '<div class="opening-insights" role="group" aria-label="在棋盘上观察">'+
  '<button data-opening-insight="center" aria-pressed="'+!developed+'">看中心</button>'+
  '<button data-opening-insight="development" aria-pressed="'+developed+'">看出子</button></div>'+
  '<p role="status">'+moveTags(developed?(summary?'高亮双方已出动的马和象。你这边'+summary+'。':'高亮双方已出动的马和象。你这边的马和象还在起始位置，或已被交换。'):'高亮中心四格。'+(summary?summary+'。':'中心四格目前都空着。'))+'</p>'+
  '<p class="opening-next-plan"><strong>下一步可以考虑</strong> '+moveTags(plan)+'</p>'+
  openingGames(lesson,line,true)+'</section>';
}

function openingComparison(lesson){
 const line=selectedLine(), main=lesson.lines[0], branch=opening.branch;
 const detail=openingPlans[lesson.page]?.[branch];
 const comparison=variationNotes[lesson.page]?.[branch];
 const block=(title,value)=>'<h4>'+title+'</h4><p>'+moveTags(value)+'</p>';
 const diff=commonPrefix(main.moves,line.moves);
 let html='<section class="opening-comparison"><h3>'+(branch?'与代表路线对比':'局势与后续')+'</h3>';
 if(branch&&main.moves[diff]&&line.moves[diff]){
  const a=moveLabel(main.moves[diff],diff), b=moveLabel(line.moves[diff],diff);
  html+=block('分岔点',inEnglish()?lineName(main)+' plays '+a+', while this variation plays '+b+'.':
   main.name+'走 '+a+'，本变例走 '+b+'。');
 }
 html+=block('局势变化',detail?.[1]||comparison||line.plan);
 if(branch){
  html+=block('代表路线的计划',openingPlans[lesson.page]?.[0]?.[1]||main.plan);
 }
 if(detail){
  html+=block('适合的棋风',detail[0])+block('接下来怎么走',detail[2]);
 }else{
  html+=block('接下来优先想什么',comparison&&line.plan!==comparison?line.plan:'先检查王是否安全，再找能改善最不活跃棋子的一手。若要先推中心兵，算清交换后会打开哪条线。');
  if(!branch)html+=block('适合练什么',openingAssessment(lesson));
 }
 return html+'</section>';
}

export function openingControls(action){
 const lesson=lessons[opening.index], line=selectedLine(), ply=opening.position.history().length;
 const alternatives=lesson.lines.map((item,index)=>({item,index,at:commonPrefix(line.moves,item.moves)}))
  .filter(entry=>entry.index!==opening.branch);
 const variantsAt=i=>alternatives.filter(entry=>entry.at===i).map(({item,index})=>
  '<button class="branch-choice" data-opening-branch="'+index+'" '+(opening.practice?'disabled':'')+'>'+
  (item.moves[i]?moveTags(moveLabel(item.moves[i],i)):'到此结束')+' · '+lineName(item)+
  ' <small>'+ (i?'前 '+i+' 手相同':'从首手分开')+'</small></button>').join('');
 const timeline=line.moves.map((san,i)=>
  '<li><button class="san-chip" data-opening-ply="'+(i+1)+'" '+(ply===i+1?'aria-current="step" ':'')+
  (opening.practice?'disabled':'')+'>'+moveLabel(san,i)+'</button>'+
  (alternatives.some(entry=>entry.at===i)?'<div class="branch-options">'+variantsAt(i)+'</div>':'')+'</li>').join('');
 return '<section class="card lesson-controls"><h2>'+lesson.name+'</h2>'+
  '<div class="segments mode-switch" role="group" aria-label="学习方式">'+action('opening-learn','逐手演示',!opening.practice)+action('opening-practice','自己走一遍',opening.practice)+'</div>'+
    (opening.done?openingFinish(lesson,line):'')+
  '<button id="opening-timeline-toggle" aria-expanded="'+opening.timelineOpen+'" aria-controls="opening-record">走子记录 · '+lineName(line)+'</button>'+
  '<div id="opening-record" '+(opening.timelineOpen?'':'hidden')+'>'+
  (opening.timelineOpen?'<ol class="opening-timeline">'+timeline+'</ol>'+variantsAt(line.moves.length):'')+'</div>'+
  openingComparison(lesson)+(opening.done?'':openingGames(lesson,line))+
  '<p>Modern Chess Openings · '+(inEnglish()?'page ':'第 ')+line.page+(inEnglish()?'':' 页')+'</p></section>';
}
export function openingAnswer(){
 opening.feedback='这一步示范走法是 '+selectedLine().moves[opening.position.history().length]+'。';
}
