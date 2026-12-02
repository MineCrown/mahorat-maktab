import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
const media = gsap.matchMedia();
media.add('(prefers-reduced-motion: no-preference)', () => {
  gsap.utils.toArray('.bolim-boshi h2, .school-gallery-heading').forEach(element => {
    gsap.from(element, { y: 38, opacity: 0, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: element, start: 'top 93%', once: true } });
  });
  gsap.utils.toArray('.ikkilik-panjarasi > .rasmli-karta, .ilova-media').forEach(element => {
    gsap.fromTo(element, {clipPath:'inset(12% 0 12% 0 round 28px)'}, {clipPath:'inset(0% 0 0% 0 round 28px)',duration:1.1,ease:'power3.out',scrollTrigger:{trigger:element,start:'top 88%',once:true}});
  });
  gsap.utils.toArray('.narx-jadvali').forEach(element => {
    gsap.from(element.children,{x:30,opacity:0,stagger:.12,duration:.7,ease:'power3.out',scrollTrigger:{trigger:element,start:'top 90%',once:true}});
  });
  gsap.from('.hero-photo-caption > *',{y:24,opacity:0,stagger:.15,duration:.8,delay:.3,ease:'power3.out'});
});
window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
document.fonts.ready.then(() => ScrollTrigger.refresh());
