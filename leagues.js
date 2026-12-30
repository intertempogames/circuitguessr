// Leagues, nicknames and the private "save my progress" link.
// Talks to the database in supabase/schema.sql when config.js has its address. Without one, it runs a made-up sample league.
const League=(()=>{
  const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
  const live=!!(CONFIG.url&&CONFIG.key);
  let me=get('tm-me',{}),list=get('tm-leagues',[]);
  const secret=()=>{if(!me.secret){me.secret=[...crypto.getRandomValues(new Uint8Array(16))].map(b=>b.toString(16).padStart(2,'0')).join('');set('tm-me',me)}return me.secret};
  const SAY={nick_taken:'Someone in the league already has that nickname. Try another.',nick_empty:'Type a nickname first.',name_empty:'Give your league a name first.',no_league:'That league isn’t there any more. Ask your mate for a new link.',league_full:'That league is full.',too_many_leagues:'You’re in ten leagues, which is the most you can join.'};
  async function call(fn,args){
    let r;try{r=await fetch(CONFIG.url.replace(/\/$/,'')+'/rest/v1/rpc/'+fn,{method:'POST',headers:{apikey:CONFIG.key,'Content-Type':'application/json'},body:JSON.stringify(args)})}
    catch(e){throw Error('Can’t reach the leagues. Check your signal and try again.')}
    const t=await r.text(),j=t?JSON.parse(t):null;
    if(!r.ok)throw Error(SAY[j?.message]||'That didn’t work. Try again in a minute.');
    return j}
  const setNick=n=>{me.nick=n;set('tm-me',me)};
  // Days are {date:{p:[five rounds out of 100],c:corner or null}}
  const api={
    live,
    get nick(){return me.nick||''},get joined(){return live&&!!me.on},get list(){return live?list:[sample()]},days:()=>({}),today:'',
    async sync(){if(!api.joined)return;await call('tm_sync',{p_secret:secret(),p_nick:me.nick,p_days:api.days()});list=await call('tm_mine',{p_secret:secret()});set('tm-leagues',list)},
    async create(nick,name){const c=await call('tm_create',{p_secret:secret(),p_nick:nick,p_name:name});me.on=true;setNick(nick);await api.sync();return c},
    peek:code=>call('tm_peek',{p_code:code}),
    async join(nick,code){const c=await call('tm_join',{p_secret:secret(),p_nick:nick,p_code:code});me.on=true;setNick(nick);await api.sync();return c},
    async leave(code){await call('tm_leave',{p_secret:secret(),p_code:code});await api.sync()},
    async rename(nick){if(api.joined)await call('tm_sync',{p_secret:secret(),p_nick:nick,p_days:{}});setNick(nick);if(api.joined)await api.sync()},
    async save(data){await call('tm_save',{p_secret:secret(),p_nick:me.nick||'Player',p_data:data});me.on=true;me.saved=true;set('tm-me',me);return'#me='+secret()},
    get saved(){return!!me.saved},
    async load(s){const r=await call('tm_load',{p_secret:s});if(r){me={secret:s,nick:r.nick,on:true,saved:true};set('tm-me',me);try{await api.sync()}catch(e){}}return r},
    async wipe(){if(live&&me.secret)await call('tm_delete',{p_secret:me.secret});me={};list=[];for(const k of Object.keys(localStorage))if(/^(tm-|ttt-)/.test(k))localStorage.removeItem(k)},
    // The table: [{pos,nick,me,score,played}], best first. view is 'week' (best five days of seven), 'today' or 'corner'
    table(l,view){
      const rows=l.players.map(p=>{const d=Object.entries(p.days),v=view==='today'?d.filter(([k])=>k===api.today).map(([,x])=>x.s):view==='corner'?d.map(([,x])=>x.c).filter(c=>c!=null):d.map(([,x])=>x.s).sort((a,b)=>b-a).slice(0,5);
        return{nick:p.nick,me:p.me,played:v.length,score:v.reduce((a,b)=>a+b,0)}}).sort((a,b)=>b.score-a.score||b.played-a.played);
      rows.forEach((r,i)=>r.pos=i&&rows[i-1].score===r.score?rows[i-1].pos:i+1);return rows},
  };
  // Made-up mates, with scores that stay the same all day
  function sample(){
    const mon=new Date(Date.parse(api.today));mon.setUTCDate(mon.getUTCDate()-(mon.getUTCDay()+6)%7);
    const dates=[];for(let t=+mon;t<=Date.parse(api.today);t+=864e5)dates.push(new Date(t).toISOString().slice(0,10));
    const roll=(s,a,b)=>{let h=7;for(const c of s)h=Math.imul(h^c.charCodeAt(0),2654435761)>>>0;h=(h^h>>>15)>>>0;return a+h%(b-a)};
    const mates=[['Priya',620,860],['Tom K',480,800],['Jules',400,760],['Big Dave',250,650]].map(([nick,a,b])=>({nick,me:false,days:Object.fromEntries(dates.map(d=>[d,{s:roll(nick+d,a,b),c:roll(d+nick,10,95)}]))}));
    const mine=Object.fromEntries(Object.entries(api.days()).filter(([d])=>dates.includes(d)).map(([d,x])=>[d,{s:x.p[0]+x.p[1]+2*x.p[2]+3*x.p[3]+3*x.p[4],c:x.c}]));
    return{code:'',name:'Sample league',sample:true,players:[...mates,{nick:me.nick||'You',me:true,days:mine}]}}
  return api})();
