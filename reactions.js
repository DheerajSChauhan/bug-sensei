const moods = {
  idle:['Waiting for a file',["waiting.png","unknown.png"],'Pick a file. I brought snacks.','Ready for practice?','Your move, senpai.'],
  clear:['Clean file',["clear.png","proud.png"],'Tea break earned!','Quiet dojo. Excellent form.','No red squiggles in sight.'],
  error:['Known error',["error.png","impact.png","waiting.png"],'Caught one!','A tiny plot twist.','This bug forgot its disguise.'],
  unknown:['Unfamiliar error',["unknown.png","shocked.png","glowing.png"],'A mystery episode!','I’ll need my detective hat.','This one’s new to me.'],
  combo:['3–5 errors',["patience.png","cleaver.png","laugh.png","shocked.png"],'A whole squad? Start with the first.','One fix might topple the rest.','Team battle! One at a time.'],
  boss:['6+ errors',["ara.png","chainsaw.png","exhausted.png","duel.png","impact.png"],'Boss fight! Start at the top.','Deep breath. Even bosses have weak spots.','The compiler brought reinforcements.'],
  progress:['Fewer errors',["punch.png","proud.png"],'Nice move! Keep going.','The swarm is shrinking!','That’s how you break a combo.'],
  victory:['Last error cleared',["clear.png","laugh.png","proud.png"],'Victory! The last squiggle is gone.','Perfect finish. Roll credits!','You cleared the whole dojo!']
};
function createReactions(random=Math.random){
  let previous, current, lastKey;
  function pick(items,old){
    const pool=items.length>1?items.filter(x=>x!==old):items;
    return pool[Math.floor(random()*pool.length)];
  }
  return ({uri,count,matched,pasted,key,custom={},shuffle=false})=>{
    const same=uri && previous?.uri===uri && !pasted;
    const reduced=same && count<previous.count;
    const identity=JSON.stringify([uri,count,key,matched,!!pasted]);
    let mood;
    if(identity===lastKey) mood=current.mood;
    else if(pasted) mood=matched?'error':'unknown';
    else if(!uri) mood='idle';
    else if(reduced) mood=count?'progress':'victory';
    else if(!count) mood='clear';
    else if(count>=6) mood='boss';
    else if(count>=3) mood='combo';
    else mood=matched?'error':'unknown';
    previous=pasted?undefined:{uri,count};
    const [label,asset,...lines]=moods[mood];
    const choices=custom[mood]?.length?custom[mood]:asset;
    if(identity!==lastKey || shuffle || !choices.includes(current?.image)){
      current={mood,label,caption:pick(lines,current?.caption),image:shuffle && choices.includes(current?.image) ? choices[(choices.indexOf(current.image)+1)%choices.length] : pick(choices,current?.image),custom:!!custom[mood]?.length};
      lastKey=identity;
    }
    return current;
  };
}
module.exports={moods,createReactions};
