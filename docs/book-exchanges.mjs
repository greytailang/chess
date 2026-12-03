export const exchangeStudies = {
 31: {
  number:27, main:'g4 Qg6 gxf5 Rxf5 Rxf5 Qxf5+ Ka1 Rf8',
  question:['白先。怎样用自己的弱兵换掉黑方更有用的兵？','White to move. How can you trade your weak pawn for a more useful black pawn?'],
  hint:['找出 g3 兵可以接触的目标。交换后，黑方王翼还剩哪些弱点？','Look for a target the g3 pawn can reach. Which kingside weaknesses remain after the trade?'],
  why:['27.g4 让 g3 弱兵和 f5 兵交换，留下黑方的 g5、d5 两个攻击目标。换过一对车后，白王躲到 a1，白方在第 32 题继续利用这些弱点。','27.g4 trades the weak g3 pawn for the f5 pawn, leaving g5 and d5 as targets. After a pair of rooks comes off, the white king shelters on a1. Position 32 continues the plan.'],
  variants:[
   [3,'Qxh6 e4',['黑后吃 h6 后，白方用 e4 处理 e3 的弱兵。','After the queen takes on h6, White plays e4 to address the weak e3 pawn.']]
  ]
 },
 32: {
  number:31, main:'Qh1 Qd3 Nb1 Bd6 Bf3 Qf5 Rf1 Qg6 Rg1 Be7 Nc3 Qg8 e4 Qf7 Bg2 Qf2 Bxg5 Bxg5 Rf1 Qxf1+ Bxf1 dxe4 Bg2 Ne6 Bxe4 Ba6 Bb1',
  question:['白先。接着第 31 题，怎样布置白后，才能同时照顾 h6 和中心？','White to move, continuing position 31. Where can the queen support h6 and influence the center?'],
  hint:['沿着 h1–a8 斜线数格子。看看白后从角落能对哪些兵施加影响。','Trace the h1–a8 diagonal. Which pawns can the queen influence from the corner?'],
  why:['31.Qh1 保住 h6，并瞄准 d5、准备 e4。白车随后转到 g 线攻击 g5。37.e4 使白方有机会制造通路兵，也打开了深色格象的路线。','31.Qh1 protects h6, eyes d5 and prepares e4. The rook later shifts to the g-file to attack g5. With 37.e4, White can create a passed pawn and open lines for the dark-squared bishop.'],
  variants:[
   [1,'Bd6 e4',['黑方先出象更稳，白方仍可用 e4 交换 d5 弱兵。','Developing the bishop first is steadier, but White can still use e4 to trade against d5.']],
   [4,'Bb4 Bxb4 Rxc7 Ba8 Rxa7 Qxe3 a3 Be7 Bxd5',['白象调到 b4 后，白车沿 c 线侵入，实战方案相比之下更慢。','After Bb4, White invades on the c-file. The game continuation was slower.']],
   [9,'Qf5',['黑后回到 f5 是更积极的防守。','Returning the queen to f5 is a more active defense.']],
   [11,'Qe6 e4 dxe4 Bxe4 Bxe4 Qxe4 Qxe4 Nxe4 Rg8 Nxg5 Bxg5 Bxg5 Rg6 Kb1 Nd5',['黑方用后争夺中心，换子后保留守和机会。','Black contests the center with the queen and retains drawing chances after the trades.']],
   [19,'g4 Kb1 Rg8 Bf4',['黑方在换后后先推 g 兵，白象可到 f4 保持优势。','Pushing the g-pawn after the queen exchange allows Bf4 with a white advantage.'],4],
   [20,'Bxg5 Ne6 Bf6+ Bxf6 Rxg8+ Kxg8 Nxf6+ Kf7 Nxh7 Kg6 d5 Nd8 Nf8+ Kxh6',['白方若改用象吃 g5，黑马到 e6 后有一条守和路线。','If White captures on g5 with the bishop, ...Ne6 gives Black a drawing line.'],4],
   [11,'a5',['黑方也可以从后翼寻找反击。','Black can also seek counterplay on the queenside.']],
   [15,'dxe4 Nxe4',['在中心交换比实战后到 f2 更顽强，白方仍占优。','Trading in the center is more resilient than allowing the game continuation, though White remains better.']],
   [17,'Bb4 Qh2',['黑象换到 b4，白后用 Qh2 保持压力。','If the bishop goes to b4, Qh2 maintains the pressure.']]
  ]
 },
 33: {
  number:9, main:'Nc3',
  question:['白先。已有中心空间优势，怎样避免让黑方轻松换子？','White to move. You have more central space. How can you avoid an easy trade for Black?'],
  hint:['比较出象和重新安置 e4 马。哪一步会让黑方直接吃掉白马？','Compare developing the bishop with relocating the e4 knight. Which move lets Black capture the knight immediately?'],
  why:['9.Nc3 保留轻子，让黑方继续承受空间不足。实战的 9.Bg2?! 让黑方换马，再用 ...Bb4+ 争取第二次交换。','9.Nc3 keeps the minor pieces on and leaves Black cramped. The game move 9.Bg2?! lets Black trade knights and then seek another exchange with ...Bb4+.'],
  variants:[[0,'Bg2 Nxe4 Bxe4 Bb4+ Bd2 Qe7',['实战中黑方连获两次换轻子的机会，白方的空间优势因此变小。','In the game, Black gets two opportunities to trade minor pieces, reducing White’s space advantage.']]]
 },
 34: {
  number:19, main:'Ne5 Nxe5 Qxe5 Qc5 Bf3 b6 Qb2 Rc8 Qe5 Rcd8 Rd4 a5',
  question:['白先。怎样让 d4 成为稳定的据点，同时加大对 d5 孤兵的压力？','White to move. How can you secure d4 as an outpost and increase pressure on the isolated d5 pawn?'],
  hint:['找一手能逼出双方最后一对马交换、还能给白象腾位置的棋。','Look for a knight move that encourages a trade and makes room for the bishop.'],
  why:['19.Ne5 促成双马交换，让黑方更难争夺 d4，并给白象腾出 f3。白后留在棋盘上比贸然换后更容易维持压力。第 107 题接着研究这盘棋。','19.Ne5 trades the last pair of knights, makes d4 harder for Black to contest and frees f3 for the bishop. Keeping queens on sustains pressure. Position 107 continues this game.'],
  variants:[
   [9,'Qc3 Rd4',['黑后走到 c3 后，白方用 Rd4 保留双后和压力。','After ...Qc3, Rd4 keeps the queens on and maintains pressure.']],
   [10,'Qxc3 Rxc3 Bxd5 Rxd5 Rxd5 Bxd5 Rxd5 Rc1+ Kh2 Rc2',['立刻换后再吃 d5 会让黑车侵入，原书给出和棋。','Trading queens and grabbing d5 lets Black’s rook invade. The book gives a draw.'],1]
  ]
 },
 35: {
  number:22, main:'Nxd7+ Rxd7 Rc1 Rd6 Rc7 Nd7 Re2 g6 Kf2 h5 f4 h4 Kf3 f5 Ke3 d4+ Kd2 Nb6 Ree7 Nd5 Rf7+ Ke8 Rb7 Nxb4 Bc4',
  question:['白先。哪次换子能把白车送进黑方阵地？','White to move. Which trade helps a rook invade Black’s position?'],
  hint:['别只看 d7 象是不是坏象。比较交换前后，白车能从 c 线进到哪里。','Look beyond whether the d7 bishop is bad. Compare the rook’s c-file entry squares before and after the trade.'],
  why:['22.Nxd7+ 去掉挡住白车入侵的象。白车从 c1 进入 c7，黑方 a6 和 d5 兵都成为目标。白方随后改善王的位置，再把双车带上第七横线。','22.Nxd7+ removes the bishop that interferes with the rook invasion. The rook reaches c7 via c1, and a6 and d5 become targets. White improves the king before doubling rooks on the seventh rank.'],
  variants:[
   [0,'a4 Bc6',['常规的兵步给黑方更多防守资源，可用 ...Bc6 并准备 ...Nd7。','The natural pawn move gives Black more defensive resources, with ...Bc6 and a possible ...Nd7 to follow.']]
  ]
 },
 36: {
  number:18, main:'Nc7 Rag8 Nxe6 Kxe6 Rxg8 Nxg8 Ke2 Ne7 Kf3',
  question:['白先。黑方哪枚棋子虽然看似不活跃，却守着最多目标？','White to move. Which apparently inactive black piece is doing important defensive work?'],
  hint:['看看 e6 象保护谁。白马从 c7 吃到 e6 时，黑方 f7 兵能不能吃回？','Identify what the e6 bishop protects. Can the f7 pawn recapture if the knight takes on e6 from c7?'],
  why:['18.Nc7 准备用马换掉 e6 象。f7 兵被 g7 白车钉住，黑王得亲自吃回。交换之后，f5、d5、f7 都成为目标，白王可以向 f4 靠近。','18.Nc7 prepares to trade the knight for the e6 bishop. The f7 pawn is pinned by the g7 rook, so the king must recapture. After the exchanges, f5, d5 and f7 are targets and the white king can approach f4.'],
  variants:[]
 },
 37: {
  number:16, main:'Ra1',
  question:['白先。怎样保留 d4 孤兵带来的主动性？','White to move. How can you keep the activity offered by the isolated d4 pawn?'],
  hint:['想想 f3 马下一步更想去 e5，还是换掉 g5 象。','Would your f3 knight rather jump to e5 or trade itself for the bishop on g5?'],
  why:['16.Ra1 保存 f3 马和 Ne5 的计划。d4 孤兵能支撑 e5 马，让白方用空间和活跃度弥补兵形上的静态弱点。','16.Ra1 preserves the f3 knight and the Ne5 plan. The isolated d4 pawn supports a knight on e5, letting White use space and activity to compensate for the structural weakness.'],
  variants:[[0,'Nxg5 Qxg5',['换掉 g5 的象符合黑方利益，白方也失去了能跳到 e5 的马。','This exchange favors Black and removes the white knight that could have reached e5.']]]
 },
 38: {
  number:14, main:'Bxf6 Qxf6 cxd5 exd5 d4 c4 Ne5',
  question:['白先。怎样通过换子对黑方兵中心施加压力？','White to move. Which exchange can help you pressure Black’s pawn center?'],
  hint:['比较退 b2 象与换掉 f6 马。换后再看看 c 兵和 d 兵能怎样配合。','Compare retreating the b2 bishop with trading it for the f6 knight. Then examine how the c- and d-pawns can work together.'],
  why:['14.Bxf6 是实战中有争议的决定。白方用长斜线上的象换马，再以 cxd5 和 d4 冲击中心。黑方实战的 ...c4 让白马占据 e5，原书也给出了黑方更好的应对。','14.Bxf6 was a debatable practical choice. White trades the long-diagonal bishop for a knight and challenges the center with cxd5 and d4. The game move ...c4 gives White e5 for a knight. The book also shows a better defense.'],
  variants:[
   [0,'Ba1',['退象保留了长斜线上的棋子，是自然的选择。','Retreating is a natural way to preserve the long-diagonal bishop.']],
   [0,'d4',['也可以马上冲击中心。','White can challenge the center immediately.']],
   [0,'Rb1',['先把车放到 b 线也是书中给出的候选。','The book also suggests activating the rook on the b-file.']],
   [5,'cxd4 Nxd4',['黑方在 d4 交换比推进 c 兵更好，白方吃回后仍较好。','Trading on d4 is better than pushing the c-pawn, though White remains better after recapturing.']]
  ]
 },
 39: {
  number:16, main:'Bxc3 Qxc3 e5 fxe5 Nxe5 Rxd6 Qxc3 bxc3 hxg5 hxg5 Rxh1+ Bxh1 Bc6 Rd1 Rh8 Nd4 Rh3 Rg1 Rxc3 Bg2 Kc7 Nxc6 Kxc6 Bf1 Kc5 Bd3 Nxd3+ Kd2 Kd4 Rg3 Nc5',
  question:['黑先。怎样让白马再也不能跳到 d5，再用兵冲击中心？','Black to move. How can you eliminate the knight that can reach d5 before striking in the center?'],
  hint:['看看 g7 象能不能直接换掉 c3 马，再找黑方可以推进的中心兵。','See whether the g7 bishop can remove the c3 knight, then identify the central pawn Black can advance.'],
  why:['16...Bxc3 主动放弃 g7 象，目的是安全推进 ...e5。实战用马吃回 e5 后，黑马守住 f7。换后并打开 h 线后，黑车有了入侵路线。','16...Bxc3 gives up the g7 bishop to make ...e5 safer. In the game, the knight recaptures on e5 and guards f7. Once queens come off and the h-file opens, Black’s rook has an entry route.'],
  variants:[
   [0,'Be8',['退象可行，但会暂时让黑方被动。','The retreat is playable but leaves Black temporarily passive.']],
   [0,'Na5 Qxd6 Nxb3+ axb3 Qxd6 Rxd6 hxg5 fxg5 Be5 Rd3 a5',['黑方让马去 b3，随后用活跃的 e5 象补偿少兵。','Black sends the knight to b3 and gets compensation for the pawn with an active bishop on e5.']],
   [7,'hxg5 Rxh1+ Bxh1 Rh8 Rd1 Bc6',['白方换一种吃法，黑车也能沿 h 线活动。','If White recaptures with the other pawn, Black can still use the h-file.'],2],
   [4,'dxe5 Rdf1 Be8',['黑方也能用 d 兵吃回，但黑子较被动。','Recapturing with the d-pawn is possible but leaves Black’s pieces more passive.']],
   [6,'Be6 Bh3',['另一条 d 兵吃回后的线路，白象到 h3 施压。','Another continuation after the d-pawn recapture, with Bh3 applying pressure.'],4],
   [5,'Qd2',['白后退到 d2 比实战吃 d6 更稳。','Retreating the queen to d2 is steadier than taking on d6 in the game.']]
  ]
 }
};
