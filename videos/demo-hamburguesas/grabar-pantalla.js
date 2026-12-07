const { chromium } = require('playwright'); const fs=require('fs');
(async()=>{
 const b=await chromium.launch();
 const ctx=await b.newContext({viewport:{width:780,height:1560},deviceScaleFactor:1});
 const SLOW=1;
 await ctx.addInitScript(S=>{const pn=performance.now.bind(performance),base=pn();performance.now=()=>base+(pn()-base)/S;
  const dn=Date.now,db=dn();Date.now=()=>db+(dn()-db)/S;
  const raf=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>raf(t=>cb(base+(t-base)/S));
  const st=window.setTimeout.bind(window);window.setTimeout=(f,d,...a)=>st(f,(d||0)*S,...a);},SLOW);
 const p=await ctx.newPage();
 ctx.on('page',np=>{if(np!==p) np.close().catch(()=>{})});
 await p.goto('file:///tmp/claude-0/s/180042645593/scratchpad/rec/wrap.html');
 await p.waitForLoadState('load'); await p.waitForTimeout(800);
 const fr=p.frames().find(f=>f.url().includes('index.html')); await fr.evaluate(()=>document.fonts.ready);
 // dedo virtual
 const finger=`(()=>{const d=document.createElement('div');d.id='finger';d.style.cssText='position:fixed;z-index:99999;left:0;top:0;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;background:rgba(255,255,255,.35);border:3px solid rgba(255,255,255,.9);box-shadow:0 4px 14px rgba(0,0,0,.4);pointer-events:none;opacity:0;transition:opacity .2s,transform .12s';document.body.appendChild(d);
 addEventListener('pointermove',e=>{d.style.left=e.clientX+'px';d.style.top=e.clientY+'px'},true);
 addEventListener('pointerdown',e=>{d.style.left=e.clientX+'px';d.style.top=e.clientY+'px';d.style.transform='scale(.75)'},true);
 addEventListener('pointerup',()=>{d.style.transform=''},true);
 window.__f=v=>{d.style.opacity=v?1:0}})()`;
 await fr.evaluate(finger);
 await fr.evaluate(()=>{const st=document.createElement('style');st.textContent='*{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}html{scroll-behavior:auto!important}.zoom{background:rgba(20,12,8,.92)!important}.z-box{background:rgba(34,21,14,.97)!important}.drawer{background:rgba(34,21,14,.97)!important}.done{background:rgba(20,12,8,.93)!important}header.scrolled{background:rgba(26,15,10,.88)!important}';document.head.appendChild(st)});
 await fr.evaluate(()=>{scrollTo(0,0); localStorage.clear()});
 await fr.evaluate(()=>{const i=document.querySelector('.hero-burger img');i.style.animation='none';void i.offsetWidth;i.style.animation='';});
 const cdp=await ctx.newCDPSession(p); const frames=[];
 cdp.on('Page.screencastFrame',async f=>{frames.push({t:f.metadata.timestamp,i:frames.length});fs.writeFileSync(`frames/${String(frames.length-1).padStart(5,'0')}.jpg`,Buffer.from(f.data,'base64'));cdp.send('Page.screencastFrameAck',{sessionId:f.sessionId}).catch(()=>{});});
 await cdp.send('Animation.enable'); await cdp.send('Animation.setPlaybackRate',{playbackRate:1/SLOW});
 await cdp.send('Page.startScreencast',{format:'jpeg',quality:88,maxWidth:780,maxHeight:1560,everyNthFrame:1});
 const T0=Date.now(); const at=async s=>{console.log('at',s,((Date.now()-T0)/1000/SLOW).toFixed(2));const w=T0+s*SLOW*1000-Date.now(); if(w>0) await p.waitForTimeout(w);};
 const marks={};
 const scrollTo=async(sel,offset,dur)=>fr.evaluate(([sel,offset,dur])=>new Promise(r=>{const y0=scrollY,y1=y0+document.querySelector(sel).getBoundingClientRect().top-offset,t0=performance.now();const f=t=>{const k=Math.min((t-t0)/dur,1),e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;scrollTo(0,y0+(y1-y0)*e);k<1?requestAnimationFrame(f):r()};requestAnimationFrame(f)}),[sel,offset,dur]);
 const box=async sel=>fr.evaluate(s=>{const r=document.querySelector(s).getBoundingClientRect();return {x:r.x*2,y:r.y*2,width:r.width*2,height:r.height*2}},sel);
 const tap=async (x,y)=>{await p.mouse.move(x,y,{steps:8});await p.waitForTimeout(80*SLOW);await p.mouse.down();await p.waitForTimeout(90*SLOW);await p.mouse.up();};
 const stable=async sel=>{let a=await box(sel);for(let i=0;i<20;i++){await p.waitForTimeout(35);const c=await box(sel);if(Math.abs(a.x-c.x)<1&&Math.abs(a.y-c.y)<1)return c;a=c;}return a;};
 const tapSel=async sel=>{const bb=await stable(sel);await tap(bb.x+bb.width/2,bb.y+bb.height/2);};
 const swipe=async (x,y,dx,ms)=>{await p.mouse.move(x,y,{steps:4});await p.mouse.down();const n=12;for(let i=1;i<=n;i++){await p.mouse.move(x+dx*i/n,y);await p.waitForTimeout(ms*SLOW/n);}await p.mouse.up();};

 await at(2.4); await scrollTo('#menu .sec-head',70,800);
 await at(3.3); await p.mouse.move(600,660); await fr.evaluate(()=>__f(1));
 await at(3.5); await swipe(600,660,-380,350);
 await at(4.6); await swipe(600,660,-380,350);
 await at(5.5); 
 await at(5.9); await tapSel('.w-item.active');
 await at(7.3); { const bb=await box('#zPhoto'); await tap(bb.x+bb.width*.5,bb.y+bb.height*.55); await p.mouse.move(bb.x+bb.width*.3,bb.y+bb.height*.45,{steps:12}); await p.mouse.move(bb.x+bb.width*.7,bb.y+bb.height*.6,{steps:14}); }
 await at(8.5); { const bb=await box('#zPhoto'); await tap(bb.x+bb.width*.7,bb.y+bb.height*.6); }
 await fr.evaluate(()=>{document.querySelector('.z-box').scrollTo({top:9999,behavior:'smooth'})});
 await at(9.1); await tapSel('#zAdd');
 await at(9.5); await fr.evaluate(()=>{document.querySelector('.z-box').scrollTo({top:0,behavior:'smooth'})});
 await at(9.85); await tapSel('#zClose');
 await at(10.05); await fr.evaluate(()=>__f(0));
 await fr.evaluate(()=>new Promise(r=>{const st=document.getElementById('stage');const y0=scrollY,y1=y0+st.getBoundingClientRect().bottom-270,t0=performance.now();const f=t=>{const k=Math.min((t-t0)/600,1),e=1-Math.pow(1-k,3);scrollTo(0,y0+(y1-y0)*e);k<1?requestAnimationFrame(f):r()};requestAnimationFrame(f)}));
 await fr.evaluate(()=>__f(1));
 let tt=10.6; for (const k of ['cheese','bacon','lettuce','patty']) { await at(tt); await tapSel(`.ing[data-k="${k}"]`); console.log('ing',k,await fr.evaluate(()=>document.getElementById('bTotal').textContent)); tt+=0.42; }
 await at(12.2); await fr.evaluate(()=>new Promise(r=>{const y0=scrollY,y1=y0+document.getElementById('bAdd').getBoundingClientRect().bottom-560,t0=performance.now();const f=t=>{const k=Math.min((t-t0)/350,1),e=1-Math.pow(1-k,3);scrollTo(0,y0+(y1-y0)*e);k<1?requestAnimationFrame(f):r()};requestAnimationFrame(f)}));
 await at(12.65); await tapSel('#bAdd');
 await at(13.1); await tapSel('#cartBtn');
 await at(13.75); await tapSel('#fName'); await p.keyboard.type('Ana',{delay:70*SLOW});
 await at(14.2); await tapSel('#fAddr'); await p.keyboard.type('Obarrio, Calle 50',{delay:35*SLOW});
 await at(15.0); console.log('TOTAL', await fr.textContent('#tTotal'), await fr.evaluate(()=>[...document.querySelectorAll('.item')].map(x=>x.innerText.replace(/\s+/g,' ')).join(' || ')), await fr.inputValue('#fName')); await tapSel('#checkout');
 await at(17.6);
 await cdp.send('Page.stopScreencast');
 fs.writeFileSync('frames.json',JSON.stringify(frames.map(f=>({...f,t:f.t/SLOW}))));
 console.log('frames',frames.length,'dur',((frames.at(-1).t-frames[0].t)/SLOW).toFixed(2),'firstT',frames[0].t,'T0',T0/1000, 'badge', await fr.textContent('#badge').catch(()=>'-'));
 await b.close();})();
