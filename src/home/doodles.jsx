import { useRef } from 'react';
import { useInView } from 'framer-motion';

/* Line art, drawn on a 200 × 200 sheet.
   body: outlines filled white (and repeated as the offset colour block); line: extra strokes; solid: filled in ink. */
const art = {
  marker: {
    body: ['M78 64h5V44l10-8V16q7-8 14 0v20l10 8v20h5v114q0 12-12 12H90q-12 0-12-12Z'],
    line: ['M83 64h34', 'M78 84h44', 'M78 162h44', 'M90 100v40'],
    solid: ['M93 36V16q7-8 14 0v20Z'],
  },
  stand: {
    body: ['M30 30h140q7 0 7 7v80q0 7-7 7H30q-7 0-7-7V37q0-7 7-7Z'],
    line: ['M68 124 44 188', 'M132 124l24 64', 'M100 124v52', 'M100 30V14', 'M46 98l30-32 24 16 50-32', 'M136 48l14 2-3 14'],
  },
  chair: {
    body: ['M58 26q42-14 84 0l-6 60H64Z', 'M50 96h100l8 24H42Z'],
    line: ['M50 120 40 188', 'M150 120l10 68', 'M72 120l-4 46', 'M128 120l4 46', 'M74 86v10', 'M126 86v10', 'M78 46h44', 'M80 62h40'],
  },
  extinguisher: {
    body: ['M62 80q0-22 36-22t36 22v92q0 14-14 14H76q-14 0-14-14Z', 'M148 122h18l5 26h-28Z'],
    line: ['M86 58V42h24v16', 'M66 34h50l24-14', 'M86 42 66 48', 'M110 46q47-4 47 44v32', 'M62 158h72'],
    solid: ['M98 92q20 18 11 36-12 10-22 0-7-14 5-20 6-5 6-16Z'],
  },
  speaker: {
    body: ['M50 18h84q9 0 9 9v146q0 9-9 9H50q-9 0-9-9V27q0-9 9-9Z'],
    line: ['M92 92a36 36 0 1 0 .1 0Z', 'M92 36a15 15 0 1 0 .1 0Z', 'M160 82q14 18 0 36', 'M176 66q26 34 0 68'],
    solid: ['M92 115a13 13 0 1 0 .1 0Z'],
  },
  box: {
    body: ['M28 72h144v98q0 10-10 10H38q-10 0-10-10Z'],
    line: ['M72 72V56q0-12 12-12h32q12 0 12 12v16', 'M28 92h144'],
    solid: ['M91 106h18v16h16v18h-16v16H91v-16H75v-18h16Z'],
  },
  tape: {
    body: ['M30 96a56 56 0 1 1 112 0v56H86a56 56 0 0 1-56-56Z', 'M142 130h48v22h-48Z'],
    line: ['M86 72a24 24 0 1 0 .1 0Z', 'M154 130v10', 'M166 130v10', 'M178 130v10', 'M190 124v34'],
  },
  quote: {
    body: ['M44 16h80l32 32v136H44Z'],
    line: ['M124 16v32h32', 'M76 74h48', 'M76 92h48', 'M76 74h14q20 0 20 18t-20 18H78l34 38'],
  },
  square: {
    body: ['M28 178V44l134 134Z', 'M166 14l22 22-56 56-32 10 10-32Z'],
    line: ['M58 148v-32l32 32Z', 'M28 72h12', 'M28 92h12', 'M28 112h12', 'M110 70l22 22', 'M152 28l22 22'],
  },
  level: {
    body: ['M12 96h176v44H12Z', 'M76 106h48v24H76Z'],
    line: ['M92 106v24', 'M108 106v24', 'M28 108v20', 'M172 108v20', 'M40 74l12 12 24-30', 'M100 78V58', 'M128 82l12-16'],
    solid: ['M100 113a5 5 0 1 0 .1 0Z'],
  },
};

/* `tint` colours the inside. It draws itself the first time it is seen, or after `delay` seconds with `now`. */
export default function Doodle({ name, tint = 'var(--white)', className = '', now = false, delay = 0 }) {
  const ref = useRef(null); const seen = useInView(ref, { once: true, amount: .4 });
  const { body = [], line = [], solid = [] } = art[name];
  return <svg ref={ref} className={`doodle ${seen ? 'is-on' : ''} ${now ? 'is-now' : ''} ${className}`} viewBox="0 0 208 206" aria-hidden="true" style={{ '--tint': tint, '--wait': `${delay}s` }}>
    <g className="doodle__line">
      {body.map((d, i) => <path key={d} className="doodle__body" pathLength="1" d={d} style={{ '--n': i }} />)}
      {line.map((d, i) => <path key={d} pathLength="1" d={d} style={{ '--n': i + body.length }} />)}
    </g>
    <g className="doodle__solid">{solid.map(d => <path key={d} d={d} />)}</g>
  </svg>;
}

/* The teacher who stands next to the wall for scale: 5.5 ft tall, drawn on a 100 × 220 sheet. */
export const Teacher = () => <svg className="teacher" viewBox="0 0 110 220" aria-hidden="true">
  <path className="teacher__hair" d="M31 40q-6-34 20-36 28 0 22 34l-4 12H37Z" />
  <path className="teacher__skin" d="M36 32q0-15 15-15t15 15q0 20-15 20T36 32Z" />
  <path className="teacher__kurta" d="M34 62q17-12 34 0l12 88H22Z" />
  <path d="M34 64q-16 24-12 48" /><path d="M68 64q14 10 36-22" />
  <path d="M40 150v62H28" /><path d="M62 150v62h13" />
  <path d="M45 41q6 5 12 0" /><path d="M46 32v2" /><path d="M56 32v2" /><path d="M51 58v26" />
</svg>;
