// The Worker behind the game. Cloudflare serves everything in outline/ itself; only other addresses reach this code.
// Counts and the grid live in a Durable Object, which has its own small database. It's on the free plan and needs nothing set up by hand.
import {DurableObject} from 'cloudflare:workers';
import stats,{dayNo} from '../stats/worker.js';
import {grid} from './grid.js';

// The play counter was written for a D1 database. This gives it the same calls
const d1=sql=>{const bound=(q,a=[])=>({bind:(...b)=>bound(q,b),all:async()=>({results:sql.exec(q,...a).toArray()}),first:async()=>sql.exec(q,...a).toArray()[0]??null,run:async()=>{sql.exec(q,...a);return{success:true}}});
  return{prepare:q=>bound(q),batch:async l=>{const out=[];for(const s of l)out.push(await s.all());return out}}};

export class Store extends DurableObject{
  async fetch(req){const {pathname}=new URL(req.url),sql=this.ctx.storage.sql;
    if(pathname=='/grid')return grid(req,sql,dayNo(this.env.FIRST),f=>this.ctx.storage.transactionSync(f));
    return stats.fetch(req,{FIRST:this.env.FIRST,REPORT_KEY_HASH:this.env.REPORT_KEY_HASH,DB:d1(sql)})}
}
export default {async fetch(req,env){
  const {pathname}=new URL(req.url),to=pathname=='/grid'?'grid':/^\/stats(\/|$)/.test(pathname)?'stats':'';
  if(!to)return new Response('Not found',{status:404});
  return env.STORE.get(env.STORE.idFromName(to)).fetch(req);
}};
