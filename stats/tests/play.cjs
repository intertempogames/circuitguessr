// Plays the real game, with the hooks added, against a local copy of the Worker (npx wrangler dev), and reads the report back
const {chromium}=require('playwright'),assert=require('assert');
const [base,key]=process.argv.slice(2);
(async()=>{const b=await chromium.launch(),errs=[];
  const player=async()=>{const c=await b.newContext({viewport:{width:390,height:844},permissions:['clipboard-read','clipboard-write']}),p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));return p};
  // Taps names until each round ends
  const stage=async(p,reload)=>{for(let i=0;i<5;i++){
    await p.waitForFunction(()=>!document.querySelector('#play').hidden&&document.querySelector('#ready').hidden&&!document.querySelector('#picks').classList.contains('off')&&document.querySelector('#picks button'),null,{timeout:15000});
    if(reload&&i==0){await p.reload();await p.waitForFunction(()=>document.querySelector('#ready').hidden&&document.querySelector('#picks button'))}
    for(let k=0;k<4&&!await p.isVisible('#next');k++){const x=await p.$('#picks button:not([disabled])');if(x)await x.click({timeout:3000}).catch(()=>{});await p.waitForTimeout(150)}
    await p.waitForSelector('#next',{state:'visible'});if(reload&&i==4)await p.reload();await p.click('#next')}};
  const p=await player();await p.goto(base+'/?m');assert.equal(new URL(p.url()).search,'');
  await p.click('#go');await p.screenshot({path:'/tmp/intro.png'});await p.click('#start');await stage(p,true);
  await p.click('#share');await p.waitForTimeout(300);console.log(await p.evaluate(()=>navigator.clipboard.readText()));await p.reload();
  // A second player switches counting off after opening the page
  const q=await player();await q.goto(base);await q.click('#howto');await q.click('#countoff');assert((await q.textContent('#count')).includes('aren’t'));await q.click('#start');await q.click('#go');await stage(q);
  await p.waitForTimeout(500);
  const day=await p.evaluate(()=>+document.querySelector('#text').textContent.match(/#(\d+)/)?.[1]-1||0);
  const t=await (await fetch(`${base}/stats/${key}.txt?day=${day}`)).text();console.log(t,'errors',errs);
  assert(!errs.length);assert(/Players: 1 \(1 new/.test(t)&&/Shared their time: 1\. Came from a shared link: 1, 1 of them new/.test(t)&&/1 started Q1/.test(t));
  await b.close();console.log('OK')})().catch(e=>{console.error(e);process.exit(1)});
