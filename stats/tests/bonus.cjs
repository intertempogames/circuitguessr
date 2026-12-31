// Plays Q3, the bonus round, the vote and a circuit story in the real game, against a local copy of the Worker with an empty database.
// Q1 and Q2 are filled in beforehand. One player takes pole, beats the bonus target
// with the right answers learnt from the other, and votes up. The other just taps, misses both and votes down
const {chromium}=require('playwright'),assert=require('assert');
const [base,key]=process.argv.slice(2);
(async()=>{const b=await chromium.launch(),errs=[],sent=[];let tell;const right=[],learnt=new Promise(r=>tell=r);
  const run=async(pole)=>{const c=await b.newContext({viewport:{width:390,height:844},permissions:['clipboard-read','clipboard-write']}),p=await c.newPage();
    p.on('pageerror',e=>errs.push(e.message));p.on('request',r=>{if(r.url().endsWith('/stats')){const x=JSON.parse(r.postData());sent.push([pole?'pole':'none',x.e,x.s??x.step??x.t??'',x.t||'',x.ok??'',x.target??'',x.e=='bonus'?x.ms??'':''].join(' '))}});
    const day=await p.goto(base).then(()=>p.evaluate(()=>Math.round((Date.UTC(new Date().getFullYear(),new Date().getMonth(),new Date().getDate())-Date.UTC(2026,11,31))/864e5)));
    await p.evaluate(([day,pole])=>{const r={pts:0,ms:900,miss:0},f=n=>({res:Array(n).fill(r),cur:null});localStorage.setItem('trackmap-outline-6',JSON.stringify({day,q:[f(5),f(5),f(pole?4:0)]}));localStorage.setItem('trackmap-outline-intro',1)},[day,pole]);
    await p.reload();await p.click('#go');
    const play=async(n,names,note)=>{for(let i=0;i<n;i++){
      await p.waitForFunction(()=>!document.querySelector('#play').hidden&&document.querySelector('#ready').hidden&&!document.querySelector('#picks').classList.contains('off')&&document.querySelector('#picks button'),null,{timeout:15000});
      if(names)await p.click(`#picks button:has-text("${names[i]}")`);
      for(let k=0;k<5&&!await p.isVisible('#next');k++){const x=await p.$('#picks button:not([disabled])');if(x)await x.click({timeout:2000}).catch(()=>{});await p.waitForTimeout(120)}
      await p.waitForSelector('#next',{state:'visible'});if(note)right.push((await p.textContent('#done h2')).trim());await p.click('#next')}};
    await play(pole?1:5);await p.waitForSelector('#bgo');await p.reload();await p.waitForSelector('#bgo');await p.screenshot({path:`/tmp/end-${pole}.png`,fullPage:true});
    if(await p.isVisible('#best button')){await p.click('#best button');await p.waitForSelector('#story h1');await p.click('#story button')}else console.log('no story card');
    if(pole)await learnt;await p.click('#bgo');await play(3,pole?right:null,!pole);if(!pole){console.log(right);tell()}await p.reload();await p.waitForSelector('.votes button');
    await (await p.$$('.votes button'))[pole?0:1].click();await p.waitForTimeout(300);
    const again=await p.$$('.votes button:not([disabled])');if(again[0])await again[0].click().catch(()=>{});
    await p.reload();await p.waitForTimeout(400);await c.close();return day};
  const [day]=await Promise.all([run(true),run(false)]);
  console.log(sent.sort().join('\n'));
  const h=await (await fetch(`${base}/stats/${key}?day=${day}`)).text();
  assert.deepEqual(errs,[]);for(const [w,k] of [['pole','hit'],['none','hit']])assert.equal(sent.filter(x=>x.startsWith(w+' bonus '+k)).length,w=='pole'?1:0,w+k);
  assert(/<b>50%<\/b> of 2/.test(h.split('Target times')[1]));
  assert.equal(new Set(sent).size,sent.length,'sent twice');
  assert(h.includes('Took pole: 1 up, 0 down<br>No pole: 0 up, 1 down'));assert(/2 of 2<small>2 finished/.test(h));assert(h.includes('Circuit stories opened'));
  await b.close();console.log('OK')})().catch(e=>{console.error(e);process.exit(1)});
