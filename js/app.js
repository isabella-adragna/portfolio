const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,CAN_HOVER=matchMedia('(hover:hover)').matches;
const EMAIL='isabella.adragna@uconn.edu';
/* contact form: paste a Formspree (or similar) endpoint here, e.g. 'https://formspree.io/f/xxxxxxx'. leave '' until configured. */
const FORM_ENDPOINT='https://formspree.io/f/xkjbwagd';

/* ===== theme ===== */
const root=document.documentElement,tb=$('#theme');
function setT(t){root.dataset.theme=t;tb.setAttribute('aria-label',t==='dark'?'switch to light mode':'switch to dark mode');tb.setAttribute('aria-pressed',t==='light');try{localStorage.setItem('theme',t)}catch(e){}window.Stars&&Stars.recolor()}
try{const s=localStorage.getItem('theme');if(s==='light'||s==='dark')setT(s)}catch(e){}
tb.onclick=e=>{const n=root.dataset.theme==='dark'?'light':'dark';
 if(!document.startViewTransition||RM)return setT(n);
 const x=e.clientX||innerWidth-30,y=e.clientY||25,r=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
 document.startViewTransition(()=>setT(n)).ready.then(()=>root.animate({clipPath:[`circle(0 at ${x}px ${y}px)`,`circle(${r}px at ${x}px ${y}px)`]},{duration:700,easing:'cubic-bezier(.7,0,.2,1)',pseudoElement:'::view-transition-new(root)'}));};

/* ===== stars =====
 the stars come from the uploaded tile. every star was cut out as ONE whole piece (nearby dots merged, wrap-around stars joined),
 so none can fragment. each star is drawn from its own sprite and hit-tested with its own silhouette mask. */
const Stars=(()=>{
 const cv=$('#stars'),cx=cv.getContext('2d'),D=STARS;let inst=[],H=null,running=false,dpr=1,mult=1,tint=[],ready=false;
 const bits=b=>{const s=atob(b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u};
 const spr=D.stars.map(s=>{const i=new Image();i.src='data:image/png;base64,'+s.png;s.m=bits(s.mask);return i});
 const hit=(s,lx,ly)=>{const mx=Math.floor(lx/4),my=Math.floor(ly/4);if(mx<0||my<0||mx>=s.mw||my>=s.mh)return false;const k=my*s.mw+mx;return(s.m[k>>3]>>(7-(k&7)))&1};
 const hitTol=(s,lx,ly)=>hit(s,lx,ly)||hit(s,lx+4,ly)||hit(s,lx-4,ly)||hit(s,lx,ly+4)||hit(s,lx,ly-4);
 function layout(){
  dpr=Math.min(devicePixelRatio||1,innerWidth<768?1.5:2);cv.width=innerWidth*dpr;cv.height=innerHeight*dpr;inst=[];
  const cols=Math.ceil(innerWidth/D.tw)+1,rows=Math.ceil(innerHeight/D.th)+1;
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++)D.stars.forEach((s,i)=>{
   const x=c*D.tw+s.x,y=r*D.th+s.y;if(x>innerWidth||y>innerHeight||x+s.w<0||y+s.h<0)return;
   inst.push({i,s,x,y,cx:x+s.w/2,cy:y+s.h/2,ox:0,oy:0,rot:0,sc:1,br:0,on:false})});
  inst.sort((a,b)=>a.s.area-b.s.area);draw()}
 function recolor(){if(!ready)return;const col=getComputedStyle(root).getPropertyValue('--star').trim()||'#bebebe';
  tint=spr.map(im=>{const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;const g=c.getContext('2d');g.drawImage(im,0,0);g.globalCompositeOperation='source-in';g.fillStyle=col;g.fillRect(0,0,c.width,c.height);return c});draw()}
 const base=()=>root.dataset.theme==='light'?.7:.3;
 function draw(){cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,cv.width,cv.height);if(!tint.length)return;const A=base()*mult;
  for(const t of inst){cx.globalAlpha=Math.min(1,A+t.br*.55);cx.setTransform(dpr,0,0,dpr,0,0);cx.translate(t.cx+t.ox,t.cy+t.oy);cx.rotate(t.rot);cx.scale(t.sc,t.sc);cx.drawImage(tint[t.i],-t.s.w/2,-t.s.h/2);cx.setTransform(1,0,0,1,0,0)}}
 function tick(){let moving=false;
  for(const t of inst){const hv=t===H;if(!hv&&!t.on)continue;const tx=hv?5:0,ty=hv?-6:0,tr=hv?.2:0,ts=hv?1.12:1,tb=hv?1:0;
   t.ox+=(tx-t.ox)*.17;t.oy+=(ty-t.oy)*.17;t.rot+=(tr-t.rot)*.17;t.sc+=(ts-t.sc)*.17;t.br+=(tb-t.br)*.17;
   const q=Math.abs(t.ox-tx)+Math.abs(t.oy-ty)+Math.abs(t.rot-tr)*10+Math.abs(t.sc-ts)*10+Math.abs(t.br-tb)>.02;
   if(!q&&!hv){t.ox=t.oy=t.rot=t.br=0;t.sc=1;t.on=false}else{t.on=true;moving=true}}
  draw();if(moving)requestAnimationFrame(tick);else running=false}
 function kick(){if(document.hidden){draw();return}if(!running){running=true;requestAnimationFrame(tick)}}
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&H){H=null;for(const t of inst){t.ox=t.oy=t.rot=t.br=0;t.sc=1;t.on=false}draw()}});
 function pick(x,y){ /* smallest star whose own silhouette contains the pointer; the current star keeps a small tolerance so edges don't flicker */
  if(H&&hitTol(H.s,x-H.x,y-H.y))return H;
  for(const t of inst)if(hit(t.s,x-t.x,y-t.y))return t;return null}
 if(!RM&&CAN_HOVER)addEventListener('pointermove',e=>{const h=pick(e.clientX,e.clientY);if(h!==H){H=h;kick()}});
 /* touch: a finger has no hover, so a tap lifts the nearest star for a moment. a drag is a scroll, never a tap. */
 const near=(x,y)=>{let best=null,bd=46*46;for(const t of inst){if(hit(t.s,x-t.x,y-t.y))return t;
   const dx=t.cx-x,dy=t.cy-y,d=dx*dx+dy*dy;if(d<bd){bd=d;best=t}}return best};
 if(!RM&&!CAN_HOVER){let sx=0,sy=0,st=0,tm=null;
  addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')return;sx=e.clientX;sy=e.clientY;st=performance.now()},{passive:true});
  addEventListener('pointerup',e=>{if(e.pointerType==='mouse')return;
   if(Math.abs(e.clientX-sx)>12||Math.abs(e.clientY-sy)>12||performance.now()-st>500)return;
   const t=near(e.clientX,e.clientY);if(!t)return;clearTimeout(tm);H=t;kick();
   tm=setTimeout(()=>{H=null;kick()},620)},{passive:true});}
 root.addEventListener('mouseleave',()=>{if(H){H=null;kick()}});
 let rt,lw=innerWidth,lh=innerHeight;addEventListener('resize',()=>{
  /* phones fire resize as the address bar slides away; relaying out the whole field for that is wasteful and makes the stars jump */
  if(innerWidth===lw&&Math.abs(innerHeight-lh)<140)return;
  clearTimeout(rt);rt=setTimeout(()=>{lw=innerWidth;lh=innerHeight;layout()},150)});
 Promise.all(spr.map(i=>i.decode().catch(()=>{}))).then(()=>{ready=true;recolor()});
 return{init:layout,recolor,setMult(m){mult=m;draw()},get list(){return inst}}})();
Stars.init();

/* ===== project thumbs / home grid ===== */
/* one <img>: phones pull the -sm file, wide screens the full one; width/height stop the page jumping */
const pic=(k,cls,alt)=>{const d=DIM[k],s=IMG_SM[k];return`<img${cls?` class="${cls}"`:''} src="${IMG[k]}"${s?` srcset="${s} 700w, ${IMG[k]} 1400w" sizes="(max-width:991px) 100vw, 760px"`:''}${d?` width="${d[0]}" height="${d[1]}"`:''} alt="${alt||''}" loading="lazy">`};
const th=(p,full)=>{if(!p.th)return`<div class="th txt" aria-hidden="true">${p.t}</div>`;
 return`<div class="th" aria-hidden="true">${pic(p.th[0],'m')}${p.th[1]&&full!==0?pic(p.th[1],'s'):''}</div>`};
$('#work').innerHTML=PRJ.filter(p=>p.home).map(p=>`<a class="card" href="#${p.id}"><div class="face"><div class="img"><span>${th(p)}</span></div><div class="info"><div><h3 class="disp">${p.t}</h3><span class="cat">${p.c}</span></div><span class="arrow" aria-hidden="true">↗</span></div></div></a>`).join('');
$$('#work .th').forEach(t=>{t.style.cssText='position:absolute;inset:0'});

/* ===== projects gallery ===== */
const stage=$('#stage'),idx=$('#idx');
idx.innerHTML=PRJ.map(p=>`<li data-g="${p.g}"><a class="tile${p.poster?' poster':''}" href="#${p.id}" data-id="${p.id}"><div class="tg">${th(p,0)}</div><h3 class="disp">${p.t}</h3><span class="cat">${p.c}${p.y?' · '+p.y:''}</span></a></li>`).join('');
function show(id){const p=PRJ.find(x=>x.id===id);if(!p||stage.dataset.id===id)return;stage.dataset.id=id;stage.href='#'+id;stage.className='stage'+(p.poster?' poster':'');
 stage.setAttribute('aria-label','open project: '+p.t);
 stage.innerHTML=`<div class="sg">${th(p)}</div><div class="sm"><div><h2 class="disp">${p.t}</h2><span class="cat">${p.c}${p.y?' · '+p.y:''}</span></div><span class="go">open project →</span></div>`;
 $$('.tile',idx).forEach(t=>t.classList.toggle('on',t.dataset.id===id))}
$$('.tile',idx).forEach(t=>{t.addEventListener('pointerenter',()=>show(t.dataset.id));t.addEventListener('focus',()=>show(t.dataset.id))});
show('klutch');
$$('.f').forEach(b=>b.onclick=()=>{$$('.f').forEach(x=>x.setAttribute('aria-pressed',x===b));const f=b.dataset.f;let first=null;
 $$('li',idx).forEach(li=>{const hide=f!=='all'&&!li.dataset.g.split(' ').includes(f);li.hidden=hide;if(!hide&&!first)first=li});if(first)show($('.tile',first).dataset.id)});

/* ===== in view =====
   on touch there is no hover, so whichever card is crossing the middle of the screen gets the
   active treatment as you scroll. one observer, no scroll handler. */
if(!CAN_HOVER&&'IntersectionObserver'in window){
 const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('in',e.isIntersecting)),{rootMargin:'-38% 0px -38% 0px'});
 $$('.card,.tile').forEach(el=>io.observe(el));
}

/* ===== polaroids ===== */
const sk=$('.stack');$$('.pol',sk).forEach(p=>p.onclick=()=>sk.prepend(sk.lastElementChild));

/* ===== dock ===== */
const dk=$('#dock'),L=$$('a',dk);
dk.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;L.forEach(a=>{const b=a.getBoundingClientRect(),d=Math.abs(e.clientX-(b.left+b.width/2));a.style.setProperty('--s',(1+Math.max(0,1-d/110)*.55).toFixed(2))})});
dk.addEventListener('pointerleave',()=>L.forEach(a=>a.style.setProperty('--s',1)));

/* ===== résumé download ===== */
$('#dl').href='assets/Isabella_Adragna_Resume_2026-27.pdf';

/* ===== case studies ===== */
const lb=document.createElement('dialog');lb.id='lb';lb.setAttribute('aria-label','enlarged image');lb.innerHTML='<button type="button" aria-label="close image">✕</button><div class="lbw"><img alt=""></div><p class="lbl lbh"></p>';document.body.append(lb);
lb.onclick=e=>{if(e.target===lb)lb.close()};$('button',lb).onclick=e=>{e.stopPropagation();lb.close()};
/* ===== magnifier =====
   the enlarged image zooms where you point. on a mouse that is hover; on a touch screen a tap
   turns the zoom on and a drag moves it around. */
const LBI=$('img',lb),LBW=$('.lbw',lb),LBH=$('.lbh',lb),LBZ=2.6;
$('.lbh',lb).textContent=CAN_HOVER?'move over the image to zoom':'tap to zoom, drag to move';
const at=e=>{const r=LBI.getBoundingClientRect();
 LBI.style.transformOrigin=Math.min(100,Math.max(0,(e.clientX-r.left)/r.width*100))+'% '+Math.min(100,Math.max(0,(e.clientY-r.top)/r.height*100))+'%'};
const zoomOff=()=>{LBI.style.transform='';LBI.classList.remove('z')};
const zoomOn=e=>{at(e);LBI.style.transform='scale('+LBZ+')';LBI.classList.add('z')};
if(CAN_HOVER){
 LBW.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;zoomOn(e)});
 LBW.addEventListener('pointerleave',zoomOff);
}else{
 let drag=false;
 LBW.addEventListener('pointerdown',e=>{drag=LBI.classList.contains('z');if(drag)at(e)},{passive:true});
 LBW.addEventListener('pointermove',e=>{if(drag)at(e)},{passive:true});
 LBW.addEventListener('pointerup',e=>{drag=false;LBI.classList.contains('z')?zoomOff():zoomOn(e)},{passive:true});
}
LBW.addEventListener('click',e=>e.stopPropagation());
lb.addEventListener('close',zoomOff);
const fig=(k,a,c)=>`<figure><button class="zoom" type="button" data-k="${k}" data-a="${a}" aria-label="enlarge image: ${a}">${pic(k,'',a)}</button>${c?`<figcaption class="lbl">${c}</figcaption>`:''}</figure>`;
const scrn=(k,a,c,url)=>`<figure><div class="scrn"><div class="chrome" aria-hidden="true"><i></i><i></i><i></i><span>${url}</span></div><div class="vp"><button class="zoom" type="button" data-k="${k}" data-a="${a}" aria-label="enlarge full page: ${a}">${pic(k,'',a).replace('sizes="(max-width:991px) 100vw, 760px"','sizes="(max-width:600px) 78vw, 520px"')}</button></div></div>${c?`<figcaption class="lbl">${c}</figcaption>`:''}</figure>`;
const ORDER=PRJ.map(p=>p.id);
function pn(id){const i=ORDER.indexOf(id),pv=PRJ[(i-1+ORDER.length)%ORDER.length],nx=PRJ[(i+1)%ORDER.length];
 return`<nav class="cs-nav" aria-label="previous and next project"><a href="#${pv.id}"><span class="lbl">previous</span><br><span class="disp">← ${pv.t}</span></a><a class="r" href="#${nx.id}"><span class="lbl">next</span><br><span class="disp">${nx.t} →</span></a></nav>`}
function shotsInit(c){$$('.shots',c).forEach(w=>{const tr=$('.track',w);
 const upd=()=>{const max=tr.scrollWidth-tr.clientWidth-2;$$('.nav button',w).forEach(b=>
  b.disabled=b.dataset.d==='-1'?tr.scrollLeft<=2:tr.scrollLeft>=max)};
 $$('.nav button',w).forEach(b=>b.onclick=()=>{const step=tr.clientWidth*.8;tr.scrollBy({left:step*(+b.dataset.d),behavior:'smooth'})});
 tr.addEventListener('scroll',upd,{passive:true});upd()})}
function zoomInit(c){shotsInit(c);$$('.zoom',c).forEach(b=>b.onclick=()=>{zoomOff();LBI.src=IMG[b.dataset.k];LBI.alt=b.dataset.a;lb.showModal()})}
function renderCase(id){const c=CASES[id],S=c.sec.map((s,i)=>({...s,id:'s'+i,n:String(i+1).padStart(2,'0')}));
 const hero=c.hero.set?`<div class="hset">${c.hero.set.map(k=>pic(k)).join('')}</div><span class="vh">${c.hero.a}</span>`:fig(c.hero.k,c.hero.a);
 $('#case').innerHTML=`<div class="prog" id="prog"></div><div class="wrap"><a class="back" href="#projects">← projects</a></div><div class="cs-hero">${hero}</div>
 <div class="wrap cs"><p class="lbl">${c.cat} · ${c.year}</p><h1 class="disp">${c.title} <span>${c.sub}</span></h1><p class="cs-lede">${c.intro}</p>
 ${c.glance?`<dl class="glance" aria-label="at a glance">${c.glance.map(f=>`<div><dt class="lbl">${f[0]}</dt><dd>${f[1]}</dd></div>`).join('')}</dl>`:''}
 <dl class="facts">${c.facts.map(f=>`<div><dt class="lbl">${f[0]}</dt><dd>${f[1]}</dd></div>`).join('')}</dl>
 <div class="tools">${(c.links||[]).map(l=>`<a class="btn" href="${l[1]}" target="_blank" rel="noopener">${l[0]} ↗</a>`).join('')}</div>
 <div class="cs-grid"><details class="toc" open><summary class="lbl">on this page</summary><nav aria-label="on this page">${S.map(s=>`<a href="#${s.id}" data-t="${s.id}">${s.t}</a>`).join('')}</nav></details><div>
 ${S.map(s=>`<section class="cs-sec" id="${s.id}"><span class="n">${s.n}</span><h2 class="disp">${s.t}</h2>${s.tags?s.tags.map(t=>`<span class="tag${t[1]?' done':''}">${t[0]}</span>`).join(''):''}${s.lede?`<p class="xl">${s.lede}</p>`:''}${(s.p||[]).map(x=>`<p>${x}</p>`).join('')}${s.stats?`<div class="stats">${s.stats.map(x=>`<div class="sc"><b>${x[0]}</b><span>${x[1]}</span><i></i></div>`).join('')}</div>`:''}${s.stat?`<div class="stat"><b>${s.stat[0]}</b><span>${s.stat[1]}</span></div>`:''}${s.cards?`<div class="cards">${s.cards.map(x=>`<div class="cd"><b>${x[0]}</b><span>${x[1]}</span></div>`).join('')}</div>`:''}${s.ulh?`<p><strong>${s.ulh}:</strong></p>`:''}${s.ul?`<ul>${s.ul.map(x=>`<li>${x}</li>`).join('')}</ul>`:''}${(s.p2||[]).map(x=>`<p>${x}</p>`).join('')}${s.board||''}${s.embed?`<div class="live"><div class="scrn"><div class="chrome" aria-hidden="true"><i></i><i></i><i></i><span>${s.embed[1]}</span></div><div class="vp"><iframe src="${s.embed[0]}" title="${s.embed[2]}" loading="lazy" referrerpolicy="no-referrer" sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"></iframe></div></div><p class="cap">the live site, embedded. if it doesn\u2019t load here, <a href="${s.embed[0]}" target="_blank" rel="noopener">open it in a new tab \u2197</a></p></div>`:''}${s.shots?`<div class="shots${s.shotsWide?' wide':''}${s.shotsPages?' pages':''}${s.shotsSolo?' solo':''}">${s.shots.length>1?`<div class="nav"><button type="button" data-d="-1" aria-label="scroll screens left">←</button><button type="button" data-d="1" aria-label="scroll screens right">→</button></div>`:''}<div class="track">${s.shots.map(x=>x[3]?scrn(x[0],x[1],x[2],x[3]):fig(x[0],x[1],x[2])).join('')}</div></div>`:''}${s.cmp?`<div class="cmp">${s.cmp.map(x=>fig(x[0],x[1],x[2])).join('')}</div>`:''}${(s.img||[]).map(x=>fig(x[0],x[1],x[2])).join('')}</section>`).join('')}
 ${pn(id)}</div></div></div>`;
 const cs=$('#case');zoomInit(cs);
 if(innerWidth<992)$('.toc',cs).open=false;
 $$('.toc a',cs).forEach(a=>a.onclick=e=>{e.preventDefault();$('#'+a.dataset.t,cs).scrollIntoView({behavior:RM?'auto':'smooth'})});
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$('.toc a',cs).forEach(a=>a.toggleAttribute('aria-current',a.dataset.t===e.target.id))}),{rootMargin:'-25% 0px -65% 0px'});
 $$('.cs-sec',cs).forEach(x=>io.observe(x))}
function renderSimple(id){const p=PRJ.find(x=>x.id===id),d=SIMPLE[id];
 $('#case').innerHTML=`<div class="prog" id="prog"></div><div class="wrap simple"><a class="back" href="#projects">← projects</a><p class="lbl">${p.c}${p.y?' · '+p.y:''}</p><h1 class="disp" style="font-size:clamp(2rem,4.4vw,3rem);margin:.4rem 0 1rem">${p.t}</h1>
 <dl class="facts"><div><dt class="lbl">medium</dt><dd>${d.medium}</dd></div><div><dt class="lbl">type</dt><dd>${d.type}</dd></div>${p.y?`<div><dt class="lbl">year</dt><dd>${p.y}</dd></div>`:''}</dl>
 ${d.p.map(x=>`<p class="cs-lede" style="margin:0 0 1rem">${x}</p>`).join('')}${d.carousel?`<div class="shots sq"><div class="nav"><button type="button" data-d="-1" aria-label="scroll slides left">←</button><button type="button" data-d="1" aria-label="scroll slides right">→</button></div><div class="track">${d.img.map(x=>fig(x[0],x[1],x[2])).join('')}</div></div>`:`<div class="poster">${d.img.map(x=>fig(x[0],x[1])).join('')}</div>`}${pn(id)}</div>`;zoomInit($('#case'))}

/* ===== router ===== */
const VIEWS=['home','projects','about','resume','contact'],TT={home:'portfolio',projects:'projects',about:'about',resume:'résumé',contact:'contact'};
const MULT={home:1,projects:.75,about:.75,contact:.8,resume:.5,case:.5};
let last=null;
function route(){let h=location.hash.slice(1)||'home';const isP=PRJ.some(p=>p.id===h),v=isP?'case':(VIEWS.includes(h)?h:'home');
 VIEWS.forEach(n=>$('#v-'+n).hidden=v==='case'||n!==v);$('#main').hidden=v==='case';$('#case').hidden=v!=='case';
 if(isP){const p=PRJ.find(x=>x.id===h);p.kind==='case'?renderCase(h):renderSimple(h);document.title=p.t+' — isabella adragna'}else document.title='isabella adragna — '+TT[v];
 document.body.dataset.v=v;const nav=v==='case'?'projects':v;L.forEach(a=>a.setAttribute('aria-current',a.getAttribute('href')==='#'+nav));
 Stars.setMult(MULT[v]??1);
 if(last!==h){scrollTo(0,0);($('#case').hidden?$('#main'):$('#case')).focus({preventScroll:true})}last=h}
addEventListener('hashchange',route);
addEventListener('scroll',()=>{const p=$('#prog');if(p){const d=document.documentElement;p.style.transform=`scaleX(${scrollY/Math.max(1,d.scrollHeight-innerHeight)})`}},{passive:true});

/* ===== contact form ===== */
const cf=$('#cf'),st=$('#cf-st');
const RULES={name:v=>v.trim()?'':'please enter your name.',email:v=>!v.trim()?'please enter your email address.':/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)?'':'please enter a valid email address.',subject:v=>v.trim()?'':'please add a subject.',message:v=>v.trim().length<10?'please write a message of at least 10 characters.':''};
function check(n){const i=$('#f-'+n),e=RULES[n](i.value);$('#e-'+n).textContent=e;i.setAttribute('aria-invalid',e?'true':'false');return!e}
Object.keys(RULES).forEach(n=>{$('#f-'+n).addEventListener('blur',()=>check(n));$('#f-'+n).addEventListener('input',()=>{if($('#f-'+n).getAttribute('aria-invalid')==='true')check(n)})});
function status(t,bad){st.hidden=false;st.className='cf-st'+(bad?' bad':'');st.innerHTML=t}
cf.addEventListener('submit',async e=>{e.preventDefault();const bad=Object.keys(RULES).filter(n=>!check(n));if(bad.length){$('#f-'+bad[0]).focus();status('please fix the highlighted fields.',true);return}
 if(cf.elements._gotcha.value)return;
 const data={name:cf.name.value,email:cf.email.value,subject:cf.subject.value,message:cf.message.value};
 if(!FORM_ENDPOINT){const mail='mailto:'+EMAIL+'?subject='+encodeURIComponent(data.subject)+'&body='+encodeURIComponent(data.message+'\n\n— '+data.name+' ('+data.email+')');
  status('this form isn’t connected to a mail service yet, so nothing has been sent. <a class="ul" href="'+mail+'">send it from your email app instead</a>, or write to '+EMAIL+'.',true);return}
 const btn=$('#send');btn.disabled=true;btn.textContent='sending…';status('sending your message…');
 try{const r=await fetch(FORM_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data)});
  if(!r.ok)throw new Error(r.status);status('thanks, your message was sent. i’ll get back to you soon.');cf.reset()}
 catch(err){status('something went wrong and your message was not sent. please try again, or email '+EMAIL+'.',true)}
 btn.disabled=false;btn.textContent='send message'});

/* ===== konami ===== */
const K='ArrowUpArrowUpArrowDownArrowDownArrowLeftArrowRightArrowLeftArrowRightba';let buf='';
addEventListener('keydown',e=>{buf=(buf+e.key).slice(-K.length);if(buf===K)$('#egg').style.display='grid'});
route();
(function(){var y=document.getElementById('yr');if(y)y.textContent=new Date().getFullYear();})();
