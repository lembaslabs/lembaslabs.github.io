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
