// Positions 13–30, checked against the book's diagrams and commentary.
// A variation starts after the given number of half-moves in the main line.
// A second parent can be specified for a branch within a variation.
export const developmentStudies={
 13:{
  number:8,castle:'KQkq',main:'b6 Be2 Bb7 O-O Nb8 f3 Nbd7 Be3 Be7 Qd2 O-O Rfd1 Qc7 Rac1 Rac8 Bf1 Rfe8 Kh1 Qb8 Nc2 Ne5 b3 Ba8 Bg1 Red8',
  question:['黑先。如何安排出子，让后翼马和象各有好位置？','Black to move. How can you give the queenside knight and bishop good squares?'],
  hint:['比较立即出象和先改变后翼兵形。想想马留在 c6 和转到 d7 的区别。','Compare developing the bishop immediately with changing the queenside pawn structure first. What changes if the knight uses d7 instead of c6?'],
  why:['8...b6 准备让象到 b7、马到 d7，马随后可视情况走向 e5 或 c5。实战黑马经 b8 转到 d7。书中同页的 ...d6、g4、...a6 属于从选局 12 延续的另一条路线。','8...b6 prepares ...Bb7 and ...Nd7, with e5 or c5 available to the knight. In the game, the knight reaches d7 via b8. The same page also resumes a separate line from position 12 with ...d6, g4 and ...a6.'],
  plans:{0:{Be7:[
   '8…Be7 是合理的出子，为黑方随后短易位做准备。原书更推荐先走 8…b6，准备 …Bb7，再把 c6 马调到 d7，保留跳向 e5 或 c5 的选择。',
   '8…Be7 is a reasonable developing move that prepares Black to castle kingside. The book prefers 8…b6 first, preparing …Bb7 and rerouting the c6-knight to d7 so it can head to e5 or c5.'
  ]}},
  variants:[
   [0,'d5 exd5 exd5 cxd5 Nb4 Be2 Bc5 Be3 Bxe3 Qa4+ Bd7 Qxb4 Qb6 Qxb6 Bxb6 Nc4',['卡斯帕罗夫的弃兵构想。书中分析 12.Be3，白方最终以 Nc4 保持主动。','Kasparov’s gambit. In the book’s 12.Be3 analysis, White keeps the initiative with Nc4.']],
   [6,'Nbxd5 O-O',['贪回 d5 的兵，以较慢的发展换材料。','Recovering the d5 pawn costs development time.'],1]
  ]
 },
 14:{
  number:8,castle:'KQkq',main:'Nb3 Ng6 Qe2 Be7 O-O-O b5 f4 h6 Qf2 Bd7',
  question:['白先。怎样妨碍黑方交换 c6 马、再把 e7 马调到中心？','White to move. How can you disrupt Black’s plan to exchange the c6 knight and centralise the e7 knight?'],
  hint:['看看 d4 马是否要留在原位等待交换。','Consider moving the d4 knight before Black can exchange it.'],
  why:['8.Nb3 避免黑方顺利换马。9.Qe2 给车让出 d 线，也保护 g4，白方可准备长易位并发展白格象。','8.Nb3 denies Black a convenient exchange. 9.Qe2 clears the d-file for a rook and protects g4 while White prepares to castle long and develop the light-squared bishop.'],
  variants:[
   [2,'Qd2 b5 O-O-O Nge5 g5 Na5 f4 Nec4 Qf2 Rb8 f5 Nxe3 Qxe3 Qb6 Qg3 Be7 Nxa5 Qxa5 e5 d5 f6 Bb4 Nxd5 exd5 e6',['希洛夫对波尔加的路线。黑方一度获得先手，白方用推进的中心兵取得弃子的补偿。','Shirov–Polgar. Black gains tempi, but White’s advancing central pawns provide compensation for the piece.']]
  ]
 },
 15:{
  number:13,main:'Kb1 Rb8 Be2 Na5 Nxa5 Qxa5 Bd3 Bh4',
  question:['白先。发动进攻前，白王还有什么可以改善？','White to move. What can you improve about the king before attacking?'],
  hint:['长易位后，检查 c1–h6 斜线和 a2 兵的安全。','After queenside castling, check the c1–h6 diagonal and whether a2 is secure.'],
  why:['13.Kb1 把白王移出 c1–h6 斜线，并照顾 a2。原书把它视为长易位后的巩固一步。','13.Kb1 takes the king off the c1–h6 diagonal and covers a2. The book treats it as the final step in securing the king after castling long.'],
  variants:[[7,'b4 Ne2',['白方可经 e2 把马调向 d4，应对黑方的后翼推进。','White can answer the queenside push by rerouting the knight via e2 toward d4.']]]
 },
 16:{
  number:2,castle:'KQkq',main:'g3 Nc6',
  question:['白先。怎样发展王翼，同时避开黑象过早来到 b4？','White to move. How can you set up the kingside without inviting an early ...Bb4?'],
  hint:['先决定要不要走 Nc3，看看黑象能如何回应。','Before playing Nc3, consider how Black’s bishop could respond.'],
  why:['马林推荐 2.g3。和立即 Nc3 相比，它改变了黑方 ...Bb4 的时机。黑方也可用 ...c6 争中心，白方以 d4 应对。','Marin recommends 2.g3 to change the timing of ...Bb4 compared with an immediate Nc3. Black can also contest the centre with ...c6, when White can answer with d4.'],
  variants:[
   [0,'Nc3 Bb4 Nd5 Bc5',['阿南德喜欢的走法顺序之一，黑象很早就参与争夺。','One of Anand’s move orders, with the black bishop becoming active early.']],
   [1,'c6 d4 exd4 Qxd4',['黑方主动冲击中心，白后在 d4 收回兵。','Black challenges in the centre and White’s queen recaptures on d4.']],
   [2,'e4',['也可走 e4，但要考虑黑方用 ...d5 冲击，并使 e4 兵孤立。','e4 is playable, but watch for ...d5 to challenge and isolate the e4 pawn.'],2]
  ]
 },
 17:{
  number:3,castle:'KQkq',main:'Nc3 Nf6 Bg2',
  question:['白先。此时先出马，还是先把象放到 g2？','White to move. Should you develop the knight or put the bishop on g2 first?'],
  hint:['比较两种顺序下，黑方推进 f 兵时白方如何应对。','Compare how White handles an advance of Black’s f-pawn in each move order.'],
  why:['3.Nc3 先让马进入中心。若先 Bg2，黑方可以 ...f5 给白方制造具体问题。主线 ...Nf6 之后再 Bg2。','3.Nc3 develops the knight toward the centre first. An immediate Bg2 lets Black pose concrete problems with ...f5. In the main line, White plays Bg2 after ...Nf6.'],
  variants:[
   [0,'Bg2 f5 Nc3 Nf6 e3 d5 cxd5 Nb4',['白象先出，黑方以 ...f5 和 ...d5 争到活跃子力。','If the bishop develops first, ...f5 and ...d5 give Black active pieces.']],
   [4,'d3 Bb4',['早走 d3 允许黑象在 b4 施压。','An early d3 allows ...Bb4 to apply pressure.'],1],
   [1,'f5 e3',['白方以 e3 准备 d4。','White prepares d4 with e3.']],
   [1,'h5 Nf3',['白方可以出王翼马，应对侧翼兵的推进。','White can develop the kingside knight against the flank pawn advance.']],
   [1,'h5 Nf3 e4 Nh4 g5',['黑方连推王翼兵，给白马制造麻烦。','Black’s kingside pawns advance with tempo against the knight.'],1],
   [1,'h5 d3 h4 g4 h3',['原书列出的快棋实战，黑方靠 h 兵推进抢到主动。','In the rapid-game example, Black’s h-pawn advance seizes the initiative.'],1],
   [1,'Bb4 Bg2 Nge7 Nd5 Bc5 Nf3 O-O O-O d6 e3',['黑象先到 b4，双方随后易位。','Black develops the bishop to b4 first, and both sides castle.']]
  ]
 },
 18:{
  number:4,castle:'KQkq',main:'Bc5 Nf3 d6 d3 O-O O-O a6 a3 Nd4 Ne1 h6 b4 Ba7 e3 Bg4 f3 Bd7 a4 c6 a5 Re8 Kh1 Nf5 Nc2 d5 e4 Nd4 c5 Nb3',
  question:['黑先。王翼象放到哪里，能与自己的中心兵配合？','Black to move. Where can the kingside bishop work with your central pawns?'],
  hint:['比较 c5 和 b4。想象双方走完 d6、d3 后，象还能控制什么。','Compare c5 and b4. Imagine what the bishops control after ...d6 and d3.'],
  why:['4...Bc5 配合 c7–d6–e5 兵链。白方用 b4 和 e3 限制黑象，也可以更早考虑 Nd5 来处理中心压力。','4...Bc5 works with the c7–d6–e5 chain. White uses b4 and e3 to restrict the bishop and can also consider an earlier Nd5 to deal with the pressure.'],
  variants:[
   [0,'Bb4',['另一种发展方式，对 c3 马施压，并保留交换它的可能。','Another developing move that pressures c3 and keeps a knight exchange available.']],
   [1,'Nd5',['白方可先占 d5，防止黑方轻易利用长斜线和中心推进。','White can use d5 to make it harder for Black to exploit the diagonal and central breaks.']]
  ]
 },
 19:{
  number:13,castle:'K',main:'Be2 Be6 Bf3 Ra7 O-O Rc7 Qb3 Nbd7 Rfd1 Ne5 Be2 Qe7 Rac1 Rfc8 Na4 Rxc1 Rxc1 Rxc1+ Bxc1 Ne4 Bb2 Nc4',
  question:['白先。白格象该怎样发展？比较实战选择和卡帕布兰卡复盘后的想法。','White to move. How should the light-squared bishop develop? Compare Capablanca’s game choice with his later analysis.'],
  hint:['看看 g2 与 e2 的区别，特别是黑马来到 e5 后。','Compare g2 and e2, especially after a black knight reaches e5.'],
  why:['实战 13.Be2，随后 Bf3 再退回 e2，耗了两个节拍。卡帕布兰卡复盘倾向 13.g3 后 Bg2，兼顾 h2 并向 d5 施压。书中也记录了引擎更喜欢 Be2 的不同看法。','Capablanca played 13.Be2 and later lost two tempi by going to f3 and back to e2. In hindsight he preferred g3 and Bg2, covering h2 and pressuring d5. The book also notes an engine preference for Be2.'],
  variants:[
   [0,'g3',['卡帕布兰卡复盘推荐，准备把象放到 g2。','Capablanca’s later suggestion, preparing Bg2.']],
   [6,'Rc1',['卡帕布兰卡更喜欢立刻把车调到 c 线。','Capablanca preferred putting the rook on the c-file immediately.']],
   [8,'Nxd5',['书中认为吃 d5 收效不大。','The book gives little credit to capturing on d5.']],
   [8,'Nc6',['书中同样认为马跳 c6 收效不大。','The book likewise finds little gain in Nc6.']],
   [20,'Nxe6',['白方的改进，局面均衡。','White’s improvement, with an equal position.']],
   [21,'Qf6 Bf3 Nd2 Qd1 Nexf3+ Nxf3 Nxf3+ gxf3 Qg6+ Kf1 Bxh2',['双方实战漏掉的黑方进攻。黑象吃 h2 后，黑方得到危险的 h 线通路兵。','The attack both players missed. After Black’s bishop takes h2, Black gains a dangerous passed h-pawn.']],
   [28,'Qxf3 Qh4',['白后吃回 f3，黑方用 ...Qh4 保持进攻。','If White recaptures on f3 with the queen, ...Qh4 keeps the attack going.'],6]
  ]
 },
 20:{
  number:11,castle:'KQ',main:'Bc4 Nd7 O-O b6 Rad1 Bb7 Rfe1 Rc8 Bb3',
  question:['白先。怎样出象，同时保留推进 d5 和在王翼进攻的选择？','White to move. How can you develop the bishop while keeping both d5 and a kingside attack available?'],
  hint:['比较象到 e2、d3、c4 后，哪一格能保留两套计划。','Compare e2, d3 and c4. Which square keeps both plans alive?'],
  why:['11.Bc4 保留两套计划。随后两辆车各自支撑 d4 和 e4。原书末尾还提到 ...Nf8，但图中 f8 有黑车，这一步未列入棋谱。','11.Bc4 preserves both plans. The rooks can support d4 and e4. The book also mentions ...Nf8 at the end, but Black’s rook occupies f8, so it is omitted from the replay.'],
  variants:[
   [0,'Be2',['偏向准备 d4–d5。','More committed to preparing d4–d5.']],
   [0,'Bd3',['偏向王翼攻势。','More committed to a kingside attack.']],
   [1,'Nc6 O-O b6 Rfd1 Bb7 Qf4 Qf6 Qe3 Rfd8 e5 Qh6 Rac1 Rac8 Bb3 Nb4',['黑方走 ...Nc6，把子力转向后翼，也保留中路活动。','With ...Nc6, Black plays on the queenside and retains central activity.']],
   [12,'Qxh6 gxh6',['换后后，白方并不容易攻击黑方的叠兵。','After trading queens, the doubled pawns are hard for White to attack.'],3],
   [4,'Rac1',['黑方较容易在 c 线兑车，白方的中路压力有限。','Black can trade rooks on the c-file more easily, limiting White’s central pressure.']],
   [4,'a4',['准备 a4–a5，迫使 b6 兵做决定。','Prepares a4–a5 to put the b6 pawn under pressure.']],
   [4,'d5 Nc5',['过早推进给黑马一个很好的 c5 格。','An early advance gives Black’s knight a useful c5 square.']],
   [9,'Nf6',['马较活跃，也更容易成为攻击目标。','The knight is active but can become a target.']],
  ]
 },
 21:{
  number:10,castle:'KQkq',main:'O-O O-O Ng6 d4 Bb6 a4 c6 dxe5 dxe5 Qxd8 Rxd8 Rad1 Re8 Rfe1 Kf8 Nf5 Bc7 Bb3 Nf4 Ne3 a5 Bc2 Be6',
  question:['黑先。现在就出 c8 象，还是先改善其他棋子？','Black to move. Should you develop the c8 bishop now or improve another piece first?'],
  hint:['黑王仍在中心。试着让王、车和马逐步就位，同时守住 e5。','Black’s king is still in the centre. Look for a sequence that improves the king, rook and knight while holding e5.'],
  why:['10...O-O 先安置王，之后 ...Ng6、...Bb6 帮助黑方保持 e5。等中心稳定后再出 c8 象。','10...O-O secures the king. ...Ng6 and ...Bb6 help Black hold e5, and the c8 bishop develops once the centre is stable.'],
  commentary:{
   comparison:['作为对照，原书引用了卡帕布兰卡—埃利斯卡塞斯（莫斯科，1936）。那盘实战走的是 13.d4 exd4 14.Nxd4 Bxd4 15.cxd4。','The book compares this position with Capablanca–Eliskases (Moscow, 1936). That game continued 13.d4 exd4 14.Nxd4 Bxd4 15.cxd4.'],
   video:'KZwKZYjztTg',
   notes:[
    ['13.Nxe5? Bxe3!','如果白方改用马吃 e5，黑象就能反吃 e3。原书用问号和感叹号指出双方这两手的好坏。','If White instead takes on e5 with the knight, Black’s bishop can capture on e3. The question mark and exclamation mark express the author’s judgment.'],
    ['14.e5 · 15.Ne6','这是原书附带提出的白方构想。两手之间省略了黑方第 14 回合的应手。','These are two White moves in a side note. The book leaves out Black’s reply on move 14.']
   ]
  },
  variants:[
   [0,'Be6 Bxe6 fxe6 Qb3 Qc8 d4 exd4 Nxd4 Bxd4 cxd4',['卡帕布兰卡的实战比较。象先出后被交换，黑方的棋子活动受限。','The Capablanca game comparison. After the early bishop trade, Black struggles for activity.']],
   [1,'d4 exd4 cxd4 Bb4+',['白方先推 d4 时，黑方可以交换中心兵后带将出象。','If White plays d4 first, Black can exchange in the centre and develop the bishop with check.']]
  ]
 },
 22:{
  number:7,castle:'KQkq',main:'Bg4 f3 Bf5 Ng3 Bg6 Bg5 Qb6 Qd2 Nd7 a3 f6 Be3 Qb3 cxd5 Nxd5 Nxd5 Qxd5',
  question:['黑先。能否先改变白方的兵形，再继续出子？','Black to move. Can you change White’s pawn structure before continuing development?'],
  hint:['看看黑象能否诱使 f2 兵前进，影响白方轻子和车的活动。','Look for a bishop move that can induce f3 and change how White’s pieces can develop.'],
  why:['7...Bg4 诱使 f3 后退象。白兵占住 f3 后，白车较难沿第三横线活动，白格象也少了经 e2 对 h5 施压的办法。','7...Bg4 induces f3 before the bishop retreats. The f3 pawn makes it harder for White’s rook to use the third rank and for the light-squared bishop to pressure h5 from e2.'],
  variants:[[0,'dxc4 Ng3 Bg6 Bg5 Qb6 Qd2 Qb4 a3 Qb3 Nge4 Nd5 Rh3',['早一场实战的对照。白车可经 h3 参加，黑后位置不如主线安全。','In the earlier game, White’s rook comes into play via h3 and Black’s queen is less secure.']]]
 },
 23:{
  number:11,castle:'KQkq',main:'Nd5 O-O Bd6',
  question:['黑先。怎样在自己出象前，限制白方 c1 象最活跃的出路？','Black to move. How can you restrict the c1 bishop before developing your own bishop?'],
  hint:['找一手妨碍 Bg5、又能占住中心的马步。','Look for a knight move that occupies the centre and interferes with Bg5.'],
  why:['11...Nd5 抢占中心并限制 Bg5。白方易位后，12...Bd6 再把黑象带入战斗。','11...Nd5 occupies a central square and restricts Bg5. After White castles, ...Bd6 brings Black’s bishop into play.'],
  variants:[]
 },
 24:{
  number:6,castle:'Kkq',main:'Qh4 Nd2 Bg4 Qc2 O-O-O',
  question:['黑先。如何阻止白方用 Bf4 简化局面？','Black to move. How can you prevent White from simplifying with Bf4?'],
  hint:['看看后能否控制 f4，并让黑象下一手出动。','Find a queen move that covers f4 and leaves room to develop the bishop next.'],
  why:['6...Qh4 控制 f4，限制白方 c1 象。黑方随后用 ...Bg4 出子，并完成长易位。','6...Qh4 covers f4 and restrains the c1 bishop. Black follows with ...Bg4 and queenside castling.'],
  variants:[[3,'Qb3 Nge7',['白后改走 b3 时，黑方可以继续发展王翼马。','If the queen goes to b3 instead, Black can develop the kingside knight.']]]
 },
 25:{
  number:9,castle:'KQkq',main:'c4 bxc4 Ba4 c3 O-O-O Nd2 Bc2 f3 Bc5',
  question:['黑先。怎样让双象在开放局面发挥作用？','Black to move. How can you open the position for the bishop pair?'],
  hint:['考虑推进叠在 c 线上的兵，看看白方吃或不吃各有什么代价。','Consider advancing the doubled c-pawn and compare what happens if White takes or declines.'],
  why:['9...c4 迫使白方考虑交换，打开线路。实战 ...Ba4 不如先长易位。白方若及时走 Nbc3，比实战 c3 更能利用黑象的位置。','9...c4 invites exchanges and opens lines. Castling long was preferable to the played ...Ba4. Nbc3 would have used the bishop’s position better than White’s actual c3.'],
  variants:[
   [2,'O-O-O',['原书建议先易位，把车带到开放线。','The book recommends castling first and putting the rook on an open file.']],
   [3,'Nbc3 Bb4 Rb1 Ba5 Rb2',['白方改进出子顺序，利用黑象在 a4 的位置。','White improves the development order and exploits the bishop’s placement on a4.']],
   [4,'Bxc2 Kd2',['贪吃 c2 兵后，白王直接攻击黑象。','After the bishop grabs c2, White’s king immediately attacks it.'],2]
  ]
 },
 26:{
  number:12,main:'f4 exf4 Bxf4 Bxb2 Rb1 Bf6 Qa4',
  question:['白先。是先守 b2，还是可以立即在王翼打开局面？','White to move. Should you defend b2 first or open lines on the kingside now?'],
  hint:['比较 f3 兵推进和单纯保护 b2，想想哪一步能让象和车更活跃。','Compare advancing the f3 pawn with simply defending b2. Which gives the bishops and rooks more activity?'],
  why:['12.f4 先争主动。白方允许 ...Bxb2，再用 Rb1 和 Qa4 激活子力，活跃的兵形和子力提供补偿。','12.f4 seizes the initiative. White allows ...Bxb2 and activates the rook and queen with Rb1 and Qa4, gaining compensation through activity.'],
  variants:[
   [0,'d6 Nc6',['白兵走得太远，黑马可以经 c6 跳向 d4。','The pawn goes too far and Black’s knight can head toward d4 via c6.']],
   [0,'Qc2 f5 f4 e4',['白方先守 b2，黑方趁机用 ...f5 和 ...e4 抢中心。','White defends b2 first, allowing Black to seize space with ...f5 and ...e4.']],
   [1,'e4 f5',['黑方推 e 兵后，白方推进 f 兵争空间。','After Black advances the e-pawn, White gains space with f5.']],
   [5,'Bd4 Bd6',['白象到 d6，利用黑象改走 d4 后留下的机会。','White plays Bd6 after Black’s bishop goes to d4.']]
  ]
 },
 27:{
  number:13,main:'Rad1 Bc6 Nd5 Re8 f4',
  question:['白先。若计划用 f 兵进攻，哪一辆车应该走到 d1？','White to move. If you want to attack with the f-pawn, which rook should go to d1?'],
  hint:['想象 f2–f4 后，哪一辆车能直接利用 f 线？','After f2–f4, which rook can make immediate use of the f-file?'],
  why:['13.Rad1 把 a 车放到中央，保留 f1 车支持 f 兵推进。拉尔森的计划比双车占 c、d 线更直接针对王翼。','13.Rad1 centralises the a-rook while keeping the f1 rook behind the f-pawn. Larsen’s plan targets the kingside more directly than putting both rooks on c- and d-files.'],
  variants:[
   [0,'Rac1 Bc6 Rfd1 Nc5 f3 a5',['凯列斯的稳健选择，双车都转到中央和后翼。','Keres’s steadier approach moves both rooks toward the centre and queenside.']],
   [3,'Bxc3 Qxc3 Bxe4 Bh6',['黑象换马并吃 e4，白方可用 Bh6 进攻。','Black trades bishop for knight and takes e4. White can attack with Bh6.'],1],
   [3,'Bxc3 Qxc3 Bxe4 c5',['白方也可以用 c5 争取反击。','White can also seek counterplay with c5.'],1],
   [3,'Nc5 Qc2 a5 Bxc5 dxc5 Nf6+ Bxf6 Rxd8 Rfxd8',['原书给出的黑方可行改进，实战没有选择。','A playable improvement for Black given in the book.']]
  ]
 },
 28:{
  number:13,main:'Re1 g5 Rc1 Kh8 Bd3 c6 b5 g4 Nd2 c5 dxc5 Nxc5 Nb3 Nxb3 axb3 Rc8 Ne2 Rxc1 Qxc1 Qb6 Nf4',
  question:['白先。哪一步既能准备中心反击，又不急着承诺某一侧的计划？','White to move. Which move prepares central counterplay while keeping your options on both wings open?'],
  hint:['看看黑方若走 ...f4，白方是否需要用 e 兵参与。哪辆车应该提前就位？','If Black plays ...f4, consider how White may use the e-pawn. Which rook should be ready?'],
  why:['13.Re1 支持 e 兵，可根据黑方动向准备 exf4 或 e4，同时保留另一辆车参加后翼行动。原书借此说明灵活出子的价值。','13.Re1 supports the e-pawn for exf4 or e4 while leaving the other rook free for queenside play. The book uses it to illustrate the value of a flexible developing move.'],
  variants:[
   [0,'Qb3',['自然的出后，但黑方若攻王，白后留在 d1 更灵活。','Natural queen development, but leaving the queen on d1 can be more flexible against a kingside attack.']],
   [0,'Rb1',['直接准备后翼推进，较早确定了计划。','Directly prepares queenside expansion and commits to that plan earlier.']],
   [0,'Rc1',['自然占 c 线，暂未解决 e 兵如何支持中心反击。','A natural move to the c-file that leaves central counterplay with the e-pawn unsupported for now.']],
   [15,'d4 exd4',['黑方也可试着推进 d 兵，白方用 e 兵接触中心。','Black can also advance the d-pawn, and White engages it with the e-pawn.']]
  ]
 },
 29:{
  number:15,main:'Ne5 Nxe5 Bxe5 f4 Bc7 e4 Rac8 e5 Bb6+ Kh1 Ng4 Be4 Qh4 g3 Rxc3 gxh4 Rd2 Qxd2 Bxe4+ Qg2 Rh3',
  question:['黑先。双方布局近乎对称，黑方怎样利用出子稍快的优势？','Black to move. The position is almost symmetrical. How can Black exploit a small lead in development?'],
  hint:['比较再出一辆车和让已经出动的马二次调位。哪一步更容易马上制造威胁？','Compare developing the other rook with moving an active knight again. Which creates immediate threats more readily?'],
  why:['15...Ne5 是第二波出子，黑方主动把已经发展的马调到更有威胁的位置。后来 c 线的车参与组合，最后 ...Rh3 结束了实战。','15...Ne5 begins a second wave of development by improving an already active knight. Later the c-file rook joins the combination, and ...Rh3 ends the game.'],
  variants:[
   [0,'Rac8',['正常地完成出子，也有实战价值。','A normal developing move and a reasonable practical option.']],
   [3,'Rfd1',['白方更稳的是继续出车。','White can develop the rook instead of weakening the position with f4.']],
   [7,'Rad1 Bb6+ Kh1 h5',['用车完成调动，比实战立即 e5 更稳。','Activating the rook is steadier than the immediate e5 played in the game.']],
   [11,'Qxg4 Rxd3',['白后可以吃 g4 马，但黑车随即侵入 d3。','White can take the g4 knight, but the black rook immediately invades d3.']],
   [12,'Nxh2',['黑方另一个可考虑的进攻着法。','Another attacking option for Black.']],
   [13,'h3 Rxc3 Bxc3 Bxe4 Qxg4 Qxg4 hxg4 Rd3',['即使白方改走 h3，黑车牺牲仍能打开战术机会。','Even against h3, the rook sacrifice creates tactics.']],
   [17,'Qxe4 Qg3 hxg4 Qh4+',['白后换一种吃法时，黑后仍能连续制造威胁。','With a different queen capture, Black’s queen still creates forcing threats.'],6],
   [15,'Bxc3 Bxe4+ Qxe4 Qxh2#',['若用象吃 c3 的车，黑后在 h2 将死。','If the bishop takes the rook on c3, Black mates with the queen on h2.']],
   [15,'Bxb7 Rxg3',['白象改吃 b7，黑车转而吃 g3。','If the bishop takes on b7, Black’s rook captures on g3.']]
  ]
 },
 30:{
  number:10,castle:'kq',main:'Bg4 h3 Bxf3 Qxf3 Nd5 Bxe7 Qxe7 Rhe1 O-O Kb1 Rad8',
  question:['黑先。怎样防住白马跳 e5 的计划？','Black to move. How can you prevent White’s knight from jumping to e5?'],
  hint:['找一手能立即限制 f3 马、迫使白方调整的象步。','Find a bishop move that immediately restricts the f3 knight and makes White adjust.'],
  why:['10...Bg4 是预防着法，让白方不能舒服地走 Ne5。双方随后交换轻子，白方完成车的调动，局面大致均衡。','10...Bg4 prevents White from playing Ne5 comfortably. The sides then exchange minor pieces, White activates the rook, and the position is roughly equal.'],
  variants:[
   [0,'O-O Ne5',['黑方如果先易位，白马可以跳到 e5 争主动。','If Black castles first, the white knight can seize the initiative on e5.']],
   [0,'b5 Bd3 Bxd3 Qxd3 Qd5 Kb1 O-O',['更直接的选择，围绕白格争夺，双方都有机会。','A more direct fight over the light squares, with chances for both sides.']],
   [5,'Bd2 Bg5',['白方若保留 g5 象，黑方可以用 ...Bg5 施压。','If White keeps the bishop on g5, Black can apply pressure with ...Bg5.']]
  ]
 }
};
