import { useEffect, useRef, useState } from 'react';
import { useMotionValueEvent, useScroll, useSpring } from 'framer-motion';
import Doodle from './doodles';
import { Swell } from './kit';

const steps = [
  ['Tell us about the wall', 'Send the room, the size and how it is used. We suggest the board that suits it.', 'tape', 'var(--blue-t)'],
  ['Get a clear quote', 'You see the price and the delivery date before anything is made.', 'quote', 'var(--red-t)'],
  ['We make it to size', 'Your board is made in Nagpur, in the surface and size you chose.', 'square', 'var(--green-t)'],
  ['We fit it, dead level', 'The same team delivers it, fixes it and stays on call for repairs.', 'level', 'var(--blue-t)'],
];

/* a line down the middle that swings towards each step and does a loop on the way to the next;
   on phones it runs down the left edge without the loops */
function linePath(w, h, narrow) {
  const row = h / steps.length; const mid = narrow ? 22 : w / 2; const swing = narrow ? 13 : Math.min(w * .08, 100);
  const points = steps.map((_, i) => [mid + (i % 2 ? -swing : swing), row * (i + .5)]);
  let d = `M${mid} 0 C${mid} ${row * .25} ${points[0][0]} ${row * .25} ${points[0]}`;
  for (let i = 1; i < points.length; i++) {
    const [ax, ay] = points[i - 1]; const [bx, by] = points[i];
    if (narrow) { d += ` C${ax} ${ay + row * .4} ${bx} ${by - row * .4} ${bx} ${by}`; continue; }
    const side = Math.sign(bx - ax); const y = (ay + by) / 2 - 10; const k = row * .42;
    d += ` C${ax} ${ay + row * .22} ${mid - side * k * .3} ${y - k * .3} ${mid} ${y}`;
    d += ` C${mid + side * k} ${y + k} ${mid - side * k} ${y + k * .3} ${mid} ${y}`;
    d += ` C${mid + side * k * .7} ${y - k * .21} ${bx} ${by - row * .3} ${bx} ${by}`;
  }
  const [lx, ly] = points.at(-1);
  return `${d} C${lx} ${ly + row * .25} ${mid} ${h - row * .25} ${mid} ${h}`;
}

export default function Process() {
  const area = useRef(null); const path = useRef(null); const pen = useRef(null);
  const [box, setBox] = useState({ w: 0, h: 0 }); const length = useRef(0);
  const { scrollYProgress } = useScroll({ target: area, offset: ['start 65%', 'end 70%'] });
  const drawn = useSpring(scrollYProgress, { stiffness: 80, damping: 24, mass: .5 });

  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setBox({ w: Math.round(e.contentRect.width), h: Math.round(e.contentRect.height) }));
    ro.observe(area.current); return () => ro.disconnect();
  }, []);
  const place = v => {
    if (!length.current) return; const at = length.current * Math.max(0, Math.min(1, v));
    const p = path.current.getPointAtLength(at);
    path.current.style.strokeDashoffset = length.current - at;
    pen.current.style.transform = `translate(${p.x}px,${p.y}px) rotate(${Math.sin(at / 60) * 9}deg)`;
  };
  useEffect(() => {
    if (!box.w) return;
    length.current = path.current.getTotalLength(); path.current.style.strokeDasharray = length.current; place(drawn.get());
  }, [box]);
  useMotionValueEvent(drawn, 'change', place);

  const d = box.w ? linePath(box.w, box.h, window.matchMedia('(max-width:760px)').matches) : 'M0 0';
  return <section className="process section" id="process">
    <div className="wrap">
      <Swell light="From first call to" bold="first lesson." />
      <div className="process__area" ref={area}>
        <svg className="process__line" width={box.w} height={box.h} aria-hidden="true"><path className="process__ghost" d={d} /><path ref={path} className="process__ink" d={d} /></svg>
        <div className="process__pen" ref={pen} aria-hidden="true"><div><Doodle name="marker" now /></div></div>
        <ol>{steps.map(([title, text, doodle, tint]) => <li key={title}>
          <div className="process__art"><Doodle name={doodle} tint={tint} /></div>
          <div className="process__text"><h3>{title}</h3><p>{text}</p></div>
        </li>)}</ol>
      </div>
    </div>
  </section>;
}
