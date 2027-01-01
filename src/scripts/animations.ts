import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/** GSAP names for the strong curves: entrances decelerate, drawing eases at both ends. */
const ENTER = 'power4.out';
const DRAW = 'power3.inOut';

/**
 * Motion for the home page. Everything is visible without it: elements are only
 * held back here, when they are still below the fold and motion is welcome.
 * matchMedia undoes it all for reduced motion and for printing.
 */
export function initAnimations(): void {
  gsap.registerPlugin(ScrollTrigger);

  gsap.matchMedia().add('screen and (prefers-reduced-motion: no-preference)', () => {
    introduceHeroMark();
    completeServiceMarks();
    revealText();
    settlePhoto();
  });
}

const isBelowFold = (element: Element): boolean =>
  element.getBoundingClientRect().top > window.innerHeight;

interface Assembly {
  /** Multiplies every duration and offset. */
  readonly pace: number;
  /** Distance the dot and the check travel, in the units of the mark's grid. */
  readonly travel: number;
}

/** Person, then ring, then check: the order in which a credit request advances. */
function assembleMark(mark: Element, { pace, travel }: Assembly): gsap.core.Timeline {
  const timeline = gsap.timeline({ paused: true });
  const dot = mark.querySelector('[data-mark-dot]');
  const sweep = mark.querySelector<SVGPathElement>('[data-mark-sweep]');
  const check = mark.querySelector('[data-mark-check]');

  timeline.from(dot, { y: -travel, opacity: 0, duration: 0.5 * pace, ease: ENTER }, 0);

  if (sweep) {
    const length = sweep.getTotalLength();
    timeline.fromTo(
      sweep,
      { strokeDasharray: length, strokeDashoffset: length },
      { strokeDashoffset: 0, duration: 0.9 * pace, ease: DRAW, clearProps: 'strokeDasharray,strokeDashoffset' },
      0.15 * pace,
    );
  }

  if (check) {
    timeline.from(check, { y: -travel, opacity: 0, duration: 0.6 * pace, ease: ENTER }, 0.7 * pace);
  }

  return timeline;
}

function introduceHeroMark(): void {
  const mark = document.querySelector<SVGElement>('.hero-mark');
  // Already shown by the CSS fallback: replaying the intro now would be a flash.
  if (!mark || getComputedStyle(mark).visibility === 'visible') return;

  const timeline = assembleMark(mark, { pace: 1, travel: 36 });
  gsap.set(mark, { visibility: 'visible', animation: 'none' });
  timeline.play();
  // The intro is a one-off: nothing may hide the mark again, on paper or back on screen.
  document.documentElement.classList.remove('motion');
}

function completeServiceMarks(): void {
  const timelines = new Map<Element, gsap.core.Timeline>();
  for (const step of gsap.utils.toArray<HTMLElement>('[data-step]')) {
    const mark = step.querySelector('svg');
    if (mark && isBelowFold(step)) timelines.set(step, assembleMark(mark, { pace: 0.8, travel: 24 }));
  }

  // Side by side they play one after another; stacked on a phone, each waits for its turn.
  ScrollTrigger.batch([...timelines.keys()], {
    start: 'top 78%',
    once: true,
    onEnter: (steps) => {
      steps.forEach((step, index) => timelines.get(step)?.delay(index * 0.22).restart(true));
    },
  });
}

function revealText(): void {
  const targets = gsap.utils.toArray<HTMLElement>('[data-reveal]').filter(isBelowFold);
  gsap.set(targets, { y: 20, opacity: 0 });

  ScrollTrigger.batch(targets, {
    start: 'top 90%',
    once: true,
    onEnter: (batch) => {
      gsap.to(batch, {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: ENTER,
        stagger: 0.07,
        clearProps: 'transform,opacity',
      });
    },
  });
}

/** The photo eases from slightly enlarged to its natural size as it crosses the screen. */
function settlePhoto(): void {
  const frame = document.querySelector('[data-photo]');
  const image = frame?.querySelector('img');
  if (!frame || !image) return;

  gsap.fromTo(
    image,
    { scale: 1.08 },
    { scale: 1, ease: 'none', scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom 60%', scrub: true } },
  );
}
