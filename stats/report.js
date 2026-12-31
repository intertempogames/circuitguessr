// Works out one day's report and writes it as a page and as a few plain lines
const FEW=20; // fewer results than this says "too early to judge"
const pc=(a,b)=>b?Math.round(100*a/b):null;
// The range the true share probably lies in (95%, Wilson)
export function range(a,b){if(!b)return null;const z=1.96,p=a/b,d=1+z*z/b,m=(p+z*z/(2*b))/d,w=z*Math.sqrt(p*(1-p)/b+z*z/(4*b*b))/d;return [Math.max(0,Math.round(100*(m-w))),Math.min(100,Math.round(100*(m+w)))]}

export async function report(db,day,first,today){
  const q=async(sql,...a)=>(await db.prepare(sql).bind(...a).all()).results,one=async(...a)=>(await q(...a))[0];
  const wk=day-6;
  const [days,open,share,funnel,next,week2,tune,medians,tracks,bonus,more,stories,aims,third]=await Promise.all([
    q("SELECT n,COUNT(*) players,SUM(days=1) fresh FROM ev WHERE e='play' AND n BETWEEN ? AND ? GROUP BY n",day-13,day),
    one("SELECT COUNT(*) all_,COALESCE(SUM(via),0) via,COALESCE(SUM(via=1 AND days=0),0) viaNew FROM ev WHERE e='open' AND n=?",day),
    one("SELECT COALESCE(SUM(n=?1),0) today,COUNT(*) week FROM ev WHERE e='share' AND n BETWEEN ?2 AND ?1",day,wk),
    q("SELECT s,SUM(e='start') started,SUM(e='end') finished,COALESCE(SUM(ok),0) through FROM ev WHERE e IN('start','end') AND n=? GROUP BY s ORDER BY s",day),
    // New players of the last seven full days who also played the day after
    one("SELECT COALESCE(SUM(days=1 AND n<?1),0) fresh,COALESCE(SUM(n=first+1 AND first>=?2),0) back FROM ev WHERE e='play' AND n BETWEEN ?2 AND ?1",day,day-7),
    // New players of 14 to 20 days ago who played at any point 8 to 14 days after their first day. prev makes each count once
    one("SELECT COALESCE(SUM(days=1 AND n<=?2),0) fresh,COALESCE(SUM(n BETWEEN first+8 AND first+14 AND prev<first+8),0) back FROM ev WHERE e='play' AND first BETWEEN ?1 AND ?2 AND n BETWEEN ?1 AND ?3",day-20,day-14,day),
    // Difficulty: four weeks, split by the settings in force, and by first daily or not
    q("SELECT s,rules,days=1 fresh,COUNT(*) c,SUM(ok) ok,MIN(n) a,MAX(n) b FROM ev WHERE e='end' AND n BETWEEN ? AND ? GROUP BY s,rules,fresh",day-27,day),
    q("SELECT s,rules,fresh,AVG(ms) ms FROM(SELECT s,rules,days=1 fresh,ms,ROW_NUMBER() OVER(PARTITION BY s,rules,days=1 ORDER BY ms) i,COUNT(*) OVER(PARTITION BY s,rules,days=1) c FROM ev WHERE e='end' AND n BETWEEN ? AND ?) WHERE i IN((c+1)/2,(c+2)/2) GROUP BY s,rules,fresh",day-27,day),
    q("SELECT json_extract(j.value,'$[0]') name,COUNT(*) c,SUM(json_extract(j.value,'$[3]')>0 OR json_extract(j.value,'$[4]')=1) bad,AVG(json_extract(j.value,'$[2]')) ms FROM ev,json_each(ev.r) j WHERE e='end' AND n BETWEEN ? AND ? GROUP BY name HAVING c>=10 ORDER BY 1.0*bad/c DESC,ms DESC",wk,day),
    q("SELECT t,"+['offered','started','finished','up','down'].map(s=>`SUM(step='${s}') ${s},SUM(step='${s}' AND n=?1) ${s}1`).join()+",SUM(step='up' AND ok=1) upPole,SUM(step='down' AND ok=1) downPole FROM ev WHERE e='bonus' AND n BETWEEN ?2 AND ?1 GROUP BY t ORDER BY 1.0*SUM(step='up')/MAX(1,SUM(step IN('up','down'))) DESC,t",day,day-27),
    // Single-sector rounds where another sector was asked for
    q("SELECT json_extract(j.value,'$[0]') name,COUNT(*) c,SUM(json_extract(j.value,'$[5]')>0) used FROM ev,json_each(ev.r) j WHERE e='end' AND n BETWEEN ? AND ? AND json_extract(j.value,'$[1]')='sector' AND json_array_length(j.value)=6 GROUP BY name ORDER BY 1.0*used/c DESC,c DESC",day-27,day),
    q("SELECT t name,COUNT(*) c,SUM(n=?1) today FROM ev WHERE e='story' AND n BETWEEN ?2 AND ?1 GROUP BY t ORDER BY c DESC,t",day,day-27),
    // Bonus targets, each one apart, and the time that a third of finishers beat
    q("SELECT t,rules target,SUM(step='finished') c,SUM(step='hit') hit,MIN(n) a,MAX(n) b FROM ev WHERE e='bonus' AND step IN('finished','hit') AND rules IS NOT NULL AND n BETWEEN ? AND ? GROUP BY t,rules ORDER BY t,b DESC,a DESC",day-27,day),
    q("SELECT t,c,ms FROM(SELECT t,ms,ROW_NUMBER() OVER(PARTITION BY t ORDER BY ms) i,COUNT(*) OVER(PARTITION BY t) c FROM ev WHERE e='bonus' AND step='finished' AND ms IS NOT NULL AND n BETWEEN ? AND ?) WHERE i=(c+2)/3",day-27,day),
  ]);
  const at=n=>days.find(d=>d.n==n)||{players:0,fresh:0},sets=[];
  for(const t of tune){let g=sets.find(x=>x.s==t.s&&x.rules==t.rules);if(!g)sets.push(g={s:t.s,rules:t.rules,a:t.a,b:t.b});
    g.a=Math.min(g.a,t.a);g.b=Math.max(g.b,t.b);g[t.fresh?'fresh':'again']={c:t.c,ok:t.ok,ms:medians.find(m=>m.s==t.s&&m.rules==t.rules&&m.fresh==t.fresh)?.ms}}
  sets.sort((x,y)=>x.s-y.s||y.b-x.b||y.a-x.a);
  return {day,today,date:new Date(Date.parse(first)+day*864e5),first,now:at(day),before:at(day-1),
    days:Array.from({length:14},(_,i)=>({...at(day-13+i),n:day-13+i})).filter(d=>d.n>=0),
    open,share,funnel:[0,1,2].map(s=>funnel.find(f=>f.s==s)||{s,started:0,finished:0,through:0}),next,week2,sets,tracks,bonus,more,stories,aims:aims.map(a=>({...a,third:third.find(y=>y.t==a.t)}))};
}
const date=(d,o={weekday:'long',day:'numeric',month:'long'})=>d.toLocaleDateString('en-GB',{...o,timeZone:'UTC'}),many=(n,w)=>`${n.toLocaleString('en-GB')} ${w}${n==1?'':'s'}`,sec=ms=>ms==null?'–':(ms/1000).toFixed(1)+' s',
  back=x=>x.fresh?`${x.back} of ${x.fresh} (${pc(x.back,x.fresh)}%)`:'nobody to count yet';

// The morning message
export function words(x){
  const f=x.funnel,L=[`TrackMap, ${date(x.date)}`,''];
  L.push(`Players: ${x.now.players} (${x.now.fresh} new, ${x.now.players-x.now.fresh} returning), ${versus(x)}.`);
  L.push(`Back the next day, new players of the last week: ${back(x.next)}.`,`Still playing in their second week: ${back(x.week2)}.`);
  L.push(`Shared their time: ${x.share.today}. Came from a shared link: ${x.open.via}, ${x.open.viaNew} of them new.`);
  L.push(`Progress: ${f[0].started} started Q1, ${f[0].through} beat it, ${f[1].through} beat Q2, ${f[2].through} took pole.`);
  const t=x.tracks[0];if(t)L.push(`Hardest circuit this week: ${t.name}, missed first time by ${pc(t.bad,t.c)}%.`);
  const b=x.bonus.filter(y=>y.offered1||y.up1||y.down1);if(b.length)L.push(`Bonus round: ${b.reduce((a,y)=>a+y.started1,0)} of ${b.reduce((a,y)=>a+y.offered1,0)} played it. Votes: ${b.filter(y=>y.up1||y.down1).map(y=>`${y.t} ${y.up1} up, ${y.down1} down`).join('; ')||'none'}.`);
  return L.join('\n')+'\n';
}
const versus=x=>{const d=x.now.players-x.before.players;return !x.day?'the first day':d?`${Math.abs(d)} ${d>0?'more':'fewer'} than the day before`:'the same as the day before'},
  esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
export function page(x,note=''){
  const max=Math.max(1,...x.days.map(d=>d.players)),f=x.funnel,short=n=>date(new Date(Date.parse(x.first)+n*864e5),{day:'numeric',month:'short'});
  const tile=(v,l,s='')=>`<div class="tile"><b>${v}</b><span>${l}</span>${s?`<small>${s}</small>`:''}</div>`;
  const steps=[['Started Q1',f[0].started],['Finished Q1',f[0].finished],['Beat the Q1 cutoff',f[0].through],['Started Q2',f[1].started],['Finished Q2',f[1].finished],['Beat the Q2 cutoff',f[1].through],['Started Q3',f[2].started],['Finished Q3',f[2].finished],['Took pole',f[2].through]],top=Math.max(1,f[0].started);
  const cell=g=>{if(!g)return '<td>–</td>';const r=range(g.ok,g.c);return `<td><b>${pc(g.ok,g.c)}%</b> of ${g.c}<small>${g.c<FEW?'Too early to judge':`Likely ${r[0]} to ${r[1]}%`}<br>Typical time ${sec(g.ms)}</small></td>`};
  const hard=x.tracks.slice(0,5),easy=x.tracks.slice(5).slice(-5).reverse(),list=a=>`<table><tr><th>Circuit</th><th>Missed first time</th><th>Average answer</th></tr>${a.map(t=>`<tr><td>${esc(t.name)}</td><td><b>${pc(t.bad,t.c)}%</b> of ${t.c}</td><td>${sec(t.ms)}</td></tr>`).join('')}</table>`;
  return `<!DOCTYPE html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>TrackMap daily report</title><style>
:root{color-scheme:dark;--bg:#15131c;--card:#24212f;--line:#3a3548;--pur:#b975ff;--ink:#faf8ff;--mute:#bdb8cc}*{box-sizing:border-box;margin:0}
body{background:var(--bg);color:var(--ink);font:16px/1.4 Archivo,system-ui,Arial,sans-serif;padding:20px 16px 40px}main{max-width:640px;margin:auto;display:grid;gap:14px}
h1{font-size:26px;line-height:1.15}h2{font-size:19px;margin-bottom:4px}p,small,th,.k{color:var(--mute)}nav{display:flex;gap:16px}a{color:var(--ink);padding:8px 0}
.note{background:var(--ink);color:var(--bg);border-radius:6px;padding:10px 14px;font-weight:700}
.tiles{display:grid;grid-template-columns:1fr 1fr;gap:10px}.tile,section{background:var(--card);border-radius:6px;padding:14px}.tile b{display:block;font-size:32px;line-height:1.1}.tile span{display:block}small{display:block;font-size:14px}
.cols{display:flex;gap:4px;height:120px;align-items:flex-end;margin-top:14px;border-bottom:1px solid var(--line)}.cols div{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%}.cols i{display:block;width:100%;max-width:24px;background:var(--pur);border-radius:4px 4px 0 0}.cols em{font-style:normal;font-size:14px}.ends{display:flex;justify-content:space-between;font-size:14px;color:var(--mute);margin-top:4px}
.bar{display:grid;grid-template-columns:140px 1fr;gap:10px;align-items:center;margin-top:8px;font-size:15px}.bar div{display:flex;align-items:center;gap:8px}.bar i{display:block;height:16px;background:var(--pur);border-radius:0 4px 4px 0}.gap{margin-top:16px}
table{width:100%;border-collapse:collapse;font-size:15px;margin-top:8px}th{text-align:left;font-weight:500;font-size:14px}td,th{padding:7px 8px 7px 0;border-top:1px solid var(--line);vertical-align:top}tr:first-child th,.in td{border-top:0;width:50%}h3{font-size:16px;margin-top:14px}
</style></head><body><main>${note?`<p class="note">${esc(note)}</p>`:''}<header><h1>${date(x.date)}</h1><p>TrackMap daily ${x.day+1}${x.day==x.today?', still being played':''}</p><nav>${x.day?`<a href="?day=${x.day-1}">Day before</a>`:''}${x.day<x.today?`<a href="?day=${x.day+1}">Day after</a>`:''}</nav></header>
<div class="tiles">${tile(x.now.players,x.now.players==1?'player':'players',versus(x).replace(/^./,c=>c.toUpperCase()))}${tile(x.now.players-x.now.fresh,'had played before',`${x.now.fresh} new`)}${tile(x.share.today,'shared their time',`${x.share.week} in the last 7 days`)}${tile(x.open.via,'came from a shared link',`${x.open.viaNew} of them new`)}</div>
<section><h2>Players each day</h2><div class="cols">${x.days.map((d,i)=>`<div title="${short(d.n)}: ${many(d.players,'player')}, ${d.fresh} new">${i==x.days.length-1||d.players==max&&d==x.days.find(y=>y.players==max)?`<em>${d.players}</em>`:''}<i style="height:${d.players/max*80}%"></i></div>`).join('')}</div><div class="ends"><span>${short(x.days[0].n)}</span><span>${short(x.day)}</span></div></section>
<section><h2>Do they come back?</h2><table><tr><td>Played again the next day<small>New players of the last 7 days</small></td><td><b>${back(x.next)}</b></td></tr><tr><td>Still playing in their second week<small>New players from 14 to 20 days ago</small></td><td><b>${back(x.week2)}</b></td></tr></table></section>
<section><h2>How far they got</h2>${steps.map(([l,v],i)=>`<div class="bar ${i&&i%3==0?'gap':''}"><span>${l}</span><div><i style="width:${v/top*82}%"></i>${v}</div></div>`).join('')}</section>
<section><h2>Are the cutoffs right?</h2><p>The share who beat each one, over the last 4 weeks. A new row starts whenever the cutoff or a speed changes.</p>${[0,1,2].map(s=>{const g=x.sets.filter(y=>y.s==s);return g.length?`<h3>Q${s+1}</h3><table><tr><th>First daily</th><th>Played before</th></tr>${g.slice(0,4).map(y=>`<tr><td colspan="2">${esc(y.rules)}<small>${short(y.a)} to ${short(y.b)}</small></td></tr><tr class="in">${cell(y.fresh)}${cell(y.again)}</tr>`).join('')}</table>`:''}).join('')||'<p>No results yet.</p>'}</section>
<section><h2>Circuits this week</h2>${hard.length?`<h3>Hardest</h3>${list(hard)}${easy.length?`<h3>Easiest</h3>${list(easy)}`:''}`:'<p>Shown once a circuit has 10 answers.</p>'}</section>
${x.bonus.length?`<section><h2>Bonus rounds</h2><p>The last 4 weeks. For anyone who reaches Q3.</p><table><tr><th style="width:34%">Type</th><th style="width:26%">Played</th><th>Thumbs up</th></tr>${x.bonus.map(y=>{const v=y.up+y.down,r=range(y.up,v);return `<tr><td>${esc(y.t)}</td><td>${y.started} of ${y.offered}<small>${y.finished} finished</small></td><td>${v?`<b>${pc(y.up,v)}%</b> of ${v}<small>${v<FEW?'Too early to judge':`Likely ${r[0]} to ${r[1]}%`}<br>Took pole: ${y.upPole} up, ${y.downPole} down<br>No pole: ${y.up-y.upPole} up, ${y.down-y.downPole} down</small>`:'No votes yet'}</td></tr>`}).join('')}</table>${x.aims.length?`<h3>Target times</h3><p>The aim is about one in three finishers.</p><table><tr><th style="width:34%">Type</th><th style="width:26%">Target</th><th>Beat it</th></tr>${x.aims.map((y,i)=>{const r=range(y.hit,y.c),w=y.third;return `<tr><td>${esc(y.t)}</td><td>${esc(y.target)} s<small>${short(y.a)} to ${short(y.b)}</small></td><td><b>${pc(y.hit,y.c)??0}%</b> of ${y.c}<small>${y.c<FEW?'Too early to judge':`Likely ${r[0]} to ${r[1]}%`}${w&&w.c>=FEW&&x.aims[i-1]?.t!=y.t?`<br>A third finish within ${sec(w.ms)}`:''}</small></td></tr>`}).join('')}</table>`:''}</section>`:''}
${x.more.length?`<section><h2>Asked for another sector</h2><p>Single-sector rounds, last 4 weeks.</p><table><tr><th>Circuit</th><th>Asked</th></tr>${x.more.slice(0,10).map(y=>`<tr><td>${esc(y.name)}</td><td><b>${pc(y.used,y.c)}%</b> of ${y.c}${y.c<FEW?'<small>Too early to judge</small>':''}</td></tr>`).join('')}</table></section>`:''}
${x.stories.length?`<section><h2>Circuit stories opened</h2><p>${x.stories.reduce((a,y)=>a+y.today,0)} on this day, ${x.stories.reduce((a,y)=>a+y.c,0)} in the last 4 weeks. Each circuit counts once a day per player.</p><table><tr><th>Circuit</th><th>Opened, 4 weeks</th></tr>${x.stories.slice(0,10).map(y=>`<tr><td>${esc(y.name)}</td><td><b>${y.c}</b></td></tr>`).join('')}</table></section>`:''}
<p class="k">Counts are totals, with no names or player IDs. One person on two devices counts as two players, and anyone who switches counting off isn’t here.</p></main></body></html>`;
}
