(() => {
  'use strict';
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const desktop = matchMedia('(hover: hover) and (pointer: fine) and (min-width: 851px)');
  const root = document.documentElement;
  const home = document.getElementById('home');
  const reveals = [...document.querySelectorAll('#home .intro > *, #home .chapter > *, #home .route > *, #home .closing > *')];
  const art = [...document.querySelectorAll('.photo img,.chapter .picture img,.closing-art')];
  let observer, frame = 0;
  const clear = () => { observer?.disconnect(); root.classList.remove('motion-ready'); reveals.forEach(el=>el.classList.remove('reveal','is-visible')); art.forEach(el=>el.style.removeProperty('--parallax-y')); };
  function scrollArt() {
    frame=0;
    if(motion.matches || !desktop.matches || home.hidden) return;
    const h=innerHeight;
    art.forEach(el=>{const r=el.parentElement.getBoundingClientRect(); if(r.bottom<0 || r.top>h) return; const y=Math.max(-12,Math.min(12,(h/2-r.top-r.height/2)*.028));el.style.setProperty('--parallax-y',`${y.toFixed(2)}px`);});
  }
  function schedule(){if(!frame) frame=requestAnimationFrame(scrollArt);}
  function page(){
    if(motion.matches) return;
    const current = !document.getElementById('work').hidden ? document.getElementById('exercise') : !document.getElementById('transition').hidden ? document.querySelector('#transition .section') : null;
    if(current){current.classList.remove('page-enter');void current.offsetWidth;current.querySelectorAll('.field').forEach((el,i)=>el.style.setProperty('--field-delay',`${Math.min(i*45,180)}ms`));current.classList.add('page-enter');}
    if(!home.hidden){reveals.forEach(el=>{if(el.getBoundingClientRect().top<innerHeight && el.getBoundingClientRect().bottom>=0)el.classList.add('is-visible');});schedule();}
  }
  function init(){
    clear(); if(motion.matches) return;
    root.classList.add('motion-ready');
    document.querySelectorAll('.hero-content > *').forEach((el,i)=>el.style.setProperty('--hero-delay',`${80+i*105}ms`));
    art.forEach(el=>el.classList.add('parallax-art'));
    if('IntersectionObserver' in window){
      observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}}),{threshold:0,rootMargin:'0px 0px -35px 0px'});
      reveals.forEach((el,i)=>{el.classList.add('reveal');el.style.setProperty('--reveal-delay',`${i%2*90}ms`);observer.observe(el);});
    }
    page();
  }
  addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule,{passive:true});addEventListener('hashchange',()=>requestAnimationFrame(page));
  motion.addEventListener?.('change',init);desktop.addEventListener?.('change',()=>{art.forEach(el=>el.style.removeProperty('--parallax-y'));schedule();});
  init();
})();
