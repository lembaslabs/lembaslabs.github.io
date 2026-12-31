matchMedia('(prefers-reduced-motion:reduce)').matches||document.documentElement.classList.add('mo');
{
  const b=document.querySelector('.copy'),s=document.querySelector('[role=status]');let t;
  b.addEventListener('click',async()=>{
    const m='lrgrant315@gmail.com';
    try{await navigator.clipboard.writeText(m)}catch{
      const i=document.createElement('textarea');i.value=m;i.readOnly=true;i.style.cssText='position:fixed;top:0;opacity:0';document.body.append(i);i.select();
      const ok=document.execCommand('copy');i.remove();b.focus({preventScroll:true});
      if(!ok){s.textContent='Couldn’t copy. The address is '+m;return}
    }
    b.classList.add('done');s.textContent='Email address copied';clearTimeout(t);t=setTimeout(()=>{b.classList.remove('done');s.textContent=''},1800);
  });
}
{const io=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);e.target.classList.add('on')}}),{rootMargin:'0px 0px -12% 0px',threshold:.4});document.querySelectorAll('.fn,.land').forEach(e=>io.observe(e));{const f=document.querySelector('.fl');if(f){const c=[...f.querySelectorAll('.fc')],t=f.querySelector('.tap');let used=0;const set=(b,v)=>{b.setAttribute('aria-pressed',v);b.setAttribute('aria-label',v?b.dataset.q+': '+b.dataset.a:b.dataset.q);const all=c.every(x=>x.getAttribute('aria-pressed')=='true');t.setAttribute('aria-pressed',all);t.setAttribute('aria-label',all?'Hide answers':'Show all answers')};
c.forEach(b=>b.onclick=()=>{used=1;set(b,b.getAttribute('aria-pressed')!='true')});t.onclick=()=>{used=1;const v=t.getAttribute('aria-pressed')!='true';c.forEach(b=>set(b,v))};
new IntersectionObserver((l,o)=>{if(l[0].isIntersecting){o.disconnect();setTimeout(()=>used||set(c[0],true),500)}},{threshold:.6}).observe(f.querySelector('.fg'))}}}
