import { useState } from 'react';
import { Teacher } from './doodles';
import { Arrow, Rolling, Swell } from './kit';
import { byId, formatPrice } from '../../ecommerce/src/products';

/* boards that have both a price and real dimensions, with the look of their surface */
const picks = [['whiteboard', 'white'], ['greenboard', 'green'], ['chalkboard', 'black'], ['pinup-notice', 'pin'], ['combination', 'combo'], ['magnetic', 'white'], ['ceramic', 'white'], ['acrylic-cover', 'pin'], ['digital', 'digital']];
const surface = Object.fromEntries(picks);

/* option label -> [width, height] in feet. Boards hang wide; screens are 16:9 with the diagonal given in inches. */
function feet(label) {
  const inch = label.match(/^(\d+) inch/);
  if (inch) { const d = inch[1] / 12 / Math.hypot(16, 9); return [16 * d, 9 * d]; }
  const [a, b] = label.replace(' ft', '').split(' × ').map(Number);
  return [Math.max(a, b), Math.min(a, b)];
}

export default function Wall({ onQuote }) {
  const [id, setId] = useState('whiteboard'); const [label, setLabel] = useState('4 × 6 ft'); const [qty, setQty] = useState(1);
  const board = byId[id]; const size = board.options.find(o => o.label === label) ?? board.options[Math.floor(board.options.length / 2)];
  const [w, h] = feet(size.label); const total = size.price * qty;
  return <section className="wall section" id="price">
    <div className="wrap">
      <Swell light="See it on the wall," bold="see the price." />
      <div className="wall__grid">
        <div className="wall__controls">
          <fieldset><legend>Board</legend><div className="picks">{picks.map(([key]) => <button key={key} type="button" aria-pressed={key === id} onClick={() => setId(key)}>{byId[key].name.replace(/ (Notice )?Board$/, '')}</button>)}</div></fieldset>
          <fieldset><legend>Size</legend><div className="picks">{board.options.map(o => <button key={o.label} type="button" aria-pressed={o === size} onClick={() => setLabel(o.label)}>{o.label.replace(' ft', '')}</button>)}</div></fieldset>
          <div className="wall__total">
            <div><b><Rolling value={total} format={v => formatPrice(Math.round(v))} /></b>
              <div className="qty"><button type="button" aria-label="Fewer" disabled={qty === 1} onClick={() => setQty(qty - 1)}>−</button><output aria-live="polite" aria-label="Quantity">{qty}</output><button type="button" aria-label="More" disabled={qty === 99} onClick={() => setQty(qty + 1)}>+</button></div></div>
            <button type="button" className="btn" onClick={() => onQuote(`${qty} × ${board.name}, ${size.label}. Estimated ${formatPrice(total)}.`, board)}>Ask for this quote <Arrow /></button>
            <p>Estimate only. We confirm the final price with your quote.</p>
          </div>
        </div>
        <div className="stage" role="img" aria-label={`A ${size.label} ${board.name.toLowerCase()} drawn to scale beside a person who is 5.5 feet tall`}>
          <span className="hand stage__note">1 square = 1 ft</span>
          <div className="stage__person"><Teacher /></div>
          <div className={`stage__board stage__board--${surface[id]}`} style={{ '--w': w, '--h': h }}><span key={id + size.label} className="hand">{size.label}</span></div>
        </div>
      </div>
    </div>
  </section>;
}
