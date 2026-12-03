const engineProfiles=[
 {elo:600,depth:2,spread:190},
 {elo:850,depth:2,spread:100},
 {elo:1100,depth:3,spread:95},
 {elo:1300,depth:3,spread:60},
 {elo:1500,depth:3,spread:35},
 {elo:1650,depth:3,spread:18},
 {elo:1750,depth:3,spread:8},
 {elo:1850,depth:3,spread:5},
 {elo:1925,depth:4,spread:2},
 {elo:2000,depth:4,spread:0}
];
const minDifficulty=600, maxDifficulty=2000;
const difficultyOffsets=[0,200,400,600,800,900,1000,1100,1200,1300];

export function defaultDifficulty(rating){
 const start=rating.games>0?Math.floor(rating.elo/100)*100:minDifficulty;
 return Math.min(maxDifficulty,Math.max(minDifficulty,start));
}

export function difficultyOptions(rating){
 const base=defaultDifficulty(rating);
 const options=[...new Set(difficultyOffsets.map(offset=>Math.min(maxDifficulty,base+offset)))];
 // When the ceiling truncates the ladder, fill it from the closest lower levels.
 for(let elo=base-100;options.length<difficultyOffsets.length&&elo>=minDifficulty;elo-=100){
  options.unshift(elo);
 }
 return options;
}

export function engineProfile(elo){
 const upper=engineProfiles.findIndex(profile=>profile.elo>=elo);
 if(upper<=0)return upper===0?engineProfiles[0]:engineProfiles.at(-1);
 const low=engineProfiles[upper-1],high=engineProfiles[upper];
 const fraction=(elo-low.elo)/(high.elo-low.elo);
 return {depth:fraction<.5?low.depth:high.depth,spread:Math.round(low.spread+(high.spread-low.spread)*fraction)};
}
export function classify(played,best){
 const loss=Math.max(0,best.score-played.score);
 const lostMate=best.score>99000&&played.score<99000;
 const allowedMate=played.score< -99000&&best.score> -99000;
 if(lostMate)return {tone:'bad',tag:'??',label:'错过将死',key:true};
 if(allowedMate)return {tone:'bad',tag:'??',label:'放任将死',key:true};
 if(loss>=230)return {tone:'bad',tag:'??',label:'漏着',key:true};
 if(loss>=110)return {tone:'bad',tag:'?',label:'失误',key:true};
 if(loss>=55)return {tone:'warn',tag:'?!',label:'欠佳',key:false};
 if(loss<=18&&best.score>99000)return {tone:'good',tag:'!',label:'强手',key:played.move.san.endsWith('#')};
 return loss<=18?{tone:'good',tag:'✓',label:'好棋',key:false}:{tone:'fine',tag:'•',label:'可行',key:false};
}
export function updateRating(previous,level,result){
 const expected=1/(1+10**((level-previous.elo)/400));
 const change=(previous.games<4?72:42)*(result-expected);
 const elo=Math.max(250,Math.min(2000,Math.round(previous.elo+change)));
 const games=previous.games+1;
 const options=difficultyOptions({elo,games});
 const nextLevel=options.find(option=>option>level)??options.at(-1);
 const desired=result===1?Math.max(elo,nextLevel):elo;
 const recommendation=options.reduce((nearest,option)=>Math.abs(option-desired)<Math.abs(nearest-desired)?option:nearest);
 return {elo,games,recommendation};
}
