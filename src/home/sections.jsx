import { useEffect, useRef, useState } from 'react';
import { motion, useAnimationFrame, useInView, useMotionValue, useScroll, useSpring, useTransform, useVelocity } from 'framer-motion';
import { Arrow, Rolling, Swell, ease } from './kit';
import { EMAIL, MAPS, PHONE_1, PHONE_2, tel } from './info';
import { groupById, groups, productsIn } from '../../ecommerce/src/products';
import ProductImage from '../../ecommerce/src/ProductImage';

/* ───────── everything that is not a board: five cards that flood with colour on hover ───────── */
const cards = [['furniture', 'blue'], ['stands', 'red'], ['fire', 'green'], ['sound', 'blue'], ['essentials', 'red']];
/* the card's photo changes by itself; pointing at a product name shows that product */
function Card({ id, hue, i }) {
  const items = productsIn(id); const shown = items.filter(p => p.image);
  const [turn, setTurn] = useState(0); const [picked, setPicked] = useState(null);
  const ref = useRef(null); const inView = useInView(ref);
  useEffect(() => {
    if (!inView || picked || shown.length < 2) return;
    let timer = setTimeout(function next() { setTurn(t => t + 1); timer = setTimeout(next, 3500); }, 2200 + i * 450);
    return () => clearTimeout(timer);
  }, [inView, picked]);
  const active = picked ?? shown[turn % shown.length].id;
  return <motion.li ref={ref} className="card" style={{ '--hue': `var(--${hue})`, '--hue-t': `var(--${hue}-t)` }}
    initial={{ y: 90, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .8, delay: i * .08, ease }}>
    <svg className="card__flood" viewBox="0 0 100 160" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M-10 166 110 146-10 126 110 106-10 86 110 66-10 46 110 26-10 6 110-10" /></svg>
    <div className="card__art" aria-hidden="true">{items.map(p => <div key={p.id} className={p.id === active ? 'is-on' : ''}><ProductImage product={p} /></div>)}</div>
    <div className="card__text">
      <h3><a href={`/ecommerce/#group/${id}`}>{groupById[id].name}</a></h3>
      <ul onPointerLeave={() => setPicked(null)} onBlur={() => setPicked(null)}>{items.map(p => <li key={p.id}><a href={`/ecommerce/#product/${p.id}`} onPointerEnter={e => e.pointerType === 'mouse' && setPicked(p.id)} onFocus={() => setPicked(p.id)}>{p.name}</a></li>)}</ul>
    </div>
  </motion.li>;
}
export function More() {
  return <section className="more section" id="more">
    <div className="wrap">
      <Swell light="And everything" bold="around the board." />
      <ul className="more__row">
        {cards.map(([id, hue], i) => <Card key={id} id={id} hue={hue} i={i} />)}
      </ul>
    </div>
  </section>;
}

/* ───────── about: the year, the family, and the names we supply running past ───────── */
const clients = ['Adani Group', 'Datta Meghe Group', 'Anjuman', 'Sanskar Vidya', 'Govt. Polytechnic'];
/* the strip always moves; scrolling pushes it faster, in the direction of the scroll, and leans the letters */
function ClientStrip() {
  const { scrollY } = useScroll();
  const speed = useSpring(useVelocity(scrollY), { damping: 40, stiffness: 300 });
  const push = useTransform(speed, [-2000, 0, 2000], [-5, 0, 5], { clamp: false });
  const skewX = useTransform(speed, [-2500, 0, 2500], [14, 0, -14]);
  const at = useMotionValue(0); const x = useTransform(at, v => `${v}%`); const way = useRef(1);
  useAnimationFrame((_, delta) => {
    const p = push.get(); if (p < -.2) way.current = -1; else if (p > .2) way.current = 1;
    const next = at.get() - way.current * (1.6 + Math.abs(p) * 2.4) * Math.min(delta, 50) / 1000;
    at.set(((next % 25) - 25) % 25);
  });
  return <div className="strip"><motion.div className="strip__track" style={{ x, skewX }}>
    {[0, 1, 2, 3].map(k => <ul key={k} aria-hidden={k ? 'true' : undefined} aria-label={k ? undefined : 'Some of the institutions we supply'}>{clients.map(name => <li key={name}>{name}</li>)}</ul>)}
  </motion.div></div>;
}
export function About() {
  return <section className="about" id="about">
    <div className="wrap about__in">
      <p className="about__year" aria-label="2001"><Rolling from={1950} value={2001} /></p>
      <div>
        <Swell light="One Nagpur family," bold="making boards ever since." />
        <p>Pramod M. Dahikar started Paradise Enterprise in 2001 and still sets the standard for every board. Deep P. Dahikar joined in 2021 and runs the day to day.</p>
      </div>
    </div>
    <ClientStrip />
  </section>;
}

/* ───────── questions ───────── */
const faqs = [
  ['Do you fit the boards?', 'Yes. Supply and installation come from the same team, and we stay on call for service afterwards.'],
  ['Can you make a size that is not listed?', 'Tell us the wall size in the form below and we will confirm the board and the price.'],
  ['How do I order several things at once?', 'Add them to your quote cart in the shop and send one request. There is no online payment.'],
  ['Do you supply furniture, fire safety and sound?', 'Yes. Desk benches, tables, chairs and podiums, fire extinguishers, balls and buckets, and amplifiers, speakers and cordless mics.'],
  ['Where are you based?', 'In Nagpur, Maharashtra. We supply institutions across the region.'],
];
export function Faq() {
  return <section className="faq section" id="faq"><div className="wrap faq__in">
    <Swell light="Good" bold="questions." />
    <div>{faqs.map(([q, a]) => <details key={q} name="faq"><summary>{q}<i /></summary><p>{a}</p></details>)}</div>
  </div></section>;
}

/* ───────── contact: the form is written on a greenboard ───────── */
const categories = [...groups.map(g => g.quote), 'Chemistry / Biology Lab Setup', 'Accessories', 'General Inquiry'];
export function Contact({ prefill }) {
  const [status, setStatus] = useState(''); const [category, setCategory] = useState(''); const [message, setMessage] = useState('');
  useEffect(() => { if (!prefill) return; setMessage(prefill.text); setCategory(prefill.category); }, [prefill]);
  function submit(e) {
    e.preventDefault(); const d = new FormData(e.currentTarget);
    const body = `Name: ${d.get('name')}\nPhone: ${d.get('phone')}\nEmail: ${d.get('email')}\nInterest: ${category}\n\n${message}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Website enquiry: ' + category)}&body=${encodeURIComponent(body)}`;
    setStatus('Your email app should open with the enquiry ready to send. If it does not, please call us.');
  }
  return <section className="contact section" id="contact"><div className="wrap">
    <motion.div className="gboard" initial={{ rotate: -2.5, y: 80 }} whileInView={{ rotate: 0, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ type: 'spring', stiffness: 70, damping: 11 }}>
      <i className="cap" /><i className="cap" /><i className="cap" /><i className="cap" />
      <div className="gboard__in">
        <div className="gboard__left">
          <Swell light="Tell us what" bold="goes on your wall." />
          <address>
            <a href={tel(PHONE_1)}>{PHONE_1}</a><a href={tel(PHONE_2)}>{PHONE_2}</a>
            <a className="gboard__mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <a className="gboard__mail" href={MAPS} target="_blank" rel="noopener noreferrer">Dahikar Premises, Nagpur <Arrow /></a>
          </address>
        </div>
        <form onSubmit={submit}>
          <label>Your name<input name="name" autoComplete="name" required maxLength={100} /></label>
          <label>Phone<input name="phone" type="tel" autoComplete="tel" required pattern="[+0-9\(\) .\-]{7,20}" title="7 to 20 digits" /></label>
          <label>Email<input name="email" type="email" autoComplete="email" required maxLength={200} /></label>
          <label>What do you need?<select value={category} onChange={e => setCategory(e.target.value)} required><option value="" disabled>Choose one</option>{categories.map(c => <option key={c}>{c}</option>)}</select></label>
          <label className="wide">Message<textarea rows="3" required maxLength={3000} value={message} onChange={e => setMessage(e.target.value)} /></label>
          <div className="wide gboard__send"><button className="btn btn--light" type="submit">Request a quote <Arrow /></button><p role="status">{status || 'Opens your email app, ready to send.'}</p></div>
        </form>
      </div>
      <span className="gboard__tray" aria-hidden="true"><i /><i /><i /></span>
    </motion.div>
  </div></section>;
}
