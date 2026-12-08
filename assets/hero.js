(()=>{'use strict';
const hero=document.querySelector('[data-hero-slider]');if(!hero)return;
const slides=[...hero.querySelectorAll('.hero-slide')],copy=hero.querySelector('.hero-copy'),title=copy.querySelector('h1 [data-i18n]'),text=copy.querySelector('p [data-i18n]'),dotsBox=hero.querySelector('.hero-dots');
const DELAY=20000,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;let cur=0,timer,busy=false;
const langIdx=()=>Math.max(0,['pt-BR','es','en'].indexOf(document.documentElement.lang));
function fill(el,key){el.dataset.i18n=key;const v=((window.translations||{})[key]||[])[langIdx()]||'';el.replaceChildren(...v.split('<br>').flatMap((s,i)=>i?[document.createElement('br'),document.createTextNode(s)]:[document.createTextNode(s)]))}
function load(img){if(img&&img.dataset.src&&!img.getAttribute('src')){img.decoding='async';img.src=img.dataset.src}}
const dots=slides.map((s,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',`Foto ${i+1}`);b.setAttribute('aria-current',String(i===0));b.addEventListener('click',()=>{go(i);start()});dotsBox.appendChild(b);return b});
function go(n){n=(n+slides.length)%slides.length;if(n===cur||busy)return;const next=slides[n];load(next);busy=true;
const show=()=>{slides[cur].classList.remove('is-active');next.classList.add('is-active');copy.classList.add('is-out');
setTimeout(()=>{fill(title,next.dataset.title);fill(text,next.dataset.text);copy.classList.remove('is-out')},reduce?0:500);
cur=n;dots.forEach((d,i)=>d.setAttribute('aria-current',String(i===cur)));busy=false;load(slides[(cur+1)%slides.length])};
if(next.complete&&next.naturalWidth)show();else{next.addEventListener('load',show,{once:true});next.addEventListener('error',()=>{busy=false},{once:true})}}
function start(){clearInterval(timer);timer=setInterval(()=>go(cur+1),DELAY)}
document.addEventListener('visibilitychange',()=>{document.hidden?clearInterval(timer):start()});
let x0=null,y0=null;hero.addEventListener('touchstart',e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
hero.addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)){go(cur+(dx<0?1:-1));start()}},{passive:true});
if(document.readyState==='complete')load(slides[1]);else addEventListener('load',()=>load(slides[1]));
start();
})();
