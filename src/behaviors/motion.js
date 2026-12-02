import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
const media = gsap.matchMedia();
media.add('(prefers-reduced-motion: no-preference)', () => {
  gsap.utils.toArray('.bolim-boshi h2, .school-gallery-heading').forEach(element => {
    gsap.from(element, { y: 24, opacity: 0, duration: .65, ease: 'power3.out', scrollTrigger: { trigger: element, start: 'top 92%', once: true } });
  });
});
window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
