import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import Doodle from './doodles';
import { Arrow, Swell, ease, scrollToId } from './kit';

const inks = [['blue', '#1f3fe0'], ['red', '#ee432d'], ['green', '#0e7a50'], ['black', '#11152b']];

/* a sketch on the board that drifts a little as the pointer moves */
function Sketch({ name, ink, depth, mx, my, delay }) {
  const x = useTransform(mx, v => v * depth); const y = useTransform(my, v => v * depth);
  return <motion.div className={`hero__sketch hero__sketch--${name}`} style={{ x, y, '--stroke': ink }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .01, delay }}>
    <Doodle name={name} now delay={delay} />
  </motion.div>;
}

/* The first screen is a whiteboard. A blue scribble covers it, is wiped away, and the headline is left behind.
   Pick a marker from the tray to write on it; the duster wipes it clean. */
export default function Hero() {
  const host = useRef(null); const canvas = useRef(null); const duster = useRef(null); const pen = useRef('#1f3fe0');
  const [ink, setInk] = useState(() => window.matchMedia('(hover:hover)').matches ? '#1f3fe0' : null);
  const [written, setWritten] = useState(false); const [wiping, setWiping] = useState(false);
  const mx = useSpring(useMotionValue(0), { stiffness: 60, damping: 16 });
  const my = useSpring(useMotionValue(0), { stiffness: 60, damping: 16 });
  useEffect(() => { pen.current = ink; }, [ink]);

  useEffect(() => {
    const el = host.current; const c = canvas.current; const ctx = c.getContext('2d');
    let last = null; let w = 0, h = 0;
    const fit = () => {
      const r = c.getBoundingClientRect(); const d = Math.min(window.devicePixelRatio || 1, 2);
      if (Math.round(r.width) === w && Math.round(r.height) === h) return;
      w = Math.round(r.width); h = Math.round(r.height);
      c.width = w * d; c.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0); ctx.lineCap = ctx.lineJoin = 'round';
    };
    const at = e => { const r = c.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    const stroke = (a, b) => { ctx.strokeStyle = pen.current; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); };
    const down = e => { if (!pen.current || e.button !== 0 || e.target.closest('a,button')) return; e.preventDefault(); last = at(e); stroke(last, last); setWritten(true); };
    const move = e => {
      const p = at(e); if (e.pointerType === 'mouse') { mx.set(-(p.x / w - .5) * 2); my.set(-(p.y / h - .5) * 2); }
      if (last) { stroke(last, p); last = p; }
    };
    const up = () => { last = null; };
    fit(); const ro = new ResizeObserver(fit); ro.observe(c);
    el.addEventListener('pointerdown', down); el.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
    return () => { ro.disconnect(); el.removeEventListener('pointerdown', down); el.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up); };
  }, []);

  /* the duster leaves the tray, sweeps the board in four passes and goes home */
  function wipe() {
    if (wiping) return; setWiping(true);
    const c = canvas.current; const box = c.getBoundingClientRect(); const d = duster.current; const r = d.getBoundingClientRect();
    const home = { x: r.left - box.left + r.width / 2, y: r.top - box.top + r.height / 2 };
    const rows = 4; const stops = [home];
    for (let i = 0; i < rows; i++) { const y = box.height * (1 - (i + .5) / rows); const ltr = i % 2; stops.push({ x: ltr ? 40 : box.width - 40, y }, { x: ltr ? box.width - 40 : 40, y }); }
    stops.push(home);
    const ctx = c.getContext('2d'); const t0 = performance.now(); const total = 1600; let prev = home;
    const step = now => {
      const t = Math.min(Math.max(now - t0, 0) / total, 1); const k = t * (stops.length - 1); const i = Math.min(Math.floor(k), stops.length - 2); const f = k - i;
      const p = { x: stops[i].x + (stops[i + 1].x - stops[i].x) * f, y: stops[i].y + (stops[i + 1].y - stops[i].y) * f };
      d.style.transform = t < 1 ? `translate(${p.x - home.x}px,${p.y - home.y}px) scale(1.5) rotate(${Math.sin(now / 45) * 8}deg)` : '';
      ctx.save(); ctx.globalCompositeOperation = 'destination-out'; ctx.lineWidth = box.height / rows + 60;
      ctx.beginPath(); ctx.moveTo(prev.x, prev.y); ctx.lineTo(p.x, p.y); ctx.stroke(); ctx.restore(); prev = p;
      if (t < 1) requestAnimationFrame(step);
      else { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, c.width, c.height); ctx.restore(); setWiping(false); setWritten(false); }
    };
    requestAnimationFrame(step);
  }

  const touch = !window.matchMedia('(hover:hover)').matches;
  const hint = written ? 'Click the duster to wipe it' : touch ? (ink ? 'Now write. Tap the marker to stop' : 'Pick a marker and write') : 'Pick a marker, write on the board';
  const rise = i => ({ initial: { y: 26, opacity: 0 }, animate: { y: 0, opacity: 1 }, transition: { duration: .8, delay: 1.7 + i * .1, ease } });
  return <section className="hero" id="top">
    <div className={'wboard' + (ink ? ' is-writing' : '')} ref={host}>
      <i className="cap" /><i className="cap" /><i className="cap" /><i className="cap" />
      <Sketch name="stand" ink="var(--blue)" depth={18} mx={mx} my={my} delay={1.7} />
      <Sketch name="chair" ink="var(--red)" depth={12} mx={mx} my={my} delay={2} />
      <Sketch name="speaker" ink="var(--green)" depth={24} mx={mx} my={my} delay={2.3} />
      <div className="hero__copy">
        <div className="hero__head">
          <Swell as="h1" now light="Big ideas need" bold="a bigger board." />
          <svg className="hero__under" viewBox="0 0 600 40" aria-hidden="true"><path pathLength="1" d="M8 24q120-20 250-14t330 2q-160 4-300 20" /></svg>
        </div>
        <motion.p {...rise(0)}>We make boards in Nagpur, and supply schools and offices with the furniture, fire safety and sound to go with them.</motion.p>
        <motion.div className="hero__cta" {...rise(1)}>
          <a className="btn" href="#boards" onClick={e => { e.preventDefault(); scrollToId('boards'); }}>See the boards <Arrow /></a>
          <a className="btn btn--line" href="#price" onClick={e => { e.preventDefault(); scrollToId('price'); }}>Check a price</a>
        </motion.div>
      </div>
      <canvas ref={canvas} className="hero__ink" aria-hidden="true" />
      <svg className="hero__scribble" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true">
        <path pathLength="1" d="M-60 30 1060 0-60 130 1060 110-60 240 1060 220-60 350 1060 330-60 460 1060 440-60 570 1060 560-60 640" />
      </svg>
      <div className="tray">
        <span className="hand tray__hint" aria-live="polite">{hint}</span>
        {inks.map(([name, value]) => <button key={name} type="button" className="pen" style={{ '--pen': value }} aria-pressed={ink === value} aria-label={`Write with the ${name} marker`} onClick={() => setInk(touch && ink === value ? null : value)}><i /></button>)}
        <button ref={duster} type="button" className="duster" onClick={wipe} aria-label="Wipe the board clean"><i /></button>
      </div>
    </div>
  </section>;
}
