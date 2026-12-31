// The edits the game needs, as [find, replace]. Each "find" must appear exactly once.
module.exports=[
  ['<script src="bank.js"></script>','<script src="bank.js"></script><script src="/stats/count.js"></script>'],
  // Counting is on only once the game is public. The daily was opened
  ['resume()||home();\n','COUNT.open(!RULES.testing&&!!R.link,today());resume()||home();\n'],
  // A stage's first clock starts
  ['if(!G.cur){G.cur={t0:Date.now(),no:[]};keep()}','if(!G.cur){G.cur={t0:Date.now(),no:[]};keep();if(!i)COUNT.start(G.day,G.s)}'],
  // A stage's fifth answer is in
  ['G.cur=null;keep();reveal(','G.cur=null;keep();if(full(G))COUNT.end(G.day,G.s,total(G),beat(G,G.s),setup(G.s),G.res.map((r,i)=>[T[G.rs[i].a].name,G.rs[i].kind,Math.round(r.ms),r.miss,got(r)?0:1]));reveal('],
  // The settings a stage is played with, in words, plus a short code that changes if anything else about it does
  ['const strike=j=>',`const setup=s=>{const x=S[s],laps=x.rounds.some(k=>k=='draw'||k=='back'),c=[...JSON.stringify([x,R.penalty,R.perStage,R.timeUp,R.limit,R.read,R.drawOut,R.zoomOut,R.zoomStart])].reduce((h,c)=>(h*31+c.charCodeAt())%46656,7).toString(36);
  return [x.cutoff+' s cutoff',laps&&'laps '+[x.drawOut||R.drawOut].flat().join(', ')+' s',x.rounds.includes('zoom')&&'zoom '+(x.zoomOut||R.zoomOut)+' s','code '+c].filter(Boolean).join(', ')};
const strike=j=>`],
  // Shared: the share sheet finished, or the text was copied
  ["if(can)try{return await navigator.share({text})}","if(can)try{await navigator.share({text});return COUNT.share(+text.match(/#(\\d+)/)[1]-1)}"],
  ["await navigator.clipboard.writeText(text);b.textContent=","await navigator.clipboard.writeText(text);COUNT.share(+text.match(/#(\\d+)/)[1]-1);b.textContent="],
  // People who arrive from a shared time
  ["'Can you beat me?',R.link]","'Can you beat me?',R.link&&R.link+'?m']"],
  ['<button id="howto">How it works</button>','<button id="howto">How it works, and what we count</button>'], // people are told before they play
  // What is counted, and the off switch. Both are needed under UK rules
  ['<button class="main" id="start"></button>','<p id="count"><span></span> <button id="countoff" style="text-decoration:underline;padding-left:0"></button></p><button class="main" id="start"></button>'],
  ["$('howto').onclick=()=>intro();",`$('howto').onclick=()=>intro();
const counted=()=>{$('count').firstChild.textContent=COUNT.off?'Your plays aren’t being counted.':'We count plays, times and shares to improve the game. They’re totals, with no names.';$('countoff').textContent=COUNT.off?'Count my plays':'Don’t count mine'};
$('countoff').onclick=()=>{COUNT.off=!COUNT.off;counted()};counted();`],
];
