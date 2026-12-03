import {englishCopy} from './english-copy.mjs';

const words = `
先手|First Move
对弈|Play
开局学习|Openings
局面训练|Position Studies
棋局复盘|Game Review
训练模式|Training modes
和电脑练习，或与朋友共用一块棋盘。|Play the computer or share a board with a friend.
先看每步在争什么，再从棋盘上练出自己的开局计划。|Understand each move, then practise the opening on the board.
回到任意一手，比较实际走法和引擎候选。|Revisit any move and compare it with the engine’s suggestions.
《国际象棋300个重要局面》|300 Most Important Chess Positions
关闭|Close
账号与同步|Account and sync
登录 / 同步|Sign in / Sync
备份与恢复|Backup and recovery
与本机进度合并|Merge with this device
不登录也能使用，进度保存在本机。|You can use the site without signing in. Progress stays on this device.
需要时手动合并进度。|Merge progress manually when needed.
进度备份|Progress backup
Google 账号|Google account
使用 Google 登录|Sign in with Google
合并到账号|Merge into account
从账号恢复|Restore from account
退出登录|Sign out
换设备时，导出备份文件，再在另一台设备导入。|Export a backup and import it on another device.
下载 JSON 备份文件|Download a JSON backup
选择备份文件，合并本机进度|Choose a backup to merge with local progress
导出进度|Export progress
导入进度|Import progress
导出 JSON 文件，在另一台设备或另一个站点导入。导入会合并现有进度。|Export a JSON backup and import it on another device or site to merge your progress.
棋盘|Chessboard
本模块数据|Module progress
开始对弈|Start game
开始新局|New game
调整设置|Settings
棋局尚未开始|Ready to play
待开局|Ready
沉浸模式|Focus mode
沉浸对弈|Focus mode
退出沉浸模式|Exit focus
返回开局说明|Back to opening
人机练习|Computer practice
正式对弈|Rated game
双人对弈|Two players
可提示、悔棋|Hints and takebacks available
与电脑下棋，计入站内估分|Play the computer for a site rating
共用棋盘，轮流走|Take turns on one board
新局模式|Game mode
对弈模式|Game mode
执棋方|Side
新局执棋|Side
棋盘朝向|Orientation
随机执棋|Random side
随机朝向|Random orientation
白方在下|White at bottom
黑方在下|Black at bottom
执白 · 先走|White · first move
执黑 · 后走|Black · second move
执白|White
执黑|Black
随机|Random
开局摆法|Starting position
标准开局|Standard
随机底线|Shuffled back rank
电脑难度|Computer level
新局难度|Computer level
站内积分|Site rating
待评估|Unrated
完成正式对弈后估算|Estimated after a rated game
悔棋|Take back
结束并复盘|End and review
认输并复盘|Resign and review
查看复盘|Review game
再来一局|Play again
留在棋盘|Stay on board
选择升变棋子|Promote to
局中教练|Coach
看一个候选走法|Show a candidate move
正在分析|Analysing
还没有走子|No moves yet
电脑思考中|Computer thinking
训练已结束|Session ended
电脑暂未算出走法。本局棋步已保留，可以重试。|The computer couldn’t find a move. Your game is saved on the board. Try again.
重试|Retry
最近三盘|Last three games
完成一盘后会自动保存到这里。|Finished games appear here automatically.
棋局回看|Move history
走子记录|Move list
回看上一手|Previous move
向前一手|Next move
回到实战|Return to game
只读回看|Read-only replay
上一手|Previous move
下一手|Next move
上一关键步|Previous key move
下一关键步|Next key move
关键步|Key move
训练棋盘|Practice board
开局棋盘|Opening board
复盘棋盘|Review board
站内估算准确率|Estimated accuracy
复盘评分|Review scores
评分怎么算|How scoring works
本局评分|Game rating
演示实战|Play actual move
演示引擎首选|Play engine move
看实战应手|Show actual reply
看引擎应手|Show engine reply
回到落子前|Back to before the move
看我的关键失误|Review my key mistakes
下一处我的失误|Next mistake
重看我的关键失误|Review my mistakes again
本局走子较少，未计入站内估分。|Too few moves to count toward your site rating.
带标记的棋谱|Annotated moves
优先复盘|Review first
值得回看|Highlights
回看这盘棋|Replay this game
实战也是首选|Played move matches the top choice
引擎首选|Engine’s top choice
实战|Played
首选|Top choice
次选|Second choice
自定义起始局面|Custom starting position
未匹配到站内开局|Opening not identified
分析中断，可重新分析。|Analysis stopped. Try again.
重新分析|Restart analysis
待分析|Analysis pending
亮点|Highlight
好棋|Good
可行|Playable
欠佳|Inaccuracy
失误|Mistake
漏着|Blunder
强手|Strong move
错过将死|Missed mate
放任将死|Allowed mate
白方|White
黑方|Black
白|White
黑|Black
走棋|to move
被将军|in check
王|king
后|queen
车|rook
象|bishop
马|knight
兵|pawn
空格|empty
你已认输|You resigned
已认输|Resigned
黑方获胜 · 将死|Black wins by checkmate
白方获胜 · 将死|White wins by checkmate
黑方胜 · 将死|Black wins by checkmate
白方胜 · 将死|White wins by checkmate
和棋 · 无子可走|Draw by stalemate
和棋 · 逼和|Draw by stalemate
和棋|Draw
棋局已结束|Game over
可以查看复盘，或沿用本局设置再下一盘。|Review this game or play again with the same settings.
开局进度|Opening progress
研读进度|Study progress
完整走完一条练习棋路后计入|Finish a practice line to mark it complete
试走正确或展开原书讲解后计入|Finish the line or open the notes for a scanned position
开局目录|Opening catalogue
开局分类|Opening categories
开局执棋方|Side to practise
先选执棋方，再选开局。目录横向展开，可按原书章节筛选。|Pick a side, then an opening. Scroll the catalogue or filter by book chapter.
推荐起步|Start here
全部开局|All openings
本类课程以另一方为练习视角。|Try the other side for this category.
常见变例|Common variations
开局评价|Opening assessment
棋盘验证|Practise on the board
棋盘速记|At a glance
代表路线|Main teaching line
接受型|Accepted line
推进变例|Advance Variation
中心推进|Central advance
纳伊多夫变例|Najdorf Variation
正统体系入门|Orthodox setup
开放式斯拉夫|Open Slav
古典布阵|Classical setup
封闭式|Closed Variation
鲁宾斯坦变例|Rubinstein Variation
王翼布阵|Kingside setup
反色西西里|Reversed Sicilian
入门|Beginner
基础|Foundational
进阶|Intermediate
原书目录|Book chapter
学习方式|Study mode
逐手演示|Guided replay
自己走一遍|Play it yourself
从头练|Start over
看这一手|Show this move
上一步|Previous
下一步|Next
轮到你，请在棋盘上走一手。|Your turn. Play a move on the board.
从起始局面开始|Starting position
点「下一步」开始演示。|Select Next to begin.
演示完成，可以切换变例或自己试走。|Replay complete. Try a variation or play the line yourself.
观察高亮的起点与落点，再继续下一步。|Look at the highlighted squares before advancing.
路线已走完，可查看棋盘上的局势重点。|Line complete. Explore the resulting position on the board.
走对了。看看对方的应手，再决定下一步。|Correct. Look at the reply before choosing your next move.
路线走完了|Line complete
在棋盘上观察|Explore the position
看中心|Show centre
看出子|Show development
下一步可以考虑|Ideas for your next move
与代表路线对比|Compare with the main line
局势与后续|Position and plans
分岔点|Where the lines diverge
局势变化|How the position changes
代表路线的计划|Main-line plan
适合的棋风|Playing style
接下来怎么走|What to play next
接下来优先想什么|What to consider next
适合练什么|Skills to practise
到此结束|Line ends here
从首手分开|Different from move one
原书变例|Book variation
实战拓展|Master games and examples
看这条路线的实战|Explore games in this line
点棋步可跳转。点变例会停在分岔前，方便接着比较。|Select a move to jump to it. Select a variation to stop just before the lines split.
从当前局面打开|Open the current position in
开局探索器，看实战怎么接着走。|Opening Explorer to see how real games continued.
观察中心|Watch the centre
先看双方如何争中心，再对照本课的核心计划。|Look at how each side contests the centre, then compare that with this line’s plan.
箭头表示施压方向与中心计划。|Arrows show the targets and the central break.
箭头表示图中最后一手。|The arrow shows the last move.
示意局面|Illustrated position
白象瞄准的敏感点|Vulnerable square targeted by the bishop
白方希望用 c3 支持 d4|White prepares d4 with c3
看白象指向 f7，也看 d4 的中心突破。先出子，再决定何时打开中心。|Watch the bishop on f7 and the d4 pawn break. Develop first, then decide when to open the centre.
原书局面图 · 先想走法，再看讲解|Book diagram · consider a move, then read the commentary
轮到你 · 在棋盘上试走|Your turn · play a move
已停在你走完的局面 · 点击「看对方应手」继续|Paused after your move · select “Show opponent’s reply” to continue
我有将军、吃子或制造威胁的机会吗？走完以后，对手最强的回应是什么？|Do I have a check, capture or threat? What is my opponent’s strongest reply?
还没有走子。|No moves yet.
已到棋局末尾。|End of game.
回到上一手查看点评。|Go back a move to see the analysis.
点击棋谱回到落子前 · 点关键步按钮跳过普通走法|Select a move to see the position before it, or jump to a key move.
分析中|Analysing
新局开始 · 白方先走|Game started · White to move
近年对局热度|Recent popularity
线上综合|Online games
大师对局|Master games
线上样本|Online sample
大师统计方法|Master-game methodology
暂无可比数据|No comparable data
热门|Popular
常见|Common
较少见|Less common
训练主题|Study themes
本主题选局|Positions in this theme
选局导航|Position navigation
选局|Position
上一局|Previous position
下一局|Next position
返回主题与选局|Back to themes and positions
原书对局信息|Game details from the book
原书棋图|Original diagram
原书棋路|Book continuations
原书主线|Book main line
原书另有这条路线|Book variation
原书讲解|Book commentary
看原书讲解|Show book commentary
查看原 PDF|Open original PDF
看讲解|Show explanation
收起讲解|Hide explanation
看提示|Show hint
收起提示|Hide hint
等待对方应手|Waiting for the reply
看对方应手|Show opponent’s reply
轮到你 · 找下一手|Your turn · find the next move
轮到你|Your turn
演示中|Replaying
再试一次|Try again
走对了|Correct
对方应手|Opponent’s reply
棋路演示|Replay
本题棋路完成|Position complete
棋路已完成|Line complete
在棋盘演示下一手|Play next move
棋路已演示完|Replay complete
重新摆回原局|Reset position
讲解上一页|Previous page
讲解下一页|Next page
已完成|Completed
已练完|Completed
暂未同步 · 点击重试|Sync failed · retry
离线 · 联网后同步|Offline · will sync when connected
`;
const translations=new Map([...words.trim().split('\n').map(row=>row.split('|')),...englishCopy]);
export const inEnglish=()=>globalThis.document?.documentElement.lang==='en';

export function useOpeningNames(lessons){
 match=undefined;
 for(const lesson of lessons){
  translations.set(lesson.name,lesson.notes[0]);
  for(const line of lesson.lines)if(line.english)translations.set(line.name,translations.get(line.name)||line.english);
 }
}

const capitalize=text=>text.charAt(0).toUpperCase()+text.slice(1);
const phrases=()=>[...translations.keys()].sort((a,b)=>b.length-a.length);
let match;
const patterns=[
 [/^变例 (\d+) · (.+)$/,(_,n,move)=>'Variation '+n+' · '+move],
 [/^(\S+) 是原书讨论的另一种走法。可以在当前局面试试主线。$/,(_,san)=>san+' is another move discussed in the book. Try the main line from this position.'],

 [/^(.*?)电脑 (\d+) Elo(.*)$/,(_,prefix,level,tail)=>translate(prefix)+'Computer '+level+' Elo'+translate(tail)],
 [/^当前棋局：(.*)$/,(_,game)=>'Current game: '+translate(game)],
 [/^选局 (\d+) · (.*)$/,(_,n,theme)=>'Position '+n+' · '+translate(theme)],

 [/^(\d+) 场正式对弈$/,(_,n)=>n+' rated games'],
 [/^基于 (\d+) 场正式对弈$/,(_,n)=>'Based on '+n+' rated games'],
 [/^(已评|已走) (\d+)(?: \/ (\d+))? (手|个半回合)$/,(_,label,a,b)=> (label==='已评'?'Reviewed ':'Played ')+a+(b?' / '+b:'')+' half-moves'],
 [/^选局 (\d+) 的原书棋图$/,(_,n)=>'Original diagram for position '+n],
 [/^([a-h][1-8]) 空格$/,(_,square)=>square+' empty'],
 [/^不限时 · 你执(白|黑)(.*)$/,(_,side,tail)=>'Untimed · You play '+translate(side)+translate(tail)],
 [/^练习(白|黑)方计划(.*)$/,(_,side,tail)=>'Practise as '+translate(side)+tail],
 [/^只读回看 · (\d+\/\d+) 手(.*)$/,(_,count,tail)=>'Read-only replay · '+count+' moves'+translate(tail)],
 [/^· 下一手 (\S+) 吃了(白|黑)([王后车象马兵])$/,(_,san,side,piece)=>' · Next move '+san+' captures the '+translate(side).toLowerCase()+' '+translate(piece)],
 [/^(当前棋局：)?(.*)电脑 (\d+)$/,(_,prefix,mode,level)=>(prefix?'Current game: ':'')+translate(mode)+'Computer '+level],
 [/^([王后车象马兵])从 ([a-h][1-8]) 到 ([a-h][1-8])（(\S+)）(.*)$/,(_,piece,a,b,san,tail)=>translate(piece).replace(/^./,c=>c.toUpperCase())+' from '+a+' to '+b+' ('+san+')'+translate(tail)],
 [/^，吃掉对手的([王后车象马兵])(.*)$/,(_,piece,tail)=>', capturing the opponent’s '+translate(piece)+translate(tail)],
 [/^吃掉 ([a-h][1-8]) 的([王后车象马兵])$/,(_,square,piece)=>'Captures the '+translate(piece)+' on '+square],
 [/^兵升变为([后车象马])$/,(_,piece)=>'Promotes the pawn to a '+translate(piece)],
 [/^新攻击 (.*)$/,(_,targets)=>'Newly attacks '+targets.split('、').map(target=>target.replace(/^([a-h][1-8]) 的([王后车象马兵])$/,(_,sq,piece)=>'the '+translate(piece)+' on '+sq)).join(' and ')],
 [/^新控制中心格 (.*)$/,(_,squares)=>'Newly controls '+squares.replaceAll('、',', ')+' in the centre'],
 [/^引擎预计对手应 (\S+)(?:，吃掉 ([a-h][1-8]) 的([王后车象马兵]))?$/,(_,san,sq,piece)=>'The engine expects '+san+(piece?', capturing the '+translate(piece)+' on '+sq:'')],
 [/^按这两条应手比较，首选的子力差多 (\d+) 分（兵＝1 分）。$/,(_,points)=>'After the expected replies, the top choice is ahead by '+points+' more material points (one pawn = one point).'],
 [/^首选高约 ([\d.]+) 兵分。当前搜索给出了差距，具体长远计划仍需结合局面判断。$/,(_,points)=>'The top choice scores about '+points+' pawns higher at this search depth. Assess the whole position before choosing a long-term plan.'],
 [/^你的 (\d+) 手中，引擎标为好棋或强手的有 (\d+) 手，失误或漏着有 (\d+) 手。练习局不计入站内 Elo。$/,(_,total,good,bad)=>'Of your '+total+' moves, '+good+' were good or strong and '+bad+' were mistakes or blunders. Practice games do not count toward your site Elo.'],
 [/^站内估分 (\d+)（([+\-]\d+)）。下一局推荐档位 (\d+)。$/,(_,elo,change,level)=>'Site rating '+elo+' ('+change+'). Recommended computer level: '+level+'.'],
 [/^前 (\d+) 手匹配站内开局谱，从统计中剔除。其余每手按实战与引擎首选的评分差换算成 0–100 分，再按执棋方取平均。亮点标记只给明显优于次选或在当前搜索深度下唯一找到将杀的引擎首选。$/,(_,n)=>'The first '+n+' half-moves match the opening catalogue and are excluded. Each remaining move receives a 0–100 score based on its evaluation gap from the engine’s top choice. Scores are averaged by side. A highlight must clearly beat the runner-up or be the only mating move found at this search depth.'],

 [/^(.+)当前路线前 (\d+) 个半回合后的棋盘，重点格 (.+)$/,(_,name,count,squares)=>translate(name)+' after '+count+' half-moves. Key squares: '+squares.replaceAll('、',', ')],
 [/^(原书变例 · 第|原书第|原书印刷页|印刷页) (\d+)(?: 页)?(?: · 点击扫描页可放大)?$/,(_,label,n)=>'Book page '+n],
 [/^第 (\d+) 局的原书对局资料。完整文字见讲解页。$/,(_,n)=>'Original game details for position '+n+'. See the commentary for the full text.'],
 [/^(入门|基础|进阶) · (\d+) 条棋路( · 已练完)?$/,(_,level,n,done)=>translate(level)+' · '+n+' lines'+(done?' · Completed':'')],
 [/^前 (\d+) 手相同$/,(_,n)=>'Same first '+n+(n==='1'?' half-move':' half-moves')],
 [/^(.*?)棋路 (\d+) \/ (\d+) 手$/,(_,prefix,a,b)=>translate(prefix)+a+' of '+b+' plies'],
 [/^([^.]+)走$/,(_,name)=>translate(name)+' plays '],
 [/^(.+?)等$/,(_,examples)=>translate(examples)+' and others'],
 [/^(.*?)((?:白|黑)?)([王后车象马兵])在(?: ([a-h][1-8]))?$/,(_,prefix,side,piece,square)=>translate(prefix)+(side?translate(side)+' ':'')+translate(piece)+' on '+(square||'')],
 [/^(你走了|对方走了|演示) (\S+)。(.*?)。$/,(_,subject,san,detail)=>({你走了:'You played',对方走了:'Opponent played',演示:'Replay'})[subject]+' '+san+'. '+capitalize(translate(detail))+'.'],
 [/^([王后车象马兵])从 ([a-h][1-8]) 到 ([a-h][1-8])(，吃掉[王后车象马兵])?(，将军|，将死)?$/,(_,piece,a,b,capture,check)=>translate(piece)+' from '+a+' to '+b+(capture?', captures the '+translate(capture.at(-1)):'')+(check?(check.endsWith('将死')?', checkmate':', check'):'')],
 [/^(\S+) · 可以在当前局面试试原书更推荐的一步。$/,(_,san)=>san+' · Try the move recommended in the book.'],
 [/^(\S+) 与本题练习路线不同。可以在当前局面再试一次。$/,(_,san)=>san+' differs from the study line. Try again from this position.'],
 [/^吃掉了 ([a-h][1-8]) 的([王后车象马兵])。$/,(_,square,piece)=>'Captured the '+translate(piece)+' on '+square+'.'],
 [/^([马象])从底线出动。$/,(_,piece)=>'Developed a '+translate(piece)+' from the back rank.'],
 [/^完成(后翼|王翼)易位(，将军|，将死)?$/,(_,side,check)=>(side==='后翼'?'Castles queenside':'Castles kingside')+(check?(check.endsWith('将死')?', checkmate':', check'):'')],

 [/^(白方|黑方)走棋( · 被将军)?$/,(_,side,check)=>(side==='白方'?'White':'Black')+' to move'+(check?' · in check':'')],
 [/^([a-h][1-8]) (白|黑)([王后车象马兵])$/,(_,square,side,piece)=>square+' '+translations.get(side).toLowerCase()+' '+translations.get(piece)],
 [/^(选局|原书第|印刷页|原书印刷页) (\d+)(.*)$/,(_,label,n,tail)=>(label==='选局'?'Position ':'Book page ')+n+(tail.includes('已完成')?' · completed':'')],
 [/^棋路 (\d+) \/ (\d+) 手$/,(_,a,b)=>a+' of '+b+' plies'],
 [/^刚走 (.*)$/,(_,move)=>'Last move '+move],
 [/^这一步示范走法是 (.*)。$/,(_,move)=>'The move to practise is '+move+'.'],
 [/^(\S+) 是合法走法。本课要练的是当前提示里的计划，可以再走一次。$/,(_,move)=>move+' is legal. Try a move that follows this line’s plan.'],
 [/^已分析 (\d+) \/ (\d+) 手/,(_,a,b)=>'Analysed '+a+' / '+b+' moves'],
 [/^([0-9]+) 条棋路$/,(_,n)=>n+' lines']
];

export function translate(value){
 const trimmed=value.trim();
 for(const [pattern,format] of patterns){
  if(pattern.test(trimmed)){
   const output=trimmed.replace(pattern,format);
   if(!/[\u3400-\u9fff]/.test(output))return value.replace(trimmed,output);
  }
 }
 const direct=translations.get(trimmed);
 if(direct)return value.replace(value.trim(),direct);
 match??=new RegExp(phrases().filter(s=>s.length>1).map(s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|'),'g');
 let output=value.replace(match,key=>translations.get(key));
 if(/[\u3400-\u9fff]/.test(output)&&value.includes('。')){
  const segments=value.split('。').filter(Boolean);
  if(segments.length>1){
   const translated=segments.map(segment=>translate(segment));
   if(translated.every(segment=>!/[\u3400-\u9fff]/.test(segment)))output=translated.join('. ')+(value.endsWith('。')?'.':'');
  }
 }
 return /[\u3400-\u9fff]/.test(output)?value:output.replaceAll("，",", ").replaceAll("：",": ").replaceAll("。",".").replaceAll("、",", ");
}

export function translateView(root){
 if(!inEnglish())return;
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 for(let node=walker.nextNode();node;node=walker.nextNode()){
  if(/[\u3400-\u9fff]/.test(node.data)&&!node.parentElement.closest('script,style,[data-source-language]')){
   const output=translate(node.data);
   if(output!==node.data){sourceText.set(node,{input:node.data,output});node.data=output}
  }
 }
 for(const el of root.querySelectorAll('[aria-label],[alt],[title]')){
  for(const attribute of ['aria-label','alt','title']){
   const value=el.getAttribute(attribute);
   if(!value)continue;
   const output=translate(value);
   if(output===value)continue;
   if(!sourceAttributes.has(el))sourceAttributes.set(el,new Map());
   sourceAttributes.get(el).set(attribute,{input:value,output});
   el.setAttribute(attribute,output);
  }
 }
}

const sourceText=new WeakMap();
const sourceAttributes=new WeakMap();
export function restoreView(root){
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 for(let node=walker.nextNode();node;node=walker.nextNode()){
  const saved=sourceText.get(node);
  if(saved&&node.data===saved.output)node.data=saved.input;
 }
 for(const el of root.querySelectorAll('[aria-label],[alt],[title]')){
  for(const [attribute,saved] of sourceAttributes.get(el)||[]){
   if(el.getAttribute(attribute)===saved.output)el.setAttribute(attribute,saved.input);
  }
 }
}

export function useOpeningCopy(notes){
 const copy=[
  ['Open game','Start here','Giuoco Piano is Italian for “quiet game.” In the 15th edition, it refers to the branch in which both sides develop their bishops to the c-file and Black plays 3...Bc5.',
   'White’s bishop eyes f7. Develop the knight, then prepare d4 with c3. If Black can strike back quickly, support the centre with d3 and castle first.'],
  ['Open game','Contest the centre early','The name comes from the 1824 London–Edinburgh correspondence match. The moves are older. Kasparov later revived the opening in World Championship play.',
   '3.d4 challenges e5 immediately. After the exchange, White’s knight reaches d4. Watch whether Black targets e4 with ...Nf6 or develops the bishop first. Bring the rest of your pieces into the open position.'],
  ['Open game','Many branches','The opening is named after Spanish priest Ruy López, who analysed it in 1561. It is also called the Spanish Game.',
   '3.Bb5 attacks the knight defending e5. After ...a6, retreat to a4 to keep up the pressure. White usually castles before preparing a central break with c3 and d4.'],
  ['Semi-open game','Start here','Named after Horatio Caro and Marcus Kann, who studied the defence in the late nineteenth century.',
   'Use ...c6 to support ...d5. In the Advance Variation, bring the c8 bishop to f5 before playing ...e6. Once developed, look for a way to undermine White’s centre.'],
  ['Semi-open game','Counter the pawn chain','The name comes from the Paris team’s use of 1...e6 in its 1834 correspondence match against London. The move appears in earlier games too.',
   'After e5, attack the base of White’s pawn chain on d4 with ...c5 and ...Nc6. Also look for a way to free the c8 bishop behind the e6 pawn.'],
  ['Semi-open game','Many branches','Italian games from the late sixteenth century already contain this opening. The book credits Greco with giving it the Sicilian name in the early seventeenth century.',
   'The flank pawn on c5 controls d4. After the central exchange, Black often counterattacks along the half-open c-file while White attacks on the kingside. In the Najdorf, ...a6 controls b5.'],
  ['Closed game','Queenside pressure','White offers the c-pawn with 2.c4. With 2...e6, Black supports d5 and declines the immediate capture. This central setup appears in early games.',
   'White’s c4 pawn pressures d5 and can prepare e4. Black often counters d4 with a well-timed ...c5. Notice which bishop on each side is blocked by its pawn chain.'],
  ['Indian defence','Counterattack','“King’s” refers to Black’s kingside setup with a bishop on g7. The book places its development in the hypermodern era and discusses its use by Fischer and Kasparov.',
   'Let White take the centre, then challenge it with ...e5 or ...c5. If d5 locks the centre, White often expands on the queenside while Black advances on the kingside.']
 ];
 for(const [index,entries] of copy.entries()){
  for(const [j,offset] of [2,3,4,5].entries())translations.set(notes[index][offset],entries[j]);
 }
 match=undefined;
}
