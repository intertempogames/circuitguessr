// Counts how the daily is played: totals only, no names and no ID for a player.
// The phone remembers which dailies it played and says "my 3rd daily, last one yesterday", so repeat players
// can be counted without anyone being followed. Practice isn't counted. If the phone can't store, it isn't counted.
const COUNT=(()=>{
  const K='trackmap-stats';let live=false;
  const read=()=>{try{return JSON.parse(localStorage.getItem(K))||{}}catch{return null}},
    keep=d=>{try{localStorage.setItem(K,JSON.stringify(d));return true}catch{return false}},
    // d.sent holds what has gone for the day, so a reload never counts twice
    once=(d,n,what)=>{if(d.day!==n){if(d.day>n)return false;d.day=n;d.sent=[];d.via=0;d.pole=0}if(d.sent.includes(what))return false;d.sent.push(what);return true},
    send=(e,n,d,x={})=>{const b=JSON.stringify({e,n,first:d.first??n,prev:d.prev??null,days:d.days||0,via:d.via||0,...x});
      try{navigator.sendBeacon('/stats',b)||fetch('/stats',{method:'POST',body:b,keepalive:true}).catch(()=>{})}catch{}},
    go=(what,n,f)=>{if(!live||n==null)return;const d=read();if(!d||d.off)return;if(once(d,n,what)){const x=f&&f(d);if(keep(d))send(what.split(' ')[0],n,d,x)}};
  return {
    // on: false while testing. n: today's daily number
    open(on,n){live=on;const m=/[?&]m\b/.test(location.search);
      if(m)try{history.replaceState(null,'',location.pathname+location.hash)}catch{}
      go('open',n,d=>{d.via=m?1:0})},
    // A stage's first clock has started. The day's first one also counts the player
    start(n,s){go('play',n,d=>{if(d.last!==n){d.prev=d.last??null;d.last=n;d.first??=n;d.days=(d.days||0)+1}});go('start '+s,n,()=>({s}))},
    // A stage's fifth answer. rules: the settings it was played with. rounds: [circuit, kind, ms, wrong answers, ran out, extra sectors shown]
    end(n,s,ms,through,rules,rounds){go('end '+s,n,d=>{if(s==2)d.pole=through?1:0;return {s,ms:Math.round(ms),ok:through?1:0,rules,r:rounds}})},
    share(n){go('share',n)},
    // The bonus round. type: its name, as the report shows it. step: offered, started, finished, hit (beat the target), up or down.
    // target: the time to beat, in seconds, with finished and hit. ms: the player's own time, with finished. Only a day's first vote counts.
    // Whether the player took pole that day goes with it
    bonus(n,type,step,target,ms){go(step=='up'||step=='down'?'vote':'bonus '+step,n,d=>({e:'bonus',t:type,step,ok:d.pole||0,target:target??null,ms:ms==null?null:Math.round(ms)}))},
    // A circuit's full story was opened. Once a day for each circuit
    story(n,name){go('story '+name,n,()=>({t:name}))},
    get off(){return !!read()?.off},
    set off(v){keep(v?{off:1}:{})}, // off also clears what the phone remembered
  };
})();
