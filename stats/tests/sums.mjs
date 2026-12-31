// Simulates players with the real count.js, stores them through the real worker.js, and checks the report against the truth
import {DatabaseSync} from 'node:sqlite';import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert';
import {createHash} from 'node:crypto';
import worker,{check,dayNo} from '../worker.js';import {report,page,words,range} from '../report.js';
const sq=new DatabaseSync(':memory:'),stmt=(sql,a=[])=>({bind:(...b)=>stmt(sql,b),run:async()=>sq.prepare(sql).run(...a),all:async()=>({results:sq.prepare(sql).all(...a)})}),
  DB={prepare:s=>stmt(s),batch:async l=>{for(const s of l)await s.run()}};
const DAYS=30,src=fs.readFileSync(new URL('../count.js',import.meta.url),'utf8');
let seed=5;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const KEY='test-key-test-key-test-key',env={DB,FIRST:'',REPORT_KEY_HASH:createHash('sha256').update(KEY).digest('hex')};
let sent=[];
function phone(){const m={};return url=>{const c={URLSearchParams,location:{search:url,pathname:'/',hash:''},history:{replaceState(){}},navigator:{sendBeacon:(u,b)=>sent.push(b)},localStorage:{getItem:k=>m[k]??null,setItem(k,v){m[k]=v}}};vm.createContext(c);return vm.runInContext(src+';COUNT',c)}}
const names=['Monza','Suzuka','Spa-Francorchamps','Silverstone','Monaco','Interlagos','Zandvoort','Sakhir','Hungaroring','Austin'],
  SET=(s,n)=>s==0?`42 s cutoff, laps 8 s, code a1`:s==1?(n<DAYS-9?'32 s cutoff':'25 s cutoff')+', laps 7, 5.5, 4, 5, 5 s, code b2':'32 s cutoff, zoom 8 s, code c3';
const truth=[],people=[];
for(let n=0;n<DAYS;n++){
  env.FIRST=new Date(Date.now()-n*864e5).toISOString().slice(0,10);
  const t={players:0,fresh:0,share:0,via:0,viaNew:0,st:[0,0,0],fin:[0,0,0],ok:[0,0,0],sec:0,more:0,hit:0,aim:0,times:[],story:0,T:'',b:{offered:0,started:0,finished:0,hit:0,up:0,down:0,upPole:0,downPole:0}};truth.push(t);
  for(let i=0;i<5+n/3;i++)people.push({open:phone(),keen:rnd()**1.7,skill:rnd(),on:[],born:n});
  for(const p of people){if(p.born<n&&rnd()>.03+p.keen*.75)continue;
    const via=rnd()<(p.born==n?.45:.05),c=p.open(via?'?m':'');c.open(true,n);if(via){t.via++;if(!p.on.length)t.viaNew++}
    if(p.born==n&&rnd()<.08)continue; // looked and left
    t.players++;if(!p.on.length)t.fresh++;p.on.push(n);
    for(let s=0;s<3;s++){c.start(n,s);p.open('').open(true,n);t.st[s]++;if(rnd()<.07)break; // a reload mid-stage changes nothing
      const r=[0,1,2,3,4].map(k=>{const a=Math.floor(rnd()*names.length);return [names[a],'usual',Math.round(1500+rnd()*6000),rnd()<a/14-p.skill/8?1:0,0]});
      const ms=r.reduce((a,x)=>a+x[2]+x[3]*5000,0),ok=rnd()<[.72,n<DAYS-9?.62:.45,.2][s]+p.skill*.15+(p.on.length>1?.08:-.05);
      if(s==2)r.forEach((x,k)=>{if(k%2){x[1]='sector';x[5]=rnd()<.3?1:0;t.sec++;t.more+=x[5]}else x[5]=0});c.end(n,s,ms,ok,SET(s,n),r);c.end(n,s,ms,ok,SET(s,n),r);t.fin[s]++;if(ok)t.ok[s]++;else if(s<2)break;
      if(s==2){const T=['Rotating circuits','Classic era circuits','UK club circuits','World circuits'][n%4],g=(k,again=k,a=[])=>{c.bonus(n,T,k,...a);c.bonus(n,T,again,...a);t.b[k]++;if(ok&&k=='up')t.b.upPole++;if(ok&&k=='down')t.b.downPole++};t.T=T;g('offered');if(rnd()<.8){g('started');if(rnd()<.9){{const aim=n<DAYS-9?20:16,ms=Math.round(9000+rnd()*22000);g('finished','finished',[aim,ms]);t.aim=aim;t.times.push(ms);if(ms<aim*1000){g('hit','hit',[aim]);t.hit++}}if(rnd()<.7)rnd()<[.8,.6,.35,.55][n%4]?g('up','down'):g('down','up')}}}}
    if(rnd()<.3){const s=names[Math.floor(rnd()**2*names.length)];c.story(n,s);c.story(n,s);t.story++}
    if(rnd()<.24){c.share(n);c.share(n);t.share++}}
  for(const b of sent)assert.equal((await worker.fetch(new Request('https://x.test/stats',{method:'POST',body:b,headers:{origin:'https://x.test'}}),env)).status,204);
  sent=[];
}
const rows=()=>sq.prepare('SELECT COUNT(*) c FROM ev').get().c,d=DAYS-1,x=await report(DB,d,env.FIRST,d),t=truth[d];
assert.deepEqual([x.now.players,x.now.fresh,x.share.today,x.open.via,x.open.viaNew],[t.players,t.fresh,t.share,t.via,t.viaNew]);
assert.deepEqual(x.funnel.map(f=>[f.started,f.finished,f.through]),[0,1,2].map(s=>[t.st[s],t.fin[s],t.ok[s]]));
const f=people.filter(p=>p.on.length),coh=(a,b)=>f.filter(p=>p.on[0]>=a&&p.on[0]<=b);
assert.deepEqual([x.next.fresh,x.next.back],[coh(d-7,d-1).length,coh(d-7,d-1).filter(p=>p.on.includes(p.on[0]+1)).length]);
assert.deepEqual([x.week2.fresh,x.week2.back],[coh(d-20,d-14).length,coh(d-20,d-14).filter(p=>p.on.some(n=>n>=p.on[0]+8&&n<=p.on[0]+14)).length]);
assert.equal(x.sets.filter(s=>s.s==1).length,2); // the cutoff change is kept apart
assert.equal(x.sets.reduce((a,s)=>a+(s.fresh?.c||0)+(s.again?.c||0),0),truth.slice(-28).reduce((a,t)=>a+t.fin.reduce((p,q)=>p+q),0));
const sum=(k,l)=>l.reduce((a,y)=>a+k(y),0),four=truth.slice(-28);
const day=x.bonus.find(y=>y.t==t.T);for(const y of x.aims){const l=four.filter(z=>z.T==y.t&&z.aim==y.target);assert.deepEqual([y.c,y.hit],[sum(z=>z.times.length,l),sum(z=>z.hit,l)]);
  const all=four.filter(z=>z.T==y.t).flatMap(z=>z.times).sort((a,b)=>a-b);assert.equal(y.third.ms,all[Math.floor((all.length+2)/3)-1])}
assert.equal(sum(y=>y.c,x.aims),sum(y=>y.b.finished,four));assert(new Set(x.aims.map(y=>y.t)).size<x.aims.length);
for(const k of ['offered','started','finished','up','down'])assert.equal(day?.[k+1]||0,t.b[k],k);
for(const T of new Set(four.map(y=>y.T).filter(Boolean)))for(const k in t.b)if(k!='hit')assert.equal(x.bonus.find(y=>y.t==T)[k],sum(y=>y.T==T?y.b[k]:0,four),T+k);
assert.deepEqual([sum(y=>y.today,x.stories),sum(y=>y.c,x.stories)],[t.story,sum(y=>y.story,four)]);
assert.deepEqual([sum(y=>y.c,x.more),sum(y=>y.used,x.more)],[sum(y=>y.sec,four),sum(y=>y.more,four)]);
assert.deepEqual(range(50,100),[40,60]);
// Bad input is dropped, and the report needs its key
const good={e:'play',n:5,first:5,prev:null,days:1,via:0};assert(check(good,5));
for(const bad of [null,{},{...good,e:'x'},{...good,n:9},{...good,first:6},{...good,prev:5},{...good,days:99},{...good,e:'end',s:0},{...good,e:'bonus',t:'X',step:'hit',ok:1,target:'<b>'},{...good,e:'story'},{...good,e:'bonus',t:'X',step:'maybe',ok:0},{...good,e:'bonus',t:'X',step:'up'},{...good,e:'bonus',t:'x'.repeat(41),step:'up'}])assert.equal(check(bad,5),null);
const n0=rows(),get=p=>worker.fetch(new Request('https://x.test'+p),env);
await worker.fetch(new Request('https://x.test/stats',{method:'POST',body:JSON.stringify({...good,n:d,first:d}),headers:{origin:'https://evil.test'}}),env);assert.equal(rows(),n0);
assert.equal((await get('/stats/wrong-key-wrong-key-wrong')).status,404);assert.equal((await get('/stats')).status,404);assert.equal((await get('/stats/'+KEY)).headers.get('cache-control'),'no-store');
assert.equal((await get('/stats/'+KEY)).status,200);assert((await (await get('/stats/'+KEY+'.txt')).text()).startsWith('TrackMap, '));
assert.equal(dayNo('2027-03-28',new Date('2027-03-28T23:30Z')),1); // UK midnight in summer time
// An empty first day still makes a page
const e=await report(DB,0,env.FIRST,0);assert(page(e).includes('Hardest')||page(e).includes('Circuits'));sq.exec('DELETE FROM ev');assert(page(await report(DB,0,env.FIRST,0)).includes('No results yet'));
if(process.argv[2]){x.today++;x.date=new Date(Date.parse('2027-02-08'));x.first='2027-01-10';fs.writeFileSync(process.argv[2]+'.html',page(x,'Example only: these numbers are made up'));fs.writeFileSync(process.argv[2]+'.txt',words(x))}
console.log('All sums match',t);
