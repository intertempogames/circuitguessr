// Takes the counts from the game and shows the private daily report. The game's own files never pass through here.
import {report,page,words} from './report.js';
const J=JSON.stringify,int=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b;
let ready;
const setup=db=>ready||=db.batch([
  db.prepare('CREATE TABLE IF NOT EXISTS ev(n INTEGER NOT NULL,e TEXT NOT NULL,s INTEGER,first INTEGER,prev INTEGER,days INTEGER,via INTEGER,ms INTEGER,ok INTEGER,rules TEXT,r TEXT,t TEXT,step TEXT)'),
  db.prepare('CREATE INDEX IF NOT EXISTS ev_n ON ev(e,n)')]).catch(e=>{ready=null;throw e});
// The number of today's daily in the UK
export const dayNo=(first,now=new Date())=>Math.round((Date.parse(new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/London'}).format(now))-Date.parse(first))/864e5);

// Only well-formed counts get in. Returns a row, or null
export function check(b,today){
  if(!b||!['open','play','start','end','share','bonus','story'].includes(b.e)||!int(b.n,0,99999)||Math.abs(b.n-today)>1)return null;
  if(!int(b.first,0,b.n)||!(b.prev===null||int(b.prev,b.first,b.n-1))||!int(b.days,0,b.n+1)||!int(b.via,0,1))return null;
  const row=[b.n,b.e,null,b.first,b.prev,b.days,b.via,null,null,null,null,null,null];
  if(b.e=='start'||b.e=='end'){if(!int(b.s,0,9))return null;row[2]=b.s}
  if(b.e=='end'){
    if(!int(b.ms,0,6e5)||!int(b.ok,0,1)||typeof b.rules!='string'||b.rules.length>120||!Array.isArray(b.r)||b.r.length!=5)return null;
    if(!b.r.every(x=>Array.isArray(x)&&(x.length==5||x.length==6&&int(x[5],0,2))&&typeof x[0]=='string'&&x[0].length<=40&&/^[a-z]{1,10}$/.test(x[1])&&int(x[2],0,12e4)&&int(x[3],0,3)&&int(x[4],0,1)))return null;
    row.splice(7,4,b.ms,b.ok,b.rules,J(b.r));
  }
  if(b.e=='bonus'){if(typeof b.t!='string'||!b.t||b.t.length>40||!['offered','started','finished','hit','up','down'].includes(b.step))return null;if(!int(b.ok,0,1))return null;row[8]=b.ok;
    const g=b.target??null,ms=b.ms??null;if(!(g===null||typeof g=='number'&&g>0&&g<=600)||!(ms===null||int(ms,0,6e5)))return null;
    row[7]=ms;row[9]=g===null?null:String(g);row[11]=b.t;row[12]=b.step}
  if(b.e=='story'){if(typeof b.t!='string'||!b.t||b.t.length>40)return null;row[11]=b.t}
  return row;
}
async function take(req,env,today){
  const from=req.headers.get('origin');if(from&&from!=new URL(req.url).origin)return;
  const t=await req.text();if(t.length>2000)return;
  let b;try{b=JSON.parse(t)}catch{return}
  const row=check(b,today);if(!row)return;
  await setup(env.DB);
  await env.DB.prepare('INSERT INTO ev VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)').bind(...row).run();
}
const hex=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))].map(x=>x.toString(16).padStart(2,'0')).join('');

export default {async fetch(req,env){
  const u=new URL(req.url),today=dayNo(env.FIRST);
  if(u.pathname=='/stats'&&req.method=='POST'){try{await take(req,env,today)}catch(e){console.error(e.message)}return new Response(null,{status:204})}
  // The report's address ends in a long random key. Only its fingerprint is in the settings, so the code can be public
  const m=/^\/stats\/([\w-]{20,60})(\.txt)?$/.exec(u.pathname);
  if(m&&req.method=='GET'&&await hex(m[1])==env.REPORT_KEY_HASH){
    await setup(env.DB);
    await env.DB.prepare('DELETE FROM ev WHERE n<?').bind(today-395).run(); // nothing is kept past 13 months
    const d=+u.searchParams.get('day'),day=u.searchParams.has('day')&&int(d,0,today)?d:Math.max(0,today-1);
    const x=await report(env.DB,day,env.FIRST,today);
    return new Response(m[2]?words(x):page(x),{headers:{'content-type':m[2]?'text/plain;charset=utf-8':'text/html;charset=utf-8','cache-control':'no-store','referrer-policy':'no-referrer','x-robots-tag':'noindex'}});
  }
  return new Response('Not found',{status:404});
}};
