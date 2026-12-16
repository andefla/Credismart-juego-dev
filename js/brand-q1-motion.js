import {loadMotionDependencies} from './fichaje-motion.js';

export async function mountBrandMotion(root, scroller) {
  await loadMotionDependencies();
  if (!root.isConnected) return () => {};
  const {gsap, ScrollTrigger} = globalThis;
  gsap.registerPlugin(ScrollTrigger);
  const context = gsap.matchMedia(root);
  context.add('(prefers-reduced-motion: no-preference)', () => {
    const scrub = (trigger, start = 'top bottom', end = 'top 16%') =>
      gsap.timeline({defaults:{ease:'none'}, scrollTrigger:{trigger, scroller, start, end, scrub:true, invalidateOnRefresh:true}});
    const opening = root.querySelector('.q1-opening');
    scrub(opening, 'top top', 'bottom 20%')
      .to(opening.querySelector('strong'), {yPercent:21, scale:.88, opacity:.38}, 0)
      .to(opening.querySelector('p'), {yPercent:-40, opacity:0}, 0);

    for (const stage of root.querySelectorAll('.q1-stage')) {
      const intro = scrub(stage);
      intro.from(stage.querySelector('.q1-image'), {scale:1.065, yPercent:8, clipPath:'inset(7% 2% 0 2%)'}, 0);
      intro.from(stage.querySelector('.q1-month'), {yPercent:25, xPercent:-4, scale:.93}, 0);
      const cutout = stage.querySelector('.q1-cutout');
      if (cutout) intro.from(cutout, {yPercent:14, xPercent:4}, 0);
    }

    const capacity = root.querySelector('.q1-capacity');
    scrub(capacity, 'top 95%', 'top 58%')
      .from(capacity.querySelector('strong'), {yPercent:18, scale:.86, opacity:.62});
    const close = root.querySelector('.q1-close');
    scrub(close, 'top 92%', 'top 30%')
      .from(close.querySelectorAll('h3 span'), {xPercent:-7, opacity:.45, stagger:.14});

    let frame;
    const refresh = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    };
    const observer = new ResizeObserver(refresh);
    observer.observe(scroller);
    root.addEventListener('load', refresh, true);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      root.removeEventListener('load', refresh, true);
    };
  });
  return () => context.revert();
}
