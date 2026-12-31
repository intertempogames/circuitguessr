// node server/tests/grid.mjs : checks the grid's rules without a server. With an address, plays it over the network too
import fs from 'fs';import {RULE,judge,nickname,cost} from '../grid.js';
let bad=0;const is=(n,a,b)=>{const ok=JSON.stringify(a)===JSON.stringify(b);if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(a))};
const html=fs.readFileSync(new URL('../../outline/index.html',import.meta.url),'utf8'),R=new Function('location',html.slice(html.indexOf('const RULES={'),html.indexOf('\n};',html.indexOf('const RULES={'))+3)+';return RULES')({origin:'',hash:''});
is('same rules as the game',[R.penalty,R.sector,R.timeUp,R.limit,R.stages.slice(0,2).map(s=>s.cutoff),R.stages.map(s=>s.rounds.flatMap((k,i)=>k=='sector'?[i]:[])),R.bonus.themes.map(t=>t.target),R.perStage],[RULE.penalty,RULE.sector,RULE.timeUp,RULE.limit,RULE.cutoff,RULE.sectors,RULE.targets,false]);
is('same first day',R.first,/"FIRST": "([\d-]+)"/.exec(fs.readFileSync(new URL('../../wrangler.jsonc',import.meta.url),'utf8'))[1]);
const a=(ms,m=0,e=0,o=0)=>[ms,m,e,o],five=(ms,...x)=>Array.from({length:5},()=>a(ms,...x));
is('penalties',[cost(a(2000,1)),cost(a(2000,2)),cost(a(30000,0,0,1)),cost(a(2000,1,2),true)],[7000,17000,40000,17000]);
is('Q1 only',judge([five(4000)],null,0),{s:0,ms:20000,gold:0});is('through to Q3',judge([five(4000),five(3000),five(5000)],null,0),{s:2,ms:25000,gold:0});
is('gold',judge([five(4000),five(3000),five(5000)],[a(4000),a(4000),a(4000)],0).gold,1);is('no gold on a harder target',judge([five(4000),five(3000),five(5000)],[a(4000),a(4000),a(4000)],1).gold,0);
is('Q2 without beating Q1',judge([five(9000),five(3000)],null,0),null);is('Q3 without beating Q2',judge([five(4000),five(5000),five(4000)],null,0),null);
is('bonus without Q3',judge([five(4000)],[a(4000),a(4000),a(4000)],0),null);is('instant answers',judge([five(100)],null,0),'quick');is('too quick a stage',judge([five(499)],null,0),'quick');
is('extra sector where there is none',judge([five(4000,0,1)],null,0),null);is('ran out, but early',judge([five(4000,0,0,1)],null,0),null);is('four answers',judge([five(4000).slice(1)],null,0),null);is('minus time',cost(a(-5000)),null);
is('nicknames',['AB','  Big   Dave ','Zoë','x','<b>hi</b>','a'.repeat(15),'F u c k','5h1t','Scunthorpe','...'].map(nickname),['AB','Big Dave','Zoë',null,null,null,'rude','rude','rude',null]);
if(process.argv[2]){const u=process.argv[2]+'/grid',post=async(b,h={})=>{const r=await fetch(u,{method:'POST',body:JSON.stringify(b),headers:h});return{code:r.status,...await r.json()}},key=c=>c.repeat(32),n=1e5+500+Math.floor(Math.random()*9e4),q3=ms=>[five(4000),five(3000),five(ms)];
  is('empty grid',(await post({n})).of,0);const nm=Math.random().toString(36).slice(2,8);
  const A=await post({n,key:key('a'),nick:nm+' one',q:q3(6000)});is('first is on pole',[A.place,A.of,A.pole.me],[1,1,1]);
  const B=await post({n,key:key('b'),nick:nm+' two',q:q3(5000),b:[a(3000),a(3000),a(3000)]});is('quicker takes pole',[B.place,B.pole.ms,B.rows.map(r=>r.gold)],[1,25000,[1,0]]);
  const C=await post({n,key:key('c'),nick:nm+' three',q:[five(1000)]});is('Q1 is behind Q3 however quick',[C.place,C.of],[3,3]);
  is('name taken, in any spelling',(await post({n,key:key('d'),nick:nm.toUpperCase()+'-one',q:q3(5000)})).error,'taken');
  is('cannot improve a sent stage',(({note,place})=>[note,place])(await post({n,key:key('a'),q:q3(4000)})),['changed',2]);
  is('can go further',(await post({n,key:key('c'),q:[five(1000),five(2000)]})).rows[2].s,1);is('too quick is refused',(await post({n,key:key('c'),q:[five(1000),five(2000),five(400)]})).note,'quick');
  is('a stranger only looks',(({place,of,nick})=>[place,of,nick])(await post({n,key:key('e'),q:q3(5000)})),[null,3,null]);
  is('other sites refused',(await post({n},{origin:'https://example.com'})).code,403);is('a far-off day',(await post({n:400})).error,'day');is('nonsense',(await post([1])).code,400);
  for(const c of 'abc')await post({key:key(c),leave:true});is('leaving deletes everything',(await post({n})).of,0)}
process.exit(bad?1:0);
