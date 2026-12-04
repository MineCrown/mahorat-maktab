import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../styles/motion-polish.css';
gsap.registerPlugin(ScrollTrigger);
const selectors='.tortlik-panjarasi>.oddiy-karta,.uchlik-panjarasi>article,.dastur-panjarasi>article,.yangilik-panjarasi>article,.narx-grant-panjarasi>article,.project-card';
const cards=[...document.querySelectorAll(selectors)];
cards.forEach(card=>card.classList.add('motion-card'));
const media=gsap.matchMedia();
media.add('(prefers-reduced-motion: no-preference)',()=>{
  gsap.fromTo('.logo-qismi img',{y:-8,rotation:-6,scale:.9},{y:0,rotation:0,scale:1,duration:.8,ease:'back.out(1.4)',clearProps:'transform'});
  gsap.fromTo('.qahramon .tugmalar-qatori>a',{y:12},{y:0,stagger:.08,duration:.55,ease:'power3.out',clearProps:'transform'});
  const tweens=new Set();
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(({isIntersecting,target})=>{if(!isIntersecting)return;observer.unobserve(target);
      const index=[...target.parentElement.children].indexOf(target);
      const tween=gsap.fromTo(target,{y:26},{y:0,duration:.65,delay:Math.min(index*.07,.21),ease:'power3.out',clearProps:'transform',onComplete:()=>tweens.delete(tween)});tweens.add(tween);
    });
  },{threshold:0,rootMargin:'0px 0px -24px 0px'});
  [...cards,...document.querySelectorAll('.bolim-boshi h2,.school-gallery-heading')].forEach(el=>observer.observe(el));
  const images=gsap.utils.toArray('.ikkilik-panjarasi>.rasmli-karta img');
  images.forEach(el=>gsap.fromTo(el,{scale:1.045},{scale:1,duration:1,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 94%',once:true},clearProps:'transform'}));
  document.querySelectorAll('.brand-fill').forEach(el=>gsap.fromTo(el,{backgroundSize:'0% 100%'},{backgroundSize:'100% 100%',ease:'none',scrollTrigger:{trigger:el,start:'top 94%',end:'top 50%',scrub:.6}}));
  return()=>{observer.disconnect();tweens.forEach(t=>t.kill());};
});
media.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',()=>{
  const cleanup=[];
  cards.forEach(card=>{const move=e=>{const r=card.getBoundingClientRect();card.style.setProperty('--glow-x',`${e.clientX-r.left}px`);card.style.setProperty('--glow-y',`${e.clientY-r.top}px`)};card.addEventListener('pointermove',move);cleanup.push(()=>card.removeEventListener('pointermove',move));});
  return()=>cleanup.forEach(fn=>fn());
});
const progress=document.createElement('div');progress.className='reading-progress';progress.setAttribute('aria-hidden','true');document.body.append(progress);
ScrollTrigger.create({start:0,end:'max',onUpdate:self=>progress.style.transform=`scaleX(${self.progress})`});
window.addEventListener('load',()=>ScrollTrigger.refresh(),{once:true});
document.fonts.ready.then(()=>ScrollTrigger.refresh());
