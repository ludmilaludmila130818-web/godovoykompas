(()=>{'use strict';
const media=matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
const root=document.documentElement,home=document.querySelector('#home'),hero=document.querySelector('.hero');
const pointer=document.createElement('div');pointer.id='north-pointer';pointer.setAttribute('aria-hidden','true');pointer.innerHTML='<span class="north-star"><svg viewBox="0 0 40 40" aria-hidden="true"><path fill="#f3d9a7" stroke="#fff0cc" stroke-width=".6" d="M20 1 Q23 17 39 20 Q23 23 20 39 Q17 23 1 20 Q17 17 20 1Z"/><circle cx="20" cy="20" r="2" fill="#fff9e8"/></svg></span><span class="north-label">Открыть</span>';document.body.append(pointer);
const photos=[...document.querySelectorAll('.photo,.chapter .picture,.closing')];photos.forEach(e=>e.classList.add('north-lit'));hero.classList.add('north-lit');
let x=0,y=0,px=0,py=0,raf=0,active=false,lit=null,mag=null;
function clearLight(){if(lit)lit.style.removeProperty('--light-on');lit=null}
function clearMag(){if(mag){mag.style.removeProperty('--mag-x');mag.style.removeProperty('--mag-y');mag.classList.remove('north-magnetic')}mag=null}
function hide(){active=false;root.classList.remove('north-active');pointer.dataset.down='false';if(raf)cancelAnimationFrame(raf);raf=0;clearLight();clearMag()}
function frame(){raf=0;if(!active)return;px+=(x-px)*.36;py+=(y-py)*.36;pointer.style.transform=`translate3d(${px-26}px,${py-26}px,0)`;if(Math.abs(x-px)+Math.abs(y-py)>.12)raf=requestAnimationFrame(frame)}
function move(e){if(!media.matches||e.pointerType!=='mouse'||home.hidden){hide();return}const t=e.target;if(!(t instanceof Element)||t.closest('textarea,input,select,[contenteditable],iframe')){hide();return}
const chapter=t.closest('a[href^="#chapter-"],a[href="#transition"]');const inHero=!!t.closest('.hero')||!!t.closest('header');const custom=inHero||!!chapter;
const photo=t.closest('.photo,.chapter .picture,.closing')||(t.closest('.hero-art')?hero:null);
if(photo!==lit){clearLight();lit=photo}if(lit){const r=lit.getBoundingClientRect();lit.style.setProperty('--light-x',`${e.clientX-r.left}px`);lit.style.setProperty('--light-y',`${e.clientY-r.top}px`);lit.style.setProperty('--light-on','1')}
const button=t.closest('.btn:not(:disabled)');if(button!==mag){clearMag();mag=button;if(mag)mag.classList.add('north-magnetic')}if(mag){const r=mag.getBoundingClientRect(),clamp=v=>Math.max(-8,Math.min(8,v));mag.style.setProperty('--mag-x',`${clamp((e.clientX-r.left-r.width/2)*.12)}px`);mag.style.setProperty('--mag-y',`${clamp((e.clientY-r.top-r.height/2)*.18)}px`)}
if(!custom){active=false;root.classList.remove('north-active');if(raf)cancelAnimationFrame(raf);raf=0;return}
x=e.clientX;y=e.clientY;pointer.dataset.mode=chapter?'chapter':'star';if(!active){px=x;py=y;active=true;root.classList.add('north-active')}if(!raf)raf=requestAnimationFrame(frame)}
addEventListener('pointermove',move,{passive:true});addEventListener('pointerdown',()=>{pointer.dataset.down='true'},{passive:true});addEventListener('pointerup',()=>{pointer.dataset.down='false'},{passive:true});document.documentElement.addEventListener('pointerleave',hide);addEventListener('blur',hide);addEventListener('hashchange',hide);addEventListener('scroll',hide,{passive:true});media.addEventListener('change',hide);document.addEventListener('visibilitychange',hide);document.addEventListener('focusin',e=>{if(e.target.matches('textarea,input,select,[contenteditable]'))hide()});
})();
