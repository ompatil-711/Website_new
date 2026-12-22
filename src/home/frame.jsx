import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Arrow } from './kit';
import { EMAIL, INSTAGRAM, PHONE_1, PHONE_2, nav, tel } from './info';
import { groups } from '../../ecommerce/src/products';

export const Logo = ({ href = '#top', note, onClick }) => <a className="logo" href={href} onClick={onClick}>
  <svg viewBox="0 0 48 48" aria-hidden="true"><rect className="logo__tile" width="48" height="48" rx="10" /><path className="logo__p" fillRule="evenodd" d="M13 38V10h13a10 10 0 0 1 0 20h-5.5v8zM20.5 16v8H26a4 4 0 0 0 0-8z" /><rect className="logo__pen" x="26" y="33" width="12" height="5" rx="2.5" /></svg>
  <span>Paradise <em>{note ?? 'Enterprise'}</em></span>
</a>;

export function Header() {
  const [open, setOpen] = useState(false); const [active, setActive] = useState('');
  useEffect(() => {
    const io = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }), { rootMargin: '-45% 0px -50% 0px' });
    ['top', ...nav.map(n => n[0]), 'faq', 'contact'].forEach(id => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    const lenis = window.__lenis; if (open) lenis?.stop(); else lenis?.start();
    document.body.style.overflow = open ? 'hidden' : '';
    const key = e => e.key === 'Escape' && setOpen(false); document.addEventListener('keydown', key);
    return () => { document.body.style.overflow = ''; document.removeEventListener('keydown', key); };
  }, [open]);
  return <>
    <header className="hdr"><a className="skip" href="#main">Skip to content</a>
      <div className="wrap hdr__in">
        <Logo onClick={() => setOpen(false)} />
        <nav aria-label="Main">
          {nav.map(([id, label]) => <a key={id} href={`#${id}`} className={active === id ? 'is-on' : ''} aria-current={active === id ? 'true' : undefined}>{label}<svg viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M2 6q24-6 48-2t48 0" /></svg></a>)}
          <a href="/ecommerce/">Shop<svg viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M2 6q24-6 48-2t48 0" /></svg></a>
        </nav>
        <a className="btn hdr__cta" href="#contact">Get a quote</a>
        <button className={'hdr__menu' + (open ? ' is-open' : '')} type="button" aria-expanded={open} aria-controls="menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}><i /><i /></button>
      </div>
    </header>
    <AnimatePresence>{open && <motion.nav id="menu" className="menu" aria-label="Menu" initial={{ clipPath: 'inset(0 0 100% 0)' }} animate={{ clipPath: 'inset(0 0 0% 0)' }} exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: .5, ease: [.7, 0, .2, 1] }}>
      {[...nav.map(([id, label]) => [`#${id}`, label]), ['/ecommerce/', 'Shop'], ['#contact', 'Get a quote']].map(([href, label], i) =>
        <motion.a key={href} href={href} onClick={() => setOpen(false)} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: .18 + i * .05, duration: .45 }}>{label}</motion.a>)}
      <a className="menu__call" href={tel(PHONE_1)}>Call {PHONE_1}</a>
    </motion.nav>}</AnimatePresence>
  </>;
}

/* phones: call and quote stay within reach of the thumb */
export function MobileBar() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    let atForm = false; const update = () => setOn(!atForm && window.scrollY > window.innerHeight * .7);
    const io = new IntersectionObserver(([e]) => { atForm = e.isIntersecting || e.boundingClientRect.top < 0; update(); }, { threshold: .05 });
    const el = document.getElementById('contact'); if (el) io.observe(el);
    window.addEventListener('scroll', update, { passive: true });
    return () => { io.disconnect(); window.removeEventListener('scroll', update); };
  }, []);
  return <div className={'mbar' + (on ? ' is-on' : '')} inert={!on}><a className="btn btn--line" href={tel(PHONE_1)}>Call us</a><a className="btn" href="#contact">Get a quote <Arrow /></a></div>;
}

/* the name in giant letters: each one gets heavier as the pointer comes near, and a wave runs through it when nobody is there */
function BigName() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current; const letters = [...el.children]; let px = null; let raf = 0; let live = false; const now = letters.map(() => 200);
    const tick = t => {
      const r = el.getBoundingClientRect();
      letters.forEach((letter, i) => {
        const centre = r.left + r.width * (i + .5) / letters.length;
        const near = px === null ? (Math.sin(t / 700 - i * .7) + 1) / 2 : Math.max(0, 1 - Math.abs(px - centre) / (r.width * .32));
        now[i] += (150 + near * 750 - now[i]) * .12; letter.style.fontWeight = Math.round(now[i]);
      });
      if (live) raf = requestAnimationFrame(tick);
    };
    const move = e => { if (e.pointerType !== 'touch') px = e.clientX; }; const leave = () => { px = null; };
    const io = new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); live = e.isIntersecting; if (live) raf = requestAnimationFrame(tick); }); io.observe(el);
    const zone = el.closest('footer'); zone.addEventListener('pointermove', move); zone.addEventListener('pointerleave', leave);
    return () => { live = false; cancelAnimationFrame(raf); io.disconnect(); zone.removeEventListener('pointermove', move); zone.removeEventListener('pointerleave', leave); };
  }, []);
  return <div className="bigname" ref={ref} aria-hidden="true">{[...'paradise'].map((ch, i) => <span key={i}>{ch}</span>)}</div>;
}

export function Footer() {
  return <footer className="ftr">
    <div className="wrap ftr__in">
      <p>You reached the bottom of the board. Time to wipe it and start a new idea.</p>
      <nav aria-label="Products">{groups.map(g => <a key={g.id} href={`/ecommerce/#group/${g.id}`}>{g.name}</a>)}</nav>
      <nav aria-label="Site">{nav.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}<a href="/ecommerce/">Shop</a></nav>
      <div className="ftr__contact"><a href={tel(PHONE_1)}>{PHONE_1}</a><a href={tel(PHONE_2)}>{PHONE_2}</a><a href={`mailto:${EMAIL}`}>{EMAIL}</a><a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">Instagram</a></div>
    </div>
    <BigName />
    <div className="wrap ftr__base">© {new Date().getFullYear()} Paradise Enterprise, Nagpur, Maharashtra</div>
  </footer>;
}
