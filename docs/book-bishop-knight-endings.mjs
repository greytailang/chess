export const bishopKnightEndings = {
  191: {number:66, main:'Be1 Bd7 Bg3 Bc8 e6+', question:['白象该走哪条斜线，才能让 e 兵推进？','Which diagonal should the bishop use before the e-pawn advances?'],hint:['先把象送往 g3，留意黑王能否逃到 a8。','Aim the bishop for g3 and watch whether the black king can reach a8.'],why:['白象调到 g3 后再推兵。即使黑方换掉两个中央兵，白王也来得及封住黑王去 a8 的路。','Once the bishop reaches g3, the e-pawn can advance. Even after both central pawns are exchanged, the white king can cut off the route to a8.'],variants:[
    [0,'e6+ Bxe6 fxe6+ Kxe6',['立即推进让黑王进入 a8 的防守路线，剩下的边兵无法赢棋。','Pushing immediately lets the king reach the defensive corner at a8.']],
    [5,'Bxe6 fxe6+ Kxe6 Ke4 Kd7 Kd5 Kc8 Kc6',['白王从 e4 赶到 c6，截住黑王。','The white king reaches c6 via e4 and blocks the approach.']]
  ]},
  192: {number:81, main:'Nd3 h4 Nf4 Kf5 Kd6 Kxf4 Ke7', question:['黑方能否弃马，仍然守和？','Can Black give up the knight and still draw?'],hint:['看 h 兵的升变格和白象控制的格子颜色。','Compare the h-pawn’s promotion square with the bishop’s color.'],why:['黑方弃马后可以往 h8 走。h8 是黑格，白方的白格象无法赶走守在角落的王。','After giving up the knight, Black can head for h8. White’s light-squared bishop cannot drive the king out of that dark corner.'],variants:[
    [0,'Kd4 Be2 Nd7+ Kg7 Nc5 h4 Ne4 h5 Ng3 h6 Nf5+',['王往 d4 走，靠马的连续将军守和。','The king goes to d4 and the knight checks its way to a draw.']],
    [0,'Kd6 Be2 Nd7+ Kg7 Nb6 h4 Nd5 h5 Ke7 h6 Nf6 Bf3 Ne8+',['王退 d6，马回到 e8 将军。','The king retreats to d6 and the knight checks from e8.']],
    [0,'Ke4 Bc8 Kf4 h4 Nf3 h5 Ng5 Bf5 Nf3 h6 Ng5 Kg6 Nf3 h7 Ne5+ Kf6',['实战中黑王踩上白格，白象退到 c8 后，白方终于把边兵推到 h7。','In the game, the king steps onto the bishop’s color. Bc8 prepares the advance to h7.']],
    [2,'Nf3 Bb7+',['白象从长斜线将军，打开推进 h 兵的机会。','A long-diagonal check frees the h-pawn.'],3]
  ]},
  193: {number:1, main:'Bf6 Nd3 Ba1 Nb2 Ke1 Kb1 Kd2 Kxa1', question:['白方怎样用象争取挡住 a 兵的时间？','How can the bishop buy time against the a-pawn?'],hint:['找一条能让象回到 a1 的斜线。','Find a diagonal that lets the bishop return to a1.'],why:['象站到 a1，挡住升变。黑王吃象时白王已经就位，下一题练习吃象后的防守。','The bishop blocks promotion on a1. By the time it is captured, the white king is in place for the defense explored in the next exercise.'],variants:[
    [7,'Nc4+ Kd1 Kxa1 Kc2',['黑马先将军，白王仍然能到 c2。','Even if the knight checks first, the white king reaches c2.']]
  ]},
  194: {number:5, main:'Kc1 Nc4 Kc2', question:['白王第一步走 c1 还是 c2，才能守和？','Should the white king start with c1 or c2 to hold the draw?'],hint:['白王先走到和黑马同色的格。马每跳一步都会换色。','First put the king on the knight’s square color. The knight changes color with every jump.'],why:['白王先到 c1，随后才走 c2。这让王能保持正确的防守节奏，黑马无法用等着打破它。','The king goes to c1 before c2. This keeps the defender in step with a knight that cannot make a waiting move.'],variants:[
    [0,'Kc2 Nd3',['先到 c2 会把节奏交给黑马，黑方可跳 d3。','Starting on c2 gives the knight the tempo it needs to jump to d3.']]
  ]},
  195: {number:77, main:'Bc3 Kh6 Bh8 Kg5 Bc3 Kg4 Bb2 Kf3 Bc3 Ke4 Bb2', question:['黑象怎样保持安全距离，避免被马双攻？','How can the bishop keep enough distance to avoid a knight fork?'],hint:['用 h8–a1 长斜线，尤其注意白马能否带将攻击象。','Use the h8–a1 diagonal and look for knight jumps that check and attack the bishop.'],why:['象在长斜线远端有空间，保留 Bb2 或 Ba1 可以守和。实战黑象靠近白马后被双攻。','The far end of the diagonal gives the bishop room. Bb2 and Ba1 draw. In the game the bishop moved within range of a fork.'],variants:[
    [0,'Be5 Nd8+ Kg7 h8=Q+ Kxh8 Nf7+',['白方先用升变吸引黑王，再用马双攻。','White uses promotion to lure the king before delivering the knight fork.']],
    [10,'Ba1',['象退到另一处安全的远格。','The bishop retreats to another safe square at the far end.']],
    [10,'Bf6 Nf4 Kg7 Nh5+',['实战中的 Bf6 允许 Nf4，下一跳带将双攻。','The game’s Bf6 allows Nf4, preparing a fork with check.']]
  ]},
  196: {number:23, main:'Ke7 Kd2 Kd6 Kc3 b6 f4 Bd7 Nf3 f6 Kd4 a5 Nd2 Bc8 Nb1 Be6 Nc3 Kc6 a3 h6 g3 h5 b4 axb4 axb4 Kd6 b5 g6 Na4 Kc7 Nc3 Kd6 f5 gxf5 Ne2 Bd7 Nf4 Be8 Nxd5 Bxb5 Nxb6 Bc6 Nc4+ Ke6 Nb2 Bb5 Nd1 Be2 Nf2 Bf1 Nd3 Bxd3 Kxd3', question:['黑方怎样部署王和兵，让象守住孤立的 d 兵？','How should Black arrange the king and pawns to defend the isolated d-pawn?'],hint:['先让王靠近中心，再把后翼的兵放在与象相反颜色的格子。','Centralize the king, then put the queenside pawns on the opposite color from the bishop.'],why:['黑方先用 b6 和 a5 稳住后翼。白方用 b5 固定目标，再用 f5 打破兵形。实战最后进入下一题的兵残局。','Black stabilizes the queenside with b6 and a5. White fixes a target with b5 and breaks the structure with f5. The resulting pawn ending is the next exercise.'],variants:[
    [20,'Kd6 Nd1 Bg4 Nf2 Be2',['保留 h6 的另一种守法，让象保持活动。','Keeping the pawn on h6 gives the bishop an active defense.']],
    [21,'f5 Bxf5 Nxd5 b5',['白方急推 f5，黑方能通过 b5 摆脱孤立兵。','An immediate f5 lets Black shed the isolated pawn with b5.'],1],
    [21,'g4 Bxg4 Nxd5 h5',['白方改推 g 兵，黑象仍能主动吃兵。','If White pushes the g-pawn, the bishop can capture actively.'],1],
    [26,'Bf7 f5 Bg8 Ne2 Bf7 Nf4 Be8 Nxd5 Bxb5 Nxb6',['象走 Bf7 太慢，白马最终赢下 b6。','Bf7 is too slow and the knight ultimately takes on b6.']],
    [32,'Bxf5 Nxd5 Bd3 Nxf6 Bxb5 Nd5 Kc6 Ne7+',['象吃 f5 后白马会赢到 g6。','Taking on f5 with the bishop leaves g6 to fall.']],
    [34,'Bg8 Nf4 Bf7 h3 Be8 Nxd5 Bxb5 Nxb6 Bc6',['另一种象的防守路线，仍然要处理白马对 d5 和 b6 的攻击。','This alternative defense still has to meet the knight’s attacks on d5 and b6.']],
    [36,'Bxb5 Nxh5',['先吃 b5 会丢掉 h5 兵。','Taking on b5 first gives up the h5-pawn.']]
  ]},
  197: {number:49, main:'Ke5 Ke2 Ke4 h3 Kd5 Kf3 Ke5', question:['黑王怎样取得对峙，守住这个兵残局？','How should the black king maneuver to hold this pawn ending?'],hint:['试着先抢占 e5，再看白王退到 e2 后你能站哪格。','Try occupying e5, then see where the king should go after Ke2.'],why:['黑王经 e5 到 e4，压缩白王选择。双方在实战中走到白王 f3、黑王 e5 后和棋。','The black king goes via e5 to e4 to limit White’s options. The game ended in a draw with the kings on f3 and e5.'],variants:[
    [0,'Kf7',['退往 f7 也有和棋机会，书中更看重 e5 的限制作用。','Kf7 may also hold, but the book prefers the restriction created by Ke5.']],
    [0,'Kd5 Kd2',['白王退 d2 后能利用关键格赢棋。','The white king drops to d2 and can exploit the corresponding squares.']],
    [2,'Ke4 Ke2 Kd5 Kf3 Ke5 h3 Kd5 Kf4 Ke6 h4',['白王绕到 f4，随后 h 兵推进。','The white king reaches f4 and the h-pawn advances.'],2],
    [4,'h4 gxh4 f4 h5 Kf5 exf4',['白方先交换 h 兵，再吃掉 f4。','White trades on h4, then takes the pawn on f4.'],3],
    [2,'h4 gxh4 f4 exf4 Ke4 h5 Kf5 Ke3',['换兵后，白王从 e3 控住残局。','After the exchanges, the white king controls the ending from e3.'],2],
    [2,'Ke5 Ke1 Kd5 Kf2 Ke4 Ke2',['退到 e1 是精确的等着，白王再沿 f2 返回。','Ke1 is a precise waiting move before the king returns via f2.'],2],
    [4,'Ke4 Ke2',['若黑王直接占 e4，白方回 e2。','If Black heads straight to e4, White returns to e2.'],6],
    [1,'Kd2 h4 gxh4 f4 h5 fxe3+ Kxe3 Ke6',['这次黑方必须先推 h 兵才能守和。','Here Black must push the h-pawn first to draw.']],
    [2,'Ke4 Ke2',['若黑方先占 e4，白王走 e2 争到关键位置。','If Black occupies e4 first, the white king takes the key square e2.'],8],
    [3,'Kf2 h4',['白王改走 f2，黑方可以马上推 h 兵。','If the white king goes to f2, Black can push the h-pawn immediately.']],
    [4,'Ke5 Kf3 Kd5 Kf4 Ke6 h4',['让白王到 f4 后，h 兵能决定胜负。','Once the white king reaches f4, the h-pawn decides.']],
    [4,'h4 gxh4 f4 h5',['白方通过 h5 制造远方威胁。','White creates a distant threat with h5.']],
    [4,'f4 gxf4 h4 Kf2 Kd3 Kf3 f5 Kf2 Kd2',['黑方也能通过 f4 打开进王路线而守和。','The f4 break also frees a route for the black king and draws.']],
    [5,'exf4 h4 Kf2 f5 Kg2 Ke3 Kh2 Kf3',['白方用 e 兵吃 f4，黑王从 e3 侵入。','If the e-pawn captures on f4, the king enters via e3.'],13]
  ]},
  198: {number:31, main:'a3 Be6 Ke3 Kd6 Kd4 h6 Nf4 Bf7 Nd3 g5 g3 Bh5 Ke3 Bg6 Nf2 Bf5 Kd4 Be6 Nd1 Bd7 Ne3 Be6 b3 Kc6 b4 Kd6 b5 h5 f4 gxf4 gxf4 Bg8 Nf5+ Kd7 Ng3 Bf7 f5 Ke7 Ne2 Be8 Nf4 Bd7 Nxh5 Bxf5 Kxd5 Bd7 c4 Be6+ Kd4 Bf5 Nf4 Kd6 h5 Bb1 h6 Ke7 c5 bxc5+ Kxc5 Bc2 a4 Kf7 a5 Be4 Kd6 Kg8 Nd5 Bd3 b6 axb6 axb6 Ba6 Kc7', question:['白方怎样布置两个侧翼，让黑象顾不过来？','How can White stretch the bishop by creating threats on both wings?'],hint:['先把王放到 d4，并让后翼的兵保留向 b5 推进的可能。','Place the king on d4 and keep the option of pushing a pawn to b5.'],why:['白方用 b5 固定 a7，再用 f5 扩大王翼压力。黑象需要同时处理多个方向的目标，白王和马就能逐个进攻。','White fixes a7 with b5 and increases kingside pressure with f5. The king and knight can attack one target at a time while the bishop is stretched.'],variants:[
    [12,'f4 gxh4 gxh4',['直接推 f 兵，换兵后白马可以经 e3 去 d5、f5 或 g4。','The direct f-pawn advance gives the knight routes via e3 to d5, f5 or g4.']],
    [15,'Bh5',['象从 h5 施压 f3，白方要考虑改变计划。','From h5, the bishop pressures f3 and White may need to change plans.']],
    [37,'Kd6 Ne2 Be8 Nf4 Bxb5 Nxh5',['黑王去 d6，白马仍能赢下 h5 兵。','If the king goes to d6, the knight still wins the h5-pawn.']],
    [44,'Nf4',['白马撤到 f4，也是书中列出的可行选择。','The book also lists retreating the knight to f4 as viable.']]
  ]},
  199: {number:31, main:'Nd4 c5 bxc5 bxc5 Nb5 a6 Nc7 Bc4 Ne8 f5 h4 Kf8 Nd6 Bf1 g3 Ke7 Nxf5+ Ke6 e4 Ke5 Kd2', question:['白马怎样连续攻击散落在不同颜色格上的黑兵？','How can the knight attack pawns on both colors in succession?'],hint:['先从 d4 攻击 c6，再预判黑方推 c 兵以后哪个边兵会暴露。','Attack c6 from d4 first and anticipate which edge pawn becomes exposed after the c-pawn advances.'],why:['白马从 d4 经 b5、c7、e8 转向不同目标，直到可以吃 f5。白方还尽量把自己的兵放在黑象控制不到的黑格。','The knight uses d4, b5, c7 and e8 to switch targets until it can take on f5. White keeps its own pawns on dark squares outside the bishop’s reach.'],variants:[
    [5,'a5 Nc3 Bc4 Ne4',['白马从 c3 转 e4，继续瞄准黑方的兵。','The knight reroutes via c3 to e4 and keeps targeting the pawns.']],
    [7,'Bc6 Kd2',['黑象去 c6，白王可以走向中心。','If the bishop goes to c6, White centralizes the king.'],1],
    [8,'Ke1',['白方也可走 Ke1，为马去 a4 留出机会。','Ke1 also leaves the option of Na4.'],1],
    [10,'Nf6+ Kg7 Nd7 Bf1',['急着将军会让象侵入 f1。','Checking immediately allows the bishop to penetrate to f1.']],
    [12,'Nf6 Ke7 Nxh7 f6',['贪吃 h7 会让黑方用 f6 困住马。','Grabbing h7 lets Black trap the knight with f6.']]
  ]},
  200: {number:28, main:'Kf8 Kf1 Ke7 Ke2 Kd6 Kd3 Kd5 h4 Bc8 Nf3 Ba6+ Kc3 h6 Nd4 g6 Nc2 Ke4 Ne3 f5 Kd2 f4 Ng4 h5 Nf6+ Kf5 Nd7 Bc8 Nf8 g5 g3 gxh4 gxh4 Kg4 Ng6 Bf5 Ne7 Be6 b4 Kxh4 Kd3 Kg4 Ke4 h4 Nc6 Bf5+ Kd5 f3 b5 h3 Nxa7 h2 b6 h1=Q Nc6 Qb1 Kc5 Be4', question:['黑方怎样先活跃王，再利用象的长距离控制？','How can Black activate the king and then exploit the bishop’s range?'],hint:['先向 d5 靠近，再考虑让象从 a6 带将。','Head for d5 first, then look for a bishop check from a6.'],why:['黑王占据中心以后，象一面照顾己方的通路兵，一面限制白方的兵和马。白方若及时用 f3 守住 e4，可以让黑方的计划困难得多。','Once the king reaches the center, the bishop supports its own passer while restricting White’s pawns and knight. A timely f3 would make the plan much harder.'],variants:[
    [9,'f3 Ba6+ Ke3 Ke5 Nc2 Bf1 g3 Ba6 Nd4 Bb7 Kd3',['早走 f3 可以限制黑王，书中未找到明确的黑胜办法。演示停在原书记谱不合法之前。','An early f3 restricts the king. The book gives no clear win for Black here. The replay ends before an illegal printed move.']],
    [11,'Ke3 Kc5 Ng5 Kb4 Nxf7 Kxb3',['白王走 Ke3 后，原书示范黑王怎样绕到 b4，趁白马吃 f7 时吃掉 b3 兵。','After Ke3, the book shows how Black’s king reaches b4 and takes on b3 while the knight captures f7.']],
    [15,'f3',['这时 f3 仍能阻止黑王踏上 e4。','Even here, f3 can take e4 away from the black king.']],
    [18,'h5',['先走 h5 有 f6 和 g5 的后续。','Starting with h5 prepares f6 and g5.']],
    [21,'Nc2 Bf1 Ne1 Kf5 f3 g5 hxg5 Kxg5',['象先赶马，黑王随后从 g5 进入。','The bishop first drives the knight away, then the king enters through g5.']],
    [21,'f3+ Kd4 Nc2+ Ke5 Nb4 Bb5',['黑王避开将军后，象仍能限制白马。','After stepping away from the check, the king and bishop still restrict the knight.']],
    [27,'Nc5 Kg4',['白马去 c5，黑王可抢先进 g4。','If the knight goes to c5, the king can enter g4 first.']],
    [29,'hxg5 Kxg5',['白方先吃 g5，马很快会被困住。','If White captures on g5, the knight will soon be trapped.']],
    [46,'h3 Ne5+',['黑方急推 h 兵，白马从 e5 将军。','If Black rushes the h-pawn, White checks from e5.']]
  ]}
};

const studies201 = [
[1,'Ke2 Kd7 Kd3 Ke6 Bf4 Kd5 Ne2 Kc5 Nc3 Kb4 Kd4 Ka5 Kc5 Ka6 Kc6 Ka7 Nd5 Ka8 Nb6+ Ka7 Bc7 Ka6 Bb8','马象如何把黑王赶到边线？','How do bishop and knight drive the king to the edge?','先活跃白王，再用象马接管逃路。','Activate the king, then cover the exits with bishop and knight.','白王先压缩空间，最后用 Bb8 摆出下一题的封锁阵形。','The king shrinks the space first. Bb8 sets up the next exercise.',[[9,'Kc6 Ke4'],[11,'Kb3']]],
[12,'Ka5 Nd5 Ka4 Kc5 Kb3 Nb4 Kc3 Bf4 Kb3 Be5 Ka4 Kc4 Ka5 Bc7+ Ka4 Bb6 Ka3 Nd3 Ka4 Nb2+ Ka3 Kc3 Ka2 Kc2 Ka3 Bc5+ Ka2 Bb4 Ka1 Nd3 Ka2 Nc1+ Ka1 Bc3#','黑王怎样争取逃往另一个角？','How can Black try to flee toward the other corner?','先去 a5，准备从 a4 向下走。','Start with a5 and try to escape via a4.','Nb4 控制 c2 和 d3。象再封住缺口，白方重复封锁直到将杀。','Nb4 covers c2 and d3. The bishop closes the gaps and White repeats the pattern until mate.',[[2,'Ka6 Nb4+ Ka5 Kc5 Ka4 Kc4 Ka5 Bc7+ Ka4 Bb6 Ka3 Nd3 Ka4 Nb2+ Ka3 Kc3 Ka2 Kc2 Ka3 Bc5+ Ka2 Bb4 Ka1 Nd3 Ka2 Nc1+ Ka1 Bc3#'],[3,'Ba7 Kb3 Kb5 Kc2 Nf4 Kd2 Bf2'],[4,'Ka5 Bb6+ Ka4 Kc5 Kb3 Ba5',2],[9,'Bd2']]],
[1,'Bc2 Ke3 Kc1 Ke2 Bg6 Ke3 Kd1 Kf2 Kd2 Kf3 Kd3 Kg4 Ke3 Kh4 Kf4 Kh3 Bh5 Kg2 Ke3 Kg3 Be2 Kh4 Kf4 Kh3 Ng5+ Kg2 Ne4 Kh3 Kg5 Kg2 Kg4 Kh2 Bf1 Kg1 Bh3 Kh2 Nc3 Kg1 Kg3 Kh1 Bg2+ Kg1 Ne2#','白象先封住哪条斜线？','Which diagonal should the bishop seal first?','从 b1–h7 开始，随后换到更短的斜线。','Start with b1–h7, then switch to shorter diagonals.','象换到更短的斜线，马和王封锁其他出口，最后用 Ne2 将杀。','The bishop shifts to shorter diagonals as the knight and king close the exits, leading to Ne2 mate.',[[7,'Kf3 Kd2 Kf2 Bh5'],[16,'Be4'],[37,'Kh1']]],
[77,'Bf1+ Kb6 Kd6 Na5 Bc5+ Kb7 Be2 Nb3 Be3 Na5 Kc5 Kc7 Bf4+','双象怎样配合王困住白马？','How can two bishops and the king trap the knight?','用带将的象步先赶白王。','Drive the king away with a bishop check.','双象互补格色，黑王封住退路。Bf4+ 后白方认输。','The bishops cover both colors and the king seals the exits. White resigned after Bf4+.',[[1,'Kb7 Kd6 Kb6 Be2 Na5 Bc5+ Kb7 Bd4 Nb3 Bc3 Kb6 Bc4 Na5 Bd4+ Kb7 Be6 Ka6 Kc5 Nb7+ Kb4 Nd6 Be5 Kb7 Bxd6 Kc6 Bc5 Kc7 Bd5 Kd8 Bc6 Kc7 Kb5 Kd8 Kb6 Kc8 Be7 Kb8 Bd7 Ka8 Be6 Kb8 Bd6+ Ka8 Bd5#'],[23,'Nb7 Bc4+',1],[10,'Bd4 Nb3 Bc3 Kb6 Bc4 Na5 Bd4+ Kb7 Be6 Ka6 Kc5']]],
[25,'Kf2 Ke7 Be3 Kd8 Ke1 Kc7 Kd2 Nc5 b4 Ncd7 g3 Nb6 Kc2 Nbd7 a4 Nb6 a5 Nbd7 Bc1 Kd8 Bb2 Ne8 Kd2 Nc7 Ke3 Ke7 Bf1 Nb5 h4 Nc7 Bh3 Ne8 f4 f6 Bf5 g6 Bh3 h6 Bc1 Ng7 fxe5 dxe5 Kf3 h5 Be3 Kd6 Bh6 Ne8 g4 hxg4+ Bxg4 Nc7 Be3 Nb5 Ke2 Nc7 Kd3 f5 exf5 gxf5 Bxf5 Nxd5 Bd2 N7f6 Kc4 Kc6 Bg6 b5+ Kd3 Ne7 Be4+ Ned5 Bg5 Nh5 Bf3 Ng3 Bd2 Kd6 Bg4 Nf6 Bc8 Kc6 Be1 e4+ Kd4 Ngh5 Bf5 Kd6 Bd2','怎样让双象逐渐强过双马？','How can White make the bishops stronger than the knights?','先调王和象，再用后翼兵固定攻击目标。','Improve the king and bishops before fixing a queenside target.','a5 固定 b7。白方保留双象，用换兵打开斜线，在两翼同时施压。','a5 fixes b7. Keeping both bishops and trading pawns opens diagonals and creates pressure on both wings.',[[13,'Na4 Bd1 b5 Kd2 Kd7 Bxa4 bxa4'],[23,'Ke7'],[41,'Nxe5 Bc8'],[41,'fxe5 Kf3 h5 Bg5+ Ke8 Bh6'],[51,'Ke7 Be3 Nd6 h5 gxh5 Bxh5 f5'],[59,'Nf6 Bh3 gxf5']]],
[66,'Ke8 Re4+ Kf7','白王怎样给通路兵让路？','How can the king stay out of the passed pawn’s way?','让白王留在 g 兵侧面。','Keep the king beside the g-pawn.','面对 Re4+，回到 f7 就能守和。走 Kf8 则会被逼到通路兵前。','Kf7 after Re4+ draws. Kf8 lets Black drive the king in front of the pawn.',[[2,'Kf8 Kd7 g7 Rf4+ Kg8 Ke7 Kh7 Rh4+ Kg6 Rg4+ Kh7 Kf7 Kh8 Rh4#']]],
[1,'Rd2 d4 Rd1 Kd5 Kd7 Kc4 Ke6 d3 Ke5 Kc3 Ke4 d2 Ke3','白车先退 d2 还是 d1？','Should the rook retreat to d2 or d1 first?','留一手等着，等黑兵推进后再走。','Save a waiting move for after the pawn advances.','Rd2 保留 Rd1，迫使黑王让路，白王及时绕到 e3。','Rd2 saves Rd1, forcing the black king to yield ground so White can reach e3.',[[0,'Rd1 d4 Kd7 Kd5 Rd2 Ke4 Kc6 Ke3 Rd1 d3 Kc5 Ke2'],[4,'Kc7 Ke5',1],[4,'Ke7 Ke5',1],[0,'Rd3 d4 Rd1'],[5,'Ke4 Kc6']]],
[1,'Rf3 g7 Rg3 Kf7 Kd4 f6 Ke5','车怎样挡住两个相连通路兵？','How can the rook hold two connected passers?','先阻止 Kg7，再看车和王如何各看住一个兵。','Prevent Kg7, then assign one pawn each to rook and king.','先走 Rf3，等 g 兵推进再走 Rg3。黑王走到 e5 压制 f 兵。','Rf3 first, then Rg3 after the pawn pushes. The king reaches e5 to pressure the f-pawn.',[[0,'Rg3 Kg7 Kd4 f6 Ke5 f7 Rf3 f8=Q Rxf8 Kxf8 Kf6 g7'],[1,'Ke6 Rg3'],[1,'Ke5 Rg3 f6 Rg5+ Ke4 Rg4+ Kf3 Rg1 Kf2'],[4,'Rxg6 f7',3],[5,'g8=Q Rxg8 Kxg8 Ke5']]],
[81,'Rf1 Kd4 Kb3 Ke5 Kc4 g6 Re1+ Kd6 Rg1 g7 Kd4','黑车该从哪里拖慢两个通路兵？','Where can Black’s rook slow the two passers?','先从后面压住领先的 f 兵。','Pressure the leading f-pawn from behind.','Rf1 迫使白王照顾 f 兵，随后黑车转到 g1。下一题接着分析。','Rf1 ties the white king to its f-pawn before the rook switches to g1, setting up the next exercise.',[[2,'Rf5 Ke4 Rxg5 f7 Rg4+ Kf3 Rg1 Kf2'],[8,'Rd1+ Ke6 Re1+ Kf7']]],
[87,'Kc6 Kc4 Kd7 Kd5 Ke8 Ke6 f7 Ra1 f8=N+ Kf6 g8=Q Ra8+ Kd7','白王怎样避开黑车的侧面将军？','How does White evade the rook’s side checks?','走到 c6 后，遇到 Rg6+ 可以躲到 b5。','From c6, the king can evade Rg6+ by going to b5.','先用王绕到 e8，再升变为马带将，随后让 g 兵升后。','Bring the king around to e8, then promote to a knight with check before queening the g-pawn.',[[0,'f7 Rg6+'],[0,'Ke6 Ke4 Kf7 Ke5'],[0,'Ke7 Ke5'],[1,'Rg6 Kb5']]]
];

const branchNotes201 = [
  [
    [
      "黑王选 c6，白王仍可前进，切断中心退路。",
      "If Black goes to c6, the white king advances and cuts off the center."
    ],
    [
      "黑王靠近白象同色角，将杀更快。",
      "The king heads toward the bishop-colored corner, speeding up mate."
    ]
  ],
  [
    [
      "退 a6 让白马能从 b4 带将，按同样的阵形反复封路。",
      "Retreating to a6 allows Nb4 with check and a repeatable confinement pattern."
    ],
    [
      "白象也能从 a7 封路，接着可用下一题的斜线方法。",
      "Ba7 also confines the king and can lead to the next lesson’s diagonal method."
    ],
    [
      "黑王回 a5，白象从 b6 将军并继续压缩空间。",
      "The bishop checks from b6 when the king returns to a5."
    ],
    [
      "Bd2 也能用，但 Be5 同时卡住 c3 和 b2。",
      "Bd2 is possible, but Be5 covers c3 and b2 together."
    ]
  ],
  [
    [
      "黑王先走 f3，白象可以提前换到 h5。",
      "If the king goes to f3 first, the bishop can switch to h5 earlier."
    ],
    [
      "Be4 将杀更快。主线用 Bh5 展示怎样缩小三角形。",
      "Be4 mates faster. Bh5 in the main line demonstrates the shrinking triangle."
    ],
    [
      "黑王提前进入 h1，白象可以在角上参与将杀。",
      "If the king enters h1 early, the bishop can deliver mate in the corner."
    ]
  ],
  [
    [
      "黑王绕到 b4，迫使白马失去保护，最后双象将杀。",
      "The king comes around to b4, wins the knight, and mates with both bishops."
    ],
    [
      "马跳 b7，黑象可以立即带将。原书标为将杀，盘面仍有合法应着。",
      "If the knight jumps to b7, the bishop gives check. The book marks it as mate, but a legal reply remains."
    ],
    [
      "先调象限制白马，再走 Kc5，黑王能更安全地靠近。",
      "Restrict the knight with the bishop before bringing the king to c5."
    ],
  ],
  [
    [
      "Na4 让黑方有机会在后翼反击。原书接续的一手与盘面冲突，演示停在换子后。",
      "Na4 creates queenside counterplay. Replay stops after the exchange because the next printed move conflicts with the position."
    ],
    [
      "过早让白方控制两翼很危险。Ke7 保留 g6 和 f5 的反击。",
      "Ke7 preserves counterplay with g6 and f5."
    ],
    [
      "用马吃 e5，白象就能从 c8 威胁 b7。",
      "Recapturing with a knight lets the bishop attack b7 from c8."
    ],
    [
      "用 f 兵吃回，双象可以集中攻击黑马。",
      "Recapturing with the f-pawn lets both bishops target the knights."
    ],
    [
      "黑方用 Ke7 和 Nd6 活跃子力，再换兵争取和棋。",
      "Ke7 and Nd6 activate Black’s pieces before trades improve drawing chances."
    ],
    [
      "提前调马，仍挡不住白方的远方通路兵。",
      "Moving the knight first still leaves White with a distant passer."
    ]
  ],
  [
    [
      "实战中白王被逼到 g8，挡在自己的通路兵前。到了 73.Kh8，黑车走 …Rh4# 即可将死。",
      "In the game, White’s king was driven to g8, blocking its own passer. After 73.Kh8, Black can give mate with …Rh4#."
    ]
  ],
  [
    [
      "先走 Rd1 会失去等着，黑王能威胁白车并争取推进。",
      "Starting with Rd1 loses the waiting move and lets the king gain time against the rook."
    ],
    [
      "白王去 c7，黑王可回 e5 维持防守。",
      "Kc7 lets Black return to e5 and maintain the defense."
    ],
    [
      "白王去 e7，黑王同样回 e5。",
      "Ke7 likewise allows the king to return to e5."
    ],
    [
      "先走 Rd3 也能在正确的时机走 Rd1。",
      "Rd3 also preserves Rd1 for the right moment."
    ],
    [
      "黑王改去 e4，白王就从 c6 绕行。",
      "If the king chooses e4, White approaches via c6."
    ]
  ],
  [
    [
      "过早走 Rg3 允许 Kg7，白方可以交替推进两兵。",
      "An early Rg3 allows Kg7, after which White alternates the pawn advances."
    ],
    [
      "白王换到 e6 准备让 f 兵领跑，Rg3 同时牵制两兵。",
      "If Ke6 prepares to lead with the f-pawn, Rg3 restrains both passers."
    ],
    [
      "对 Ke5，黑车等 f 兵推进再从 g5 带将。",
      "Against Ke5, the rook waits until f6 before checking from g5."
    ],
    [
      "立即吃 g6，白方推进 f7 获得升变威胁。",
      "Taking g6 immediately lets White advance f7 with a promotion threat."
    ],
    [
      "立即升后允许黑方换车，再用王处理剩下的 f 兵。",
      "Immediate promotion lets Black trade the rook and stop the remaining f-pawn with the king."
    ]
  ],
  [
    [
      "Rf5 看似能吃 g 兵，却让 f 兵抢先冲到 f7。",
      "Rf5 can win the g-pawn, but the f-pawn gets to f7 in time."
    ],
    [
      "黑车连续将军，白王反而能走到 f7 保护兵。",
      "Repeated checks help the white king reach f7 to support its pawns."
    ]
  ],
  [
    [
      "立即推 f7，黑车从 g6 带将，随后有机会吃 g7。",
      "An immediate f7 allows a side check from g6 and gives the rook time to target g7."
    ],
    [
      "白王去 e6，黑王可以从 e4 转 e5，同时牵制两兵。",
      "Ke6 lets the king go via e4 to e5 and restrain both passers."
    ],
    [
      "白王去 e7，黑王也能到 e5 组织防守。",
      "Ke7 also allows Black to organize the defense from e5."
    ],
    [
      "黑车去 g6，白王走 b5，准备推进 f 兵。",
      "After Rg6, the king reaches b5 and prepares to advance the f-pawn."
    ]
  ]
];

for (const [index, study] of studies201.entries()) {
  const [number, main, qZh, qEn, hZh, hEn, wZh, wEn, branches] = study;
  bishopKnightEndings[index + 201] = {
    number, main, question: [qZh, qEn], hint: [hZh, hEn], why: [wZh, wEn],
    variants: branches.map(([start, moves, parent], branch) => [start, moves, branchNotes201[index][branch], parent])
  };
}
