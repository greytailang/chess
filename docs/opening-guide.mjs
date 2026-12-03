import {Chess} from './chess.mjs';

// Representative positions are reconstructed from the course line, not stored screenshots.
const guide={
  18:{ply:6,marks:[['f7','白象瞄准的敏感点'],['d4','白方希望用 c3 支持 d4']],memory:'看白象指向 f7，也看 c3–d4 的中心突破。先出子，再决定何时打开中心。',why:'原书说，数百年前意大利棋手给这组三步自然出子的走法起了 Giuoco Piano 之名，并没有把它归给某一位发明者。“平静”指起手阶段相对那些立即弃兵的开局更稳，并不是注定和棋。4.c3、5.d4 会很快出现战术；改走 d3 则把中心冲突留到以后。黑方 3...Bc5 是维持中心均势的选择。'},
  104:{ply:4,marks:[['d4','立刻挑战中心'],['e5','黑方中心兵受到压力']],memory:'白方不等象出动就走 d4，把中心张力提前摆到棋盘上。',why:'名字来自 1824 年伦敦与爱丁堡的通信比赛，走法本身更早。原书还解释，卡斯帕罗夫在 1990、1993、1995 年的世界冠军赛重新使用它，推动了评价转变。'},
  42:{ply:6,marks:[['c6','白象给护兵之马施压'],['e5','压力最终落在 e5 兵']],memory:'不是立即吃马，而是让黑方为 e5 的防守做决定。',why:'以 16 世纪西班牙教士鲁伊·洛佩斯命名，他在 1561 年的著作中系统讨论了这一开局。原书将它列为理论很深的路线；先学一条分支即可，不必背完整棵变例树。'},
  171:{ply:6,marks:[['d5','c6 帮黑方支撑 d5'],['f5','浅格象先走出兵链']],memory:'先用 ...c6 支撑 ...d5，再记得在 ...e6 之前把 c8 象放出来。'},
  197:{ply:6,marks:[['d4','白方兵链的根基'],['c5','黑方从侧面冲击']],memory:'白方的 e5 兵很前进，黑方更常从 d4 这个根基入手。'},
  244:{ply:8,marks:[['d4','开放式交换的中心'],['c5','黑方用侧翼兵挑战']],memory:'黑方不对称地用 c 兵交换白方 d 兵，后续常沿 c 线争主动。'},
  389:{ply:4,marks:[['c4','白方对 d5 施压'],['d5','黑方用 e6 支撑']],memory:'“拒绝”是黑方暂不吃 c4，先守住 d5。'},
  588:{ply:8,marks:[['e4','白方占有中心'],['g7','黑象沿长斜线反击']],memory:'先允许白方摆大中心，黑方从长斜线和之后的 ...e5 / ...c5 寻找反击。'}
};
const reasons={
 18:'适合起步：出马、出象、易位和争中心都能在前几手看到；先学一条路线就能练基本原则。',
 104:'适合起步：3.d4 的任务明确，交换后观察双方如何出子，比记许多等待手更直观。',
 42:'适合进阶：3.Bb5 的压力是间接的，黑方有多种结构不同的回应，需学会比较变例而非只背手顺。',
 171:'适合起步：...c6 与 ...d5 的关系清楚，但浅格象何时出动仍值得练。',
 197:'基础：兵链结构容易辨认，真正的挑战是找准 ...c5 的时机以及处理 c8 象。',
 244:'适合进阶：开放式交换后双方在不同侧翼有反击，纳伊多夫、龙式等计划差异很大。',
 389:'基础：先理解 c4 对 d5 的压力，再学双方各自用哪一手解放被兵链挡住的象。',
 588:'适合进阶：先让对手占中心，之后要判断 ...e5 或 ...c5 的时机，并留心双方反向进攻。'
};
const gmShare={
 18:['意大利开局',5.3],42:['西班牙开局（3...a6）',5.5],171:['卡罗–卡恩防御',3.0],197:['法兰西防御',3.3],244:['西西里纳伊多夫变例',3.6],389:['后翼弃兵拒绝型',9.4],588:['王印度防御',1.6],517:['加泰罗尼亚开局',4.1],536:['尼姆佐印度防御',4.0],460:['斯拉夫防御',3.6],563:['后印度防御',1.2],631:['格林菲尔德防御',1.2]
};
const examples={
 18:['卡鲁阿纳—维迪特 · 2024 候选人赛（慢意大利）','https://lichess.org/study/4cmeeRC9/9mmBa465'],
 104:['卡斯帕罗夫—卡尔波夫 · 苏格兰开局棋局集','https://lichess.org/study/IZHQrhJB/rG4UeT3D'],
 42:['菲鲁兹贾—普拉格纳南达 · 2024 候选人赛（开放西班牙）','https://lichess.org/broadcast/fide-candidates-2024-open/round-1/AjqSsU1w/QL8Rt2un'],
 171:['卡罗–卡恩实战棋局集','https://lichess.org/study/RYHFfN40'],
 197:['塔尔—博特维尼克 · 1960 世界冠军赛（维纳韦尔）','https://lichess.org/study/utECmn5w'],
 244:['普拉格纳南达—卡鲁阿纳 · 2024 候选人赛（罗斯索利莫）','https://lichess.org/broadcast/fide-candidates-2024-open/round-13/Dc0DQMaQ/jfTiqtRa'],
 389:['卡鲁阿纳—涅波姆尼亚奇 · 2024 候选人赛（交换变例）','https://lichess.org/broadcast/fide-candidates-2024-open/round-14/S4zisI6M/eSEMsY2p'],
 588:['阿巴索夫—普拉格纳南达 · 2024 候选人赛（菲安切托变例）','https://lichess.org/broadcast/fide-candidates-2024--open/round-14/S4zisI6M/w3YijTju']
};
const glyph={k:'♚',q:'♛',r:'♜',b:'♝',n:'♞',p:'♟'};
export function openingDiagram(lesson,line){
 const info=guide[lesson.page]||{ply:Math.min(6,line.moves.length),marks:[['d4','观察中心 d4'],['e4','观察中心 e4']],memory:'先看双方如何争中心，再对照本课的核心计划。'};
 const divergence=line===lesson.lines[0]?-1:line.moves.findIndex((move,i)=>move!==lesson.lines[0].moves[i]);
 const shownPly=Math.min(line.moves.length,Math.max(info.ply,divergence+2));
 const chess=new Chess();for(const san of line.moves.slice(0,shownPly))chess.move(san);
 const last=chess.history({verbose:true}).at(-1);
 const arrows=lesson.page===18?[['c4','f7'],['d2','d4']]:[[last.from,last.to]];
 const xy=square=>[('abcdefgh'.indexOf(square[0])+.5)*10,(8.5-Number(square[1]))*10];
 const overlay='<svg class="mini-arrows" viewBox="0 0 80 80" aria-hidden="true"><defs><marker id="guide-tip" markerWidth="4" markerHeight="4" refX="3" refY="2" orient="auto"><path d="M0 0 L4 2 L0 4Z" fill="#d9672b"/></marker></defs>'+arrows.map(([from,to])=>{const [x,y]=xy(from),[a,b]=xy(to);return '<line x1="'+x+'" y1="'+y+'" x2="'+(x+(a-x)*.85)+'" y2="'+(y+(b-y)*.85)+'" stroke="#d9672b" stroke-width="1.7" marker-end="url(#guide-tip)"/>'}).join('')+'</svg>';
 const squares=Array.from({length:64},(_,i)=>{const file='abcdefgh'[i%8],rank=8-Math.floor(i/8),sq=file+rank,p=chess.get(sq),marked=info.marks.find(([s])=>s===sq);return '<span class="mini-square '+((Math.floor(i/8)+i%8)%2?'dark':'')+(marked?' focal':'')+'" title="'+(marked?.[1]||sq)+'">'+(p?'<span class="mini-piece '+(p.color==='w'?'white':'')+'">'+glyph[p.type]+'</span>':'')+(i%8===0?'<span class="coord rank">'+rank+'</span>':'')+(i>=56?'<span class="coord file">'+file+'</span>':'')+(marked?'<i></i>':'')+'</span>'}).join('');
 return '<figure class="opening-diagram"><div class="mini-board" role="img" aria-label="'+lesson.name+'当前路线前 '+shownPly+' 个半回合后的棋盘，重点格 '+info.marks.map(x=>x[0]).join('、')+'">'+squares+overlay+'</div><figcaption><strong>棋盘速记</strong><p>'+info.memory+'</p><div class="mini-legend">'+info.marks.map(([sq,label])=>'<span><b>'+sq+'</b> '+label+'</span>').join('')+'</div><small>'+(lesson.page===18?'箭头表示施压方向与中心计划。':'箭头表示图中最后一手。')+'<br>示意局面：'+line.moves.slice(0,shownPly).join(' ')+'</small></figcaption></figure>';
}
const onlineShare={
 18:['意大利开局',4.6],171:['卡罗–卡恩防御',5.7],197:['法兰西防御',6.4],
 244:['西西里防御',9.6],378:['斯堪的纳维亚防御',6.1]
};
export function openingAssessment(lesson){
 return reasons[lesson.page]||lesson.notes[1]+' · 先练代表路线，重点理解'+lesson.idea;
}
function explorerLink(line){
 const chess=new Chess();
 for(const san of line.moves)chess.move(san);
 return 'https://lichess.org/analysis/standard/'+chess.fen().replaceAll(' ','_');
}
export function openingPopularity(lesson){
 const ratingLink=explorerLink(lesson.lines[0]);
 const row=(title,share)=>'<div class="heat-row"><strong>'+title+'</strong> '+(share?
  '<span class="heat-tag">'+(share[1]>=5?'热门':share[1]>=2?'常见':'较少见')+'</span> '+share[1].toFixed(1)+'% <small>'+share[0]+'</small>':
  '<small>暂无可比数据</small>')+'</div>';
 return '<section class="opening-heat"><h3>近年对局热度</h3>'+row('线上综合',onlineShare[lesson.page])+row('大师对局',gmShare[lesson.page])+
  '<p class="trend-source">线上为 2026 年 9 月 300 万盘 Lichess 排位样本，大师为 2021–2025 年线下 2500+ 样本。标签按各自样本占比划分：≥5% 热门，2% 至低于 5% 常见，低于 2% 较少见。各行以所注明的开局或变例计算。</p>'+
  '<p class="trend-source"><a href="https://chessanalyzer.app/openings/index.html" target="_blank" rel="noopener">线上样本</a> · <a href="https://chesshunter.com/blog/most-popular-chess-openings" target="_blank" rel="noopener">大师统计方法</a> · <a href="'+ratingLink+'" target="_blank" rel="noopener">在 Lichess 按等级分查路线</a></p>'+
  '<small>线上综合数据未按新手和老手拆分。分段可在 Lichess 开局探索器选择等级分和时限。</small></section>';
}

export function openingGames(lesson,line,featured=false){
 const match=examples[lesson.page];
 const labels={18:'慢意大利',42:'开放变例',197:'维纳韦尔',244:'罗斯索利莫',389:'交换'};
 const direct=match&&labels[lesson.page]&&line.name.includes(labels[lesson.page]);
 return '<section class="opening-games'+(featured?' featured':'')+'"><h3>实战拓展</h3>'+
  (direct?'<p><a class="source-link" href="'+match[1]+'" target="_blank" rel="noopener">'+match[0]+'</a></p>':'')+
  '<a class="'+(featured?'opening-games-link':'source-link')+'" href="'+explorerLink(line)+'" target="_blank" rel="noopener">看这条路线的实战 <span aria-hidden="true">↗</span></a><p>从当前局面打开 Lichess 开局探索器，看实战怎么接着走。</p>'+
  (match&&!direct?'<p><a class="source-link" href="'+match[1]+'" target="_blank" rel="noopener">同开局参考 · '+match[0]+'</a></p>':'')+'</section>';
}
export function historyExtra(page){return guide[page]?.why||''}
