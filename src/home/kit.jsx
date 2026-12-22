import { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'framer-motion';

export const ease = [.16, 1, .3, 1];
export const Arrow = () => <svg className="arrow" viewBox="0 0 22 12" aria-hidden="true"><path d="M1 6h19M15 1l5 5-5 5" /></svg>;

/* Smooth-scroll to a section; Lenis when it is running, native otherwise. Both honour scroll-padding-top (the header). */
export function scrollToId(id) {
  const target = document.getElementById(id); if (!target) return;
  if (window.__lenis) window.__lenis.scrollTo(target);
  else target.scrollIntoView({ behavior: 'smooth' });
}

/* Headline in two weights. The light part slides in, then the bold part swells from thin to extra-bold,
   letter by letter (Lexend is a variable font, so font-weight itself is what animates). */
export function Swell({ light, bold, as: Tag = 'h2', className = '', now = false }) {
  const ref = useRef(null); const seen = useInView(ref, { once: true, amount: .5 });
  let n = 0;
  return <Tag ref={ref} className={`swell ${className}${now || seen ? ' is-on' : ''}`} aria-label={`${light} ${bold}`}>
    <span className="swell__light" aria-hidden="true">{light}</span>{' '}
    <span className="swell__bold" aria-hidden="true">
      {bold.split(' ').map((word, w) => <span key={w}><span className="swell__word">{[...word].map((ch, c) => <i key={c} style={{ '--i': n++ }}>{ch}</i>)}</span>{' '}</span>)}
    </span>
  </Tag>;
}

/* A number that rolls to its next value. */
export function Rolling({ value, format = v => Math.round(v), from }) {
  const [shown, setShown] = useState(from ?? value); const current = useRef(from ?? value);
  const ref = useRef(null); const seen = useInView(ref, { once: true });
  useEffect(() => {
    if (!seen) return;
    const run = animate(current.current, value, { duration: .8, ease, onUpdate: v => { current.current = v; setShown(v); } });
    return () => run.stop();
  }, [value, seen]);
  return <span ref={ref}>{format(shown)}</span>;
}

/* Four slightly different wobble filters. CSS steps through them, so line art "boils" like hand-drawn animation. */
export const BoilFilters = () => <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
  {[1, 2, 3, 4].map(seed => <filter key={seed} id={`boil${seed}`} x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency=".022" numOctaves="2" seed={seed * 7} result="n" />
    <feDisplacementMap in="SourceGraphic" in2="n" scale="5" />
  </filter>)}
</svg>;
