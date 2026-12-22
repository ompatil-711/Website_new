import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { Arrow, Swell, ease } from './kit';
import { byId, formatPrice, optionName, productsIn, startingPrice } from '../../ecommerce/src/products';

/* the boards we have real photographs of: [product id, photo, panel colour, which part of the photo to keep] */
const shown = [
  ['whiteboard', 'whiteboard-in-use', '#1f3fe0', '70% 50%'],
  ['greenboard', 'greenboard-in-use', '#0c5a3c', '40% 50%'],
  ['chalkboard', 'chalkboard-in-use', '#1b1b1b', '0% 50%'],
  ['pinup-notice', 'pinup-notice-in-use', '#7c0f21', '60% 50%'],
  ['digital', 'digital-in-use', '#10255e', '45% 50%'],
];

export default function Boards() {
  const [active, setActive] = useState(0); const [held, setHeld] = useState(false);
  const ref = useRef(null); const inView = useInView(ref, { amount: .4 });
  useEffect(() => {
    if (held || !inView) return;
    const timer = setInterval(() => setActive(i => (i + 1) % shown.length), 3200);
    return () => clearInterval(timer);
  }, [held, inView]);
  useEffect(() => { shown.forEach(([, file]) => { new Image().src = `/products/${file}.webp`; }); }, []);

  const [id, file, color, position] = shown[active]; const product = byId[id];
  const pick = i => { setHeld(true); setActive(i); };
  return <section className="boards" id="boards" ref={ref} style={{ '--panel': color }}>
    <div className="boards__list">
      <Swell light="Five of our" bold={`${productsIn('boards').length} boards`} />
      <ul>
        {shown.map(([key], i) => <li key={key}>
          <a href={`/ecommerce/#product/${key}`} className={i === active ? 'is-on' : ''} onPointerEnter={e => { if (e.pointerType === 'mouse') pick(i); }} onFocus={() => pick(i)}
            onClick={e => { if (i !== active) { e.preventDefault(); pick(i); } }}>{byId[key].name.replace(' Notice Board', ' board').replace(' Board', ' board')}</a>
        </li>)}
      </ul>
      <a className="boards__all" href="/ecommerce/#group/boards">See all {productsIn('boards').length} in the shop <Arrow /></a>
    </div>
    <div className="boards__view">
      <div className="boards__photo">
        <AnimatePresence initial={false}>
          <motion.img key={id} src={`/products/${file}.webp`} alt={`${product.name} in use`} width="1200" height="800" style={{ objectPosition: position }}
            initial={{ clipPath: 'polygon(0% 0%,0% 0%,-20% 100%,-20% 100%)', scale: 1.12, zIndex: 2 }}
            animate={{ clipPath: 'polygon(0% 0%,120% 0%,100% 100%,-20% 100%)', scale: 1, zIndex: 2 }}
            exit={{ zIndex: 1, scale: 1.04 }} transition={{ duration: .85, ease, zIndex: { duration: 0 } }} />
        </AnimatePresence>
      </div>
      <a className="boards__meta" href={`/ecommerce/#product/${id}`}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={id} initial={{ y: 22, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -16, opacity: 0 }} transition={{ duration: .25 }}>
            <b>{product.name}</b>From {formatPrice(startingPrice(product))}, {product.options.length} {optionName(product)[1]}
          </motion.span>
        </AnimatePresence>
        <Arrow />
      </a>
    </div>
  </section>;
}
