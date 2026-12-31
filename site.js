matchMedia('(prefers-reduced-motion:reduce)').matches||document.documentElement.classList.add('mo');
{
  const s=document.querySelector('[role=status]'),m='lrgrant315@gmail.com';
  document.querySelectorAll('.copy').forEach(b=>{let t;b.addEventListener('click',async()=>{
    try{await navigator.clipboard.writeText(m)}catch{
      const i=document.createElement('textarea');i.value=m;i.readOnly=true;i.style.cssText='position:fixed;top:0;opacity:0';document.body.append(i);i.select();
      const ok=document.execCommand('copy');i.remove();b.focus({preventScroll:true,focusVisible:false});
      if(!ok){location.href='mailto:'+m;return}
    }
    b.classList.add('done');s.textContent='Email address copied';clearTimeout(t);t=setTimeout(()=>{b.classList.remove('done');s.textContent=''},1800);
  })});
}
{const io=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);e.target.classList.add('on')}}),{rootMargin:'0px 0px -12% 0px',threshold:.4});document.querySelectorAll('.fn,.land').forEach(e=>io.observe(e));{const f=document.querySelector('.fl');if(f){const c=[...f.querySelectorAll('.fc')],t=f.querySelector('.tap');let used=0;const set=(b,v)=>{b.setAttribute('aria-pressed',v);b.setAttribute('aria-label',v?b.dataset.q+': '+b.dataset.a:b.dataset.q);const all=c.every(x=>x.getAttribute('aria-pressed')=='true');t.setAttribute('aria-pressed',all);t.setAttribute('aria-label',all?'Hide answers':'Show all answers')};
c.forEach(b=>b.onclick=()=>{used=1;set(b,b.getAttribute('aria-pressed')!='true')});t.onclick=()=>{used=1;const v=t.getAttribute('aria-pressed')!='true';c.forEach(b=>set(b,v))};
new IntersectionObserver((l,o)=>{if(l[0].isIntersecting){o.disconnect();setTimeout(()=>used||set(c[0],true),500)}},{threshold:.6}).observe(f.querySelector('.fg'))}}}

// Content below the first screen rises in once, when it is scrolled to. It only hides what is still off screen.
if(document.documentElement.classList.contains('mo')){
  const show=e=>{e.classList.remove('wait');if(e.classList.contains('rv'))e.addEventListener('transitionend',v=>v.target===e&&v.propertyName==='translate'&&e.classList.remove('rv'))};
  const ready=e=>Promise.race([Promise.all([...e.querySelectorAll('img')].filter(i=>i.offsetParent).map(i=>i.decode().catch(()=>{}))),new Promise(r=>setTimeout(r,700))]);
  const groups=new Map(),io=new IntersectionObserver(l=>l.forEach(async x=>{
    if(!x.isIntersecting)return;io.unobserve(x.target);
    for(const e of groups.get(x.target)){await ready(e);show(e)}
  }),{rootMargin:'0px 0px -8% 0px'});
  const rows='.r,.src,.two,.ch,.more',below=e=>e.getBoundingClientRect().top>innerHeight;
  document.querySelectorAll('main section>*:not(.fn,h1,p),.next').forEach(u=>{
    if(!below(u))return;
    const kids=u.matches(rows)?[...u.children]:[u];
    kids.forEach((e,i)=>{e.style.setProperty('--n',Math.min(i,3)+(u.matches('.card:nth-child(even)')?1:0));e.classList.add('rv','wait')});
    groups.set(u,[...kids,...u.querySelectorAll('mark')]);u.querySelectorAll('mark').forEach(m=>m.classList.add('wait'));io.observe(u);
  });
}

// The dots lean a few pixels away from the cursor and settle back. Dots behind text stay still.
if(matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)').matches){
  const DOTS=[[6.7,6.4,1.03],[6.2,21.1,0.87],[6.2,35.0,0.69],[6.9,48.2,0.72],[6.9,63.6,0.74],[6.5,77.2,1.20],[21.1,6.8,1.22],[20.2,21.6,0.83],[20.4,34.3,0.84],[21.6,48.4,1.00],[21.3,62.8,0.98],[20.2,76.2,0.79],[35.3,6.9,0.85],[35.2,20.9,0.84],[35.5,35.4,0.81],[35.1,49.0,1.16],[35.4,62.6,1.22],[34.3,76.9,1.09],[48.4,7.0,0.69],[49.3,21.5,0.99],[49.7,34.7,1.06],[49.2,49.1,0.93],[49.6,63.8,0.94],[49.3,76.2,1.06],[63.3,7.9,1.13],[62.6,20.8,1.04],[62.1,34.9,0.76],[62.3,48.2,1.10],[62.3,62.5,0.89],[63.7,76.2,0.92],[77.1,7.7,1.13],[77.7,20.6,0.90],[76.7,35.7,1.21],[76.4,48.4,0.80],[76.5,63.0,1.00],[76.6,76.1,0.90]];
  const TILE=84,REACH=130,LEAN=8,SIZE=REACH*2+20;
  const c=document.createElement('canvas'),g=c.getContext('2d');c.className='field';c.hidden=true;c.setAttribute('aria-hidden','true');document.body.append(c);
  let x=0,y=0,tx=0,ty=0,k=0,tk=0,raf=0,dpr=0,text=[],read=0;
  const lines=()=>{ // where the text is, in page coordinates
    text=[];read=performance.now();const r=document.createRange();
    document.querySelectorAll('h1,h2,h3,p,li,small,figcaption,.nv,.logo,.next').forEach(e=>{const b=e.getBoundingClientRect();if(b.bottom<-200||b.top>innerHeight+200)return;r.selectNodeContents(e);for(const q of r.getClientRects())if(q.width)text.push([q.left+scrollX,q.top+scrollY,q.right+scrollX,q.bottom+scrollY])});
  };
  const free=(px,py,near)=>{let m=1;for(const [l,t,r,b] of near){const d=Math.hypot(Math.max(l-px,0,px-r),Math.max(t-py,0,py-b));m=Math.min(m,Math.max(0,(d-6)/26))}return m};
  const draw=()=>{
    x+=(tx-x)*.16;y+=(ty-y)*.16;k+=(tk-k)*.1;
    const still=Math.abs(tx-x)+Math.abs(ty-y)<.1&&Math.abs(tk-k)<.004;
    if(still&&!tk){k=0;c.hidden=true;raf=0;return}
    if(dpr!==devicePixelRatio){dpr=devicePixelRatio;c.width=c.height=Math.round(SIZE*dpr);c.style.width=c.style.height=SIZE+'px'}
    const doc=document.documentElement,L=Math.max(0,Math.min(doc.clientWidth-SIZE,Math.round(x-SIZE/2))),T=Math.max(0,Math.min(doc.scrollHeight-SIZE,Math.round(y-SIZE/2)));
    c.style.transform=`translate(${L}px,${T}px)`;c.hidden=false;
    g.setTransform(dpr,0,0,dpr,-L*dpr,-T*dpr);g.fillStyle='#fbfbf9';g.fillRect(L-1,T-1,SIZE+2,SIZE+2);g.fillStyle='rgba(35,31,32,.17)';
    const near=text.filter(q=>q[2]>L-40&&q[0]<L+SIZE+40&&q[3]>T-40&&q[1]<T+SIZE+40);
    for(let j=Math.floor(T/TILE);j*TILE<T+SIZE;j++)for(let i=Math.floor(L/TILE);i*TILE<L+SIZE;i++)for(const [a,b,r] of DOTS){
      let px=i*TILE+a,py=j*TILE+b;const dx=px-x,dy=py-y,d=Math.hypot(dx,dy);
      if(d<REACH&&d>.01){const f=(1-(d/REACH)**2)**2*Math.min(1,d/14)*LEAN*k*free(px,py,near);px+=dx/d*f;py+=dy/d*f}
      g.beginPath();g.arc(px,py,r,0,7);g.fill();
    }
    raf=still?0:requestAnimationFrame(draw);
  };
  const go=()=>{raf||=requestAnimationFrame(draw)};
  addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;tx=e.pageX;ty=e.pageY;if(k<.02&&!tk){x=tx;y=ty}tk=1;if(performance.now()-read>400)lines();go()},{passive:true});
  document.documentElement.addEventListener('pointerleave',()=>{tk=0;go()});
  addEventListener('scroll',()=>{tk=0;go()},{passive:true});
}
