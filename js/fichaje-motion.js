import {scoreText} from './fichaje-story.js';

let dependencies;

function script(file) {
  return new Promise((resolve, reject) => {
    const tag = document.createElement('script');
    tag.src = new URL(`./vendor/${file}.min.js`, import.meta.url);
    tag.addEventListener('load', resolve, {once: true});
    tag.addEventListener('error', () => {
      tag.remove();
      reject(new Error(`No se pudo cargar ${file}.`));
    }, {once: true});
    document.head.append(tag);
  });
}

export function loadMotionDependencies() {
  if (!dependencies) {
    const core = globalThis.gsap ? Promise.resolve() : script('gsap');
    dependencies = core.then(() => script('ScrollTrigger')).catch((error) => {
      dependencies = undefined;
      throw error;
    });
  }
  return dependencies;
}

export function mountMotion(root, scroller) {
  const {gsap, ScrollTrigger} = globalThis;
  gsap.registerPlugin(ScrollTrigger);
  const modes = gsap.matchMedia(root);
  modes.add({
    compact: '(max-width: 650px) and (prefers-reduced-motion: no-preference)',
    wide: '(min-width: 651px) and (prefers-reduced-motion: no-preference)'
  }, ({conditions}) => {
    root.classList.add('fn-motion');
    const compact = conditions.compact;
    const stages = [...root.querySelectorAll('.fn-stage')];
    const select = (stage) => gsap.utils.selector(stage);
    function scene(index, start, end) {
      return gsap.timeline({
        defaults: {ease: 'none'},
        scrollTrigger: {
          trigger: stages[index].parentElement,
          scroller, start, end,
          scrub: true,
          invalidateOnRefresh: true
        }
      });
    }

    const opening = select(stages[0]);
    scene(0, 'top top', 'bottom bottom')
      .to(opening('.fn-texture'), {scale: 1.1, yPercent: -4, duration: 1}, 0)
      .to(opening('.fn-label'), {xPercent: compact ? 15 : -14, yPercent: -30, scale: 1.24, rotation: 7, duration: .84}, 0)
      .to(opening('.fn-fans'), {yPercent: compact ? 18 : -10, xPercent: compact ? -7 : -16, scale: 1.14, duration: 1}, 0)
      .to(opening('.fn-line > span'), {yPercent: -117, stagger: .055, duration: .46}, .28)
      .to(opening('.fn-ink'), {clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)', duration: .65}, .35)
      .to(opening('.fn-mark, .fn-opening-foot'), {opacity: 0, duration: .35}, .5);

    const challenge = select(stages[1]);
    scene(1, 'top bottom', 'top top')
      .from(challenge('.fn-number'), {scale: .54, xPercent: -40, duration: 1}, 0)
      .fromTo(challenge('.fn-challenge-photo'),
        {clipPath: 'polygon(60% 20%, 100% 10%, 100% 70%, 60% 84%)'},
        {clipPath: 'polygon(12% 0%, 100% 0%, 100% 100%, 0% 100%)', duration: 1}, 0)
      .from(challenge('.fn-photo'), {scale: 1.22, xPercent: 6, duration: 1}, 0);
    scene(1, 'top top', 'bottom bottom')
      .to(challenge('.fn-number'), {xPercent: compact ? -7 : -17, scale: 1.1, duration: 1}, 0)
      .to(challenge('.fn-photo'), {scale: 1.12, xPercent: -4, duration: 1}, 0)
      .to(challenge('.fn-challenge-rule'), {xPercent: -28, duration: 1}, 0);

    const insight = select(stages[2]);
    scene(2, 'top bottom', 'top top')
      .fromTo(insight('.fn-insight-photo'),
        {clipPath: 'polygon(0% 43%, 100% 24%, 100% 52%, 0% 69%)'},
        {clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)', duration: 1}, 0)
      .from(insight('.fn-insight-photo .fn-photo'), {scale: 1.2, yPercent: 8, duration: 1}, 0)
      .from(insight('.fn-insight-strip'), {yPercent: 45, xPercent: 18, duration: 1}, 0)
      .fromTo(insight('.fn-insight-flash'),
        {clipPath: 'inset(0 100% 0 0)'}, {clipPath: 'inset(0 0% 0 0)', duration: .62}, .38);
    scene(2, 'top top', 'bottom bottom')
      .to(insight('.fn-insight-photo .fn-photo'), {yPercent: compact ? -3 : -6, scale: 1.12, duration: 1}, 0)
      .to(insight('.fn-insight-strip'), {xPercent: -11, yPercent: -10, duration: 1}, 0);

    const tracks = [
      ['.fn-play','.fn-play-label',{scale:.84, rotation:-9, yPercent:15}],
      ['.fn-field','.fn-route-photo',{yPercent:12, scale:.96, clipPath:'inset(8% 10% 16% 4%)'}],
      ['.fn-goal','.fn-goal-photo',{xPercent:-8, scale:.88}],
      ['.fn-scoreboard','.fn-story-head',{yPercent:18, clipPath:'inset(0 6% 12% 0)'}],
      ['.fn-legacy','.fn-legacy-collage',{yPercent:7, scale:.94}]
    ];
    for (const [section,layer,from] of tracks) {
      const target = root.querySelector(section);
      gsap.from(target.querySelector(layer), {
        ...from, ease:'none',
        scrollTrigger:{trigger:target,scroller,start:'top bottom',end:'top 24%',scrub:true,invalidateOnRefresh:true}
      });
    }
    const scoreboard = root.querySelector('.fn-scoreboard');
    const scores = [...scoreboard.querySelectorAll('[data-score]')];
    if (!scoreboard.dataset.counted) {
      const count = gsap.timeline({paused:true,defaults:{duration:.72,ease:'power2.out'}});
      for (const [index,node] of scores.entries()) {
        const final = Number(node.dataset.score);
        const amount = {value:0};
        count.to(amount,{value:final,onUpdate:() => {
          node.textContent = scoreText(Math.round(amount.value),node.dataset.prefix);
        }},index*.04);
      }
      ScrollTrigger.create({trigger:scoreboard,scroller,start:'top 65%',once:true,onEnter:() => {
        scoreboard.dataset.counted = 'true';
        count.play();
      }});
    }

    let frame = 0;
    const refresh = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    };
    const resize = new ResizeObserver(refresh);
    resize.observe(scroller);
    root.addEventListener('load', refresh, true);
    refresh();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      root.removeEventListener('load', refresh, true);
      for (const node of scores) node.textContent = scoreText(Number(node.dataset.score),node.dataset.prefix);
      root.classList.remove('fn-motion');
    };
  });
  return () => modes.revert();
}
