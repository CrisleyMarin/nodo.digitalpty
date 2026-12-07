// Graba la landing en tamaño computadora (1440x810) con un cursor visible.
const { chromium } = require('playwright'); const fs=require('fs');
(async()=>{
 const b=await chromium.launch();
 const ctx=await b.newContext({viewport:{width:1440,height:810},deviceScaleFactor:1});
 const p=await ctx.newPage();
 ctx.on('page',np=>{if(np!==p) np.close().catch(()=>{})});
 await p.goto('file:///home/user/nodo.digitalpty/ejemplos/hamburguesas/index.html');
 await p.waitForLoadState('load'); await p.evaluate(()=>document.fonts.ready); await p.waitForTimeout(500);
 await p.evaluate(()=>{
  const st=document.createElement('style');st.textContent='*{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}html{scroll-behavior:auto!important}.zoom{background:rgba(20,12,8,.9)!important}.z-box{background:rgba(34,21,14,.97)!important}.drawer{background:rgba(34,21,14,.97)!important}.done{background:rgba(20,12,8,.93)!important}header.scrolled{background:rgba(26,15,10,.9)!important}*{cursor:none!important}';document.head.appendChild(st);
  const c=document.createElement('div');c.id='cur';c.style.cssText='position:fixed;z-index:99999;left:-50px;top:-50px;width:30px;height:30px;pointer-events:none;transition:transform .1s;transform-origin:4px 3px';
  c.innerHTML='<svg width="30" height="30" viewBox="0 0 24 24"><path d="M4 2l15 11-6.5 1.2L16 21l-3 1.4-3.6-7L4 19z" fill="#fff" stroke="#111" stroke-width="1.4" stroke-linejoin="round"/></svg>';
  document.body.appendChild(c);
  addEventListener('pointermove',e=>{c.style.left=e.clientX-4+'px';c.style.top=e.clientY-3+'px'},true);
  addEventListener('pointerdown',e=>{c.style.transform='scale(.8)';const r=document.createElement('div');r.style.cssText=`position:fixed;z-index:99998;left:${e.clientX-22}px;top:${e.clientY-22}px;width:44px;height:44px;border-radius:50%;border:3px solid #FFB320;pointer-events:none;transition:transform .45s,opacity .45s;opacity:1`;document.body.appendChild(r);requestAnimationFrame(()=>{r.style.transform='scale(1.6)';r.style.opacity='0'});setTimeout(()=>r.remove(),500)},true);
  addEventListener('pointerup',()=>{c.style.transform=''},true);
  scrollTo(0,0); localStorage.clear();
  const i=document.querySelector('.hero-burger img');i.style.animation='none';void i.offsetWidth;i.style.animation='';
 });
 const cdp=await ctx.newCDPSession(p); const frames=[];
 cdp.on('Page.screencastFrame',async f=>{frames.push({t:f.metadata.timestamp,i:frames.length});fs.writeFileSync(`frames/${String(frames.length-1).padStart(5,'0')}.jpg`,Buffer.from(f.data,'base64'));cdp.send('Page.screencastFrameAck',{sessionId:f.sessionId}).catch(()=>{});});
 await cdp.send('Page.startScreencast',{format:'jpeg',quality:90,maxWidth:1440,maxHeight:810,everyNthFrame:1});
 const T0=Date.now(); const at=async s=>{console.log('at',s,((Date.now()-T0)/1000).toFixed(2));const w=T0+s*1000-Date.now(); if(w>0) await p.waitForTimeout(w);};
 const smooth=(y1expr,dur)=>p.evaluate(([e,dur])=>new Promise(r=>{const y0=scrollY,y1=y0+eval(e),t0=performance.now();const f=t=>{const k=Math.min((t-t0)/dur,1),q=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;scrollTo(0,y0+(y1-y0)*q);k<1?requestAnimationFrame(f):r()};requestAnimationFrame(f)}),[y1expr,dur]);
 const box=async sel=>p.evaluate(s=>{const r=document.querySelector(s).getBoundingClientRect();return {x:r.x,y:r.y,width:r.width,height:r.height}},sel);
 const stable=async sel=>{let a=await box(sel);for(let i=0;i<20;i++){await p.waitForTimeout(35);const c=await box(sel);if(Math.abs(a.x-c.x)<1&&Math.abs(a.y-c.y)<1)return c;a=c;}return a;};
 const click=async (x,y)=>{await p.mouse.move(x,y,{steps:14});await p.waitForTimeout(90);await p.mouse.down();await p.waitForTimeout(90);await p.mouse.up();};
 const clickSel=async sel=>{const bb=await stable(sel);await click(bb.x+bb.width/2,bb.y+bb.height/2);};
 const drag=async (x,y,dx,ms)=>{await p.mouse.move(x,y,{steps:8});await p.mouse.down();const n=14;for(let i=1;i<=n;i++){await p.mouse.move(x+dx*i/n,y);await p.waitForTimeout(ms/n);}await p.mouse.up();};

 await p.mouse.move(1100,700);
 await at(2.3); await smooth("document.querySelector('#menu .sec-head').getBoundingClientRect().top-80",900);
 await at(3.3); { const w=await box('#wheel'); await p.mouse.move(w.x+w.width/2+220,w.y+300,{steps:15});
 await at(3.6); await drag(w.x+w.width/2+220,w.y+300,-380,380);
 await at(4.6); await drag(w.x+w.width/2+220,w.y+300,-380,380); }
 await at(5.8); await clickSel('.w-item.active');
 await at(7.2); { const bb=await stable('#zPhoto'); await click(bb.x+bb.width*.5,bb.y+bb.height*.55); await p.mouse.move(bb.x+bb.width*.3,bb.y+bb.height*.42,{steps:14}); await p.mouse.move(bb.x+bb.width*.68,bb.y+bb.height*.62,{steps:16}); }
 await at(8.5); { const bb=await box('#zPhoto'); await click(bb.x+bb.width*.68,bb.y+bb.height*.62); }
 await at(9.0); await clickSel('#zAdd');
 await at(9.6); await clickSel('#zClose');
 await at(10.0); await smooth("document.querySelector('#arma .b-grid').getBoundingClientRect().top-70",700);
 let tt=10.9; for (const k of ['cheese','bacon','lettuce','patty']) { await at(tt); await clickSel(`.ing[data-k="${k}"]`); tt+=0.42; }
 await at(12.7); await clickSel('#bAdd');
 await at(13.3); await clickSel('#cartBtn');
 await at(13.9); await clickSel('#fName'); await p.keyboard.type('Ana',{delay:70});
 await at(14.4); await clickSel('#fAddr'); await p.keyboard.type('Obarrio, Calle 50',{delay:35});
 await at(15.3); console.log('TOTAL', await p.textContent('#tTotal'), await p.evaluate(()=>[...document.querySelectorAll('.item')].map(x=>x.innerText.replace(/\s+/g,' ')).join(' || ')), await p.inputValue('#fName')); await clickSel('#checkout');
 await at(17.8);
 await cdp.send('Page.stopScreencast');
 fs.writeFileSync('frames.json',JSON.stringify(frames));
 console.log('frames',frames.length,'dur',(frames.at(-1).t-frames[0].t).toFixed(2));
 await b.close();})();
