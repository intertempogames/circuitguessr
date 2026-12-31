// The day's grid: who got furthest, then who was quickest. The phone sends each answer's time and penalties, never a total,
// so totals are worked out here and anything that couldn't have happened is turned away.
// RULE must match RULES in outline/index.html (server/tests/grid.mjs checks that it does)
export const RULE={penalty:[5,10],sector:5,timeUp:10,limit:30,cutoff:[42,25],rounds:5,sectors:[[],[],[1,3]],targets:[16,12,18,18],bonus:3},
  // Quicker than anyone could name the circuits: a whole stage, penalties included, in thousandths of a second
  LEAST={stage:[2500,3000,3000],bonus:1500},
  KEEP=30,   // days a result is kept
  IDLE=60,   // days until an unused nickname is free again
  TRY=1e5,   // day numbers from here on are the replays used for testing, on a grid of their own
  SHOW=100;
const int=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b;
// One answer, sent as [ms, wrong answers, extra sectors, ran out]. Gives its cost, or null if it's impossible
export function cost(a,sector){if(!Array.isArray(a)||a.length!=4)return null;const [ms,miss,more,out]=a;
  if(!int(ms,0,RULE.limit*1000)||!int(miss,0,3)||!int(more,0,sector?2:0)||!int(out,0,1)||out&&ms!=RULE.limit*1000)return null;
  let s=out?RULE.timeUp:0;for(let k=0;k<miss;k++)s+=RULE.penalty[k?1:0];return ms+(s+more*RULE.sector)*1000}
const sum=(l,n,sec=[])=>{if(!Array.isArray(l)||l.length!=n)return null;let t=0;for(let i=0;i<n;i++){const c=cost(l[i],sec.includes(i));if(c===null)return null;t+=c}return t};
// A day's stages, and the bonus round if there was one. Gives how far they got, their time there and whether they won the stopwatch
export function judge(q,b,day){if(!Array.isArray(q)||!int(q.length,1,3))return null;let ms=0;
  for(let s=0;s<q.length;s++){if(s&&ms>=RULE.cutoff[s-1]*1000)return null;ms=sum(q[s],RULE.rounds,RULE.sectors[s]);if(ms===null)return null;if(ms<LEAST.stage[s])return 'quick'}
  let gold=0;if(b!=null){if(q.length<3)return null;const t=sum(b,RULE.bonus);if(t===null)return null;if(t<LEAST.bonus)return 'quick';gold=t<RULE.targets[day%RULE.targets.length]*1000?1:0}
  return{s:q.length-1,ms,gold}}

const RUDE=/fuck|cunt|nigg|fagg|wank|rapist|\brape|paki\b|spastic|retard|hitler|nazi|kike|tranny|shit/i;
// Letters from any alphabet, numbers, spaces and a few marks. Look-alike number tricks are undone before checking for rude words
export function nickname(v){if(typeof v!='string')return null;const n=v.normalize('NFC').replace(/\s+/g,' ').trim();
  if([...n].length<2||[...n].length>14||!/^[\p{L}\p{N}][\p{L}\p{M}\p{N} ._'’-]*$/u.test(n)||!/[\p{L}\p{N}]{2}|[\p{L}]/u.test(n))return null;
  const plain=n.toLowerCase().replace(/[013457]/g,c=>({0:'o',1:'i',3:'e',4:'a',5:'s',7:'t'}[c]));
  return RUDE.test(plain)||RUDE.test(plain.replace(/[ ._'’-]/g,''))?'rude':n}
const fold=n=>n.toLowerCase().replace(/[ ._'’-]/g,'');
const hex=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))].map(x=>x.toString(16).padStart(2,'0')).join('');
const made=new WeakSet();
function setup(sql){if(made.has(sql))return;
  sql.exec('CREATE TABLE IF NOT EXISTS player(id TEXT PRIMARY KEY,nick TEXT NOT NULL,fold TEXT NOT NULL UNIQUE,seen INTEGER NOT NULL)');
  sql.exec('CREATE TABLE IF NOT EXISTS result(n INTEGER NOT NULL,id TEXT NOT NULL,s INTEGER NOT NULL,ms INTEGER NOT NULL,gold INTEGER NOT NULL,q TEXT NOT NULL,b TEXT,at INTEGER NOT NULL,PRIMARY KEY(n,id))');made.add(sql)}

// Only ever adds to a day's result: once a stage is in, it can't be sent again with a better time
export function record(sql,id,n,q,b,day){const r=judge(q,b,day);if(r===null)return 'bad';if(r==='quick')return 'quick';
  const old=sql.exec('SELECT q,b,at FROM result WHERE n=? AND id=?',n,id).toArray()[0],J=JSON.stringify;
  if(old){const was=JSON.parse(old.q);if(was.some((x,i)=>q[i]&&J(x)!=J(q[i]))||old.b&&b&&old.b!=J(b))return 'changed';
    if(q.length<was.length||q.length==was.length&&(old.b||!b))return ''}
  sql.exec('INSERT OR REPLACE INTO result VALUES(?,?,?,?,?,?,?,?)',n,id,r.s,r.ms,r.gold,J(q),b?J(b):null,old&&JSON.parse(old.q).length==q.length?old.at:Date.now());return ''}

export function table(sql,n,id){const of=sql.exec('SELECT COUNT(*) c FROM result WHERE n=?',n).toArray()[0].c,
    all=sql.exec('SELECT r.id,p.nick,r.s,r.ms,r.gold FROM result r JOIN player p ON p.id=r.id WHERE r.n=? ORDER BY r.s DESC,r.ms,r.at LIMIT 5000',n).toArray(),i=all.findIndex(x=>x.id===id),
    row=(x,k)=>({p:k+1,nick:x.nick,s:x.s,ms:x.ms,gold:x.gold,...(x.id===id?{me:1}:{})}),rows=all.slice(0,SHOW).map(row);
  if(i>=SHOW)rows.push(row(all[i],i));return{n,of,rows,place:i<0?null:i+1,pole:all[0]?.s==2?{ms:all[0].ms,nick:all[0].nick,...(i==0?{me:1}:{})}:null}}

// Everything goes through one address. {n}: just look. {n,key,q,b}: add a result. With nick: join, or change nickname. {key,leave}: delete everything held
export async function grid(req,sql,today,once){
  const say=(x,status=200)=>new Response(JSON.stringify(x),{status,headers:{'content-type':'application/json','cache-control':'no-store'}}),from=req.headers.get('origin');
  if(req.method!='POST'||from&&from!=new URL(req.url).origin)return say({error:'no'},403);
  const t=await req.text();if(t.length>3000)return say({error:'bad'},400);let b;try{b=JSON.parse(t)}catch{}if(!b||typeof b!='object')return say({error:'bad'},400);
  if(b.key!=null&&!(typeof b.key=='string'&&/^[0-9a-f]{32}$/.test(b.key)))return say({error:'bad'},400);
  const id=b.key?await hex(b.key):null;setup(sql);
  if(b.leave){if(!id)return say({error:'bad'},400);once(()=>{sql.exec('DELETE FROM result WHERE id=?',id);sql.exec('DELETE FROM player WHERE id=?',id)});return say({left:true})}
  const trying=b.n>=TRY,day=trying?b.n-TRY:b.n;if(!int(b.n,0,TRY+99999)||!trying&&Math.abs(b.n-today)>1)return say({error:'day'},400);
  return say(once(()=>{let note='';
    if(id){let me=sql.exec('SELECT nick FROM player WHERE id=?',id).toArray()[0];
      if(b.nick!=null){const nick=nickname(b.nick);if(!nick||nick=='rude')return{error:nick||'nick'};
        sql.exec('DELETE FROM player WHERE seen<?',today-IDLE);
        if(sql.exec('SELECT 1 FROM player WHERE fold=? AND id<>?',fold(nick),id).toArray().length)return{error:'taken'};
        if(!me&&sql.exec('SELECT COUNT(*) c FROM player').toArray()[0].c>=20000)return{error:'full'};
        sql.exec('INSERT INTO player VALUES(?,?,?,?) ON CONFLICT(id) DO UPDATE SET nick=excluded.nick,fold=excluded.fold,seen=excluded.seen',id,nick,fold(nick),today);me={nick}}
      if(me&&b.q!=null){note=record(sql,id,b.n,b.q,b.b,day);sql.exec('UPDATE player SET seen=? WHERE id=? AND seen<>?',today,id,today);
        sql.exec('DELETE FROM result WHERE n<? OR (n>=? AND at<?)',today-KEEP,TRY,Date.now()-2*864e5)}
      return{...table(sql,b.n,id),nick:me?.nick??null,...(note?{note}:{})}}
    return table(sql,b.n,null)}))}
