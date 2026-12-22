import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import Doodle from '../../src/home/doodles';
import { BoilFilters, Swell, ease } from '../../src/home/kit';
import { Logo } from '../../src/home/frame';
import ProductImage from './ProductImage';
import { byId, categories, groups, groupById, products, productsIn, priceFor, startingPrice, formatPrice, optionName } from './products';
import { Icon, QuantityControl } from './StoreApp';
import QuoteDrawer from './QuoteDrawer';
import Lenis from 'lenis';

const STORAGE_KEY = 'paradise-board-quote-cart-v1';
const uses = ['All spaces', 'Classrooms', 'Offices', 'Institutions'];

function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(saved) ? saved.filter(item => byId[item.id] && Number.isInteger(item.quantity) && item.quantity > 0).map(item => { const size = typeof item.size === 'string' ? item.size.slice(0, 100) : ''; return { id: item.id, quantity: Math.min(item.quantity, 99), size: byId[item.id].options && priceFor(item.id, size) === null ? onlyOption(item.id) : size }; }) : [];
  } catch { return []; }
}

function productFromHash() {
  const match = window.location.hash.match(/^#product\/([a-z-]+)$/);
  return match && byId[match[1]] ? match[1] : null;
}

function groupFromHash() {
  const match = window.location.hash.match(/^#group\/([a-z]+)$/);
  return match && groupById[match[1]] ? match[1] : null;
}
const groupTabs = [{ id: 'all', name: 'All products' }, ...groups];
/* products with a single price need no choice from the customer */
const onlyOption = id => byId[id].options?.length === 1 ? byId[id].options[0].label : '';
const unit = product => product.group === 'boards' ? 'per board' : 'each';

/* card picture: every photo of the product, with left/right arrows, dots and swipe */
function CardPhotos({ product, onOpen }) {
  const shots = [{ src: product.image, alt: product.name }, ...(product.gallery ?? [])];
  const [shot, setShot] = useState(0);
  const startX = useRef(null);
  const go = step => setShot(current => (current + step + shots.length) % shots.length);
  const many = shots.length > 1;
  return <div className="market-card-media" onTouchStart={event => { startX.current = event.touches[0].clientX; }} onTouchEnd={event => { if (startX.current === null || !many) return; const dx = event.changedTouches[0].clientX - startX.current; startX.current = null; if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1); }}>
    <button className={`market-card-image visual-${product.visual}`} onClick={() => onOpen(product.id)} aria-label={`View ${product.name}`}>
      {product.tag && <span className="market-badge">{product.tag}</span>}
      {shot === 0 ? <ProductImage product={product} /> : <img className="product-photo product-photo--fit" src={shots[shot].src} alt={shots[shot].alt} loading="lazy" decoding="async" />}
    </button>
    {many && <>
      <button type="button" className="market-card-arrow market-card-arrow--prev" onClick={() => go(-1)} aria-label={`Previous photo of ${product.name}`}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg></button>
      <button type="button" className="market-card-arrow market-card-arrow--next" onClick={() => go(1)} aria-label={`Next photo of ${product.name}`}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg></button>
      <div className="market-card-dots" aria-hidden="true">{shots.map((s, i) => <i key={s.src} className={i === shot ? 'is-on' : ''} />)}</div>
      <span className="sr-only" aria-live="polite">Photo {shot + 1} of {shots.length}</span>
    </>}
  </div>;
}

function ProductCard({ product, onOpen, onAdd, index = 0 }) {
  return <motion.article className="market-card" whileHover={{ y: -4 }}
    initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .6, delay: (index % 3) * .07, ease }}>
    <CardPhotos product={product} onOpen={onOpen} />
    <div className="market-card-body">
      <span className="market-card-category">{product.category}</span>
      <button className="market-card-title" onClick={() => onOpen(product.id)}>{product.name}</button>
      <p>{product.summary}</p>
      <div className="market-card-price">{product.options ? <><strong>{product.options.length > 1 && 'From '}{formatPrice(startingPrice(product))}</strong><span>{product.options.length > 1 ? `${product.options.length} ${optionName(product)[1]} · ` : ''}{unit(product)}</span></> : <><strong>Price on request</strong><span>Custom quote</span></>}</div>
      <div className="market-card-actions"><button onClick={() => product.options?.length > 1 ? onOpen(product.id) : onAdd(product.id)} className="market-add">{product.options?.length > 1 ? `Choose ${optionName(product)[0].toLowerCase()}` : 'Add to quote'} <Icon name="plus" size={16} /></button><button onClick={() => onOpen(product.id)} className="market-view" aria-label={`View ${product.name} details`}>View details</button></div>
    </div>
  </motion.article>;
}

function ProductPage({ product, onBack, onGroup, onAdd, onOpen }) {
  const [size, setSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [shot, setShot] = useState(0);
  const shots = product.gallery ?? [];
  useEffect(() => { setShot(0); setSize(product.options?.[0].label ?? ''); setQuantity(1); window.scrollTo({ top: 0, behavior: 'smooth' }); }, [product.id, product.options]);
  const unitPrice = priceFor(product.id, size);
  const related = products.filter(item => item.id !== product.id && item.category === product.category).slice(0, 3);
  return <main className="market-product-page market-container">
    <nav className="market-crumbs" aria-label="Breadcrumb"><button onClick={onBack}>Home</button><span>/</span><button onClick={() => onGroup(product.group)}>{groupById[product.group].name}</button><span>/</span><span>{product.name}</span></nav>
    <div className="market-product-layout">
      <div className={`market-product-art visual-${product.visual}`}>{shot === 0 ? <ProductImage product={product} eager /> : <img className="product-photo product-photo--fit" src={shots[shot - 1].src} alt={shots[shot - 1].alt} width="1200" height="800" />}{shots.length > 0 && <div className="market-thumbs" role="group" aria-label="More photos">{[{ src: product.image, alt: product.name }, ...shots].map((s, i) => <button key={s.src} type="button" className={i === shot ? 'is-on' : ''} aria-pressed={i === shot} aria-label={`Show photo: ${s.alt}`} onClick={() => setShot(i)}><img src={s.src} alt="" loading="lazy" /></button>)}</div>}<span>Image for reference. Size, finish and specifications are confirmed with your quote.</span></div>
      <div className="market-product-info"><span className="market-card-category">{product.category}</span><h1>{product.name}</h1><p className="market-product-summary">{product.summary}</p><div className="market-product-price">{unitPrice !== null ? <><strong>{formatPrice(unitPrice)} <small>{unit(product)}</small></strong><span>{size !== 'Standard' && `For ${size}. `}{quantity > 1 && `Total for ${quantity}: ${formatPrice(unitPrice * quantity)}. `}Final price, delivery and payment are confirmed with your quote.</span></> : <><strong>Price on request</strong><span>Pricing depends on size, quantity and requirements.</span></>}</div><div className="market-product-benefits"><span>✓ Tailored to your requirements</span><span>✓ Availability confirmed by our team</span><span>✓ Quote before you order</span></div>{product.options ? <><label htmlFor="market-size">{optionName(product)[0]}</label><select id="market-size" value={size} onChange={event => setSize(event.target.value)}>{product.options.map(option => <option key={option.label} value={option.label}>{option.label} — {formatPrice(option.price)}</option>)}</select></> : <><label htmlFor="market-size">Required size or specification <small>Optional</small></label><input id="market-size" maxLength={100} value={size} onChange={event => setSize(event.target.value)} placeholder={product.group === 'boards' ? 'e.g. 4 × 3 ft, wall mounted' : 'e.g. size, capacity or model'} /></>}<label>Quantity</label><div className="market-product-actions"><QuantityControl value={quantity} onChange={setQuantity} label={`${product.name} quantity`} /><button className="market-primary" onClick={() => onAdd(product.id, quantity, size)}>Add to quote cart <Icon name="arrow" size={18} /></button></div><p className="market-product-note">Verify your email before sending your quote request. We’ll confirm price, delivery and payment details by email.</p></div>
    </div>
    {related.length > 0 && <section className="market-related"><div className="market-section-title"><h2>You may also need</h2><button onClick={() => onGroup('all')}>View all products →</button></div><div className="market-grid">{related.map(item => <ProductCard key={item.id} product={item} onOpen={onOpen} onAdd={onAdd} />)}</div></section>}
  </main>;
}

/* a greenboard with chalk sketches; short, so the products start on the first screen */
function Hero() {
  return <section className="market-container"><div className="sboard">
    <i className="cap" /><i className="cap" /><i className="cap" /><i className="cap" />
    <div className="sboard__copy">
      <Swell as="h1" now light="What does your" bold="room need?" />
      <p>Pick products and sizes, add them to your quote cart, and we reply with a price. No payment online.</p>
    </div>
    <div className="sboard__art">{['chair', 'extinguisher', 'speaker'].map((name, i) => <Doodle key={name} name={name} now delay={.5 + i * .35} />)}</div>
  </div></section>;
}

export default function MarketStore() {
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState(() => groupFromHash() ?? 'all');
  const [category, setCategory] = useState('All boards');
  const [use, setUse] = useState('All spaces');
  const [sort, setSort] = useState('featured');
  const [cart, setCart] = useState(readCart);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartStep, setCartStep] = useState('cart');
  const [selectedProduct, setSelectedProduct] = useState(productFromHash);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [toast, setToast] = useState('');
  useEffect(() => {
    const h = document.querySelector('.market-header'); if (!h) return;
    const set = () => document.documentElement.style.setProperty('--mh', h.offsetHeight + 'px');
    set(); const ro = new ResizeObserver(set); ro.observe(h); window.addEventListener('resize', set);
    return () => { ro.disconnect(); window.removeEventListener('resize', set); };
  }, []);
  useEffect(() => {
    const lenis = new Lenis({ lerp: .08, wheelMultiplier: .92 });
    window.__lenis = lenis; let raf = 0;
    const tick = t => { lenis.raf(t); raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); delete window.__lenis; };
  }, []);

  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(cart)); }, [cart]);
  useEffect(() => { const update = () => { setSelectedProduct(productFromHash()); const next = groupFromHash(); if (next) { setGroup(next); setCategory('All boards'); } }; window.addEventListener('hashchange', update); return () => window.removeEventListener('hashchange', update); }, []);
  /* arriving from a "View in shop" link on the main site: go straight to that group's products */
  useEffect(() => { if (!groupFromHash()) return; const timeout = setTimeout(() => document.getElementById('catalog')?.scrollIntoView(), 250); return () => clearTimeout(timeout); }, []);
  useEffect(() => { if (!toast) return; const timeout = setTimeout(() => setToast(''), 2600); return () => clearTimeout(timeout); }, [toast]);
  useEffect(() => { if (!cartOpen) return; const prior = document.body.style.overflow; document.body.style.overflow = 'hidden'; const escape = event => { if (event.key === 'Escape') setCartOpen(false); }; window.addEventListener('keydown', escape); return () => { document.body.style.overflow = prior; window.removeEventListener('keydown', escape); }; }, [cartOpen]);

  const visible = useMemo(() => {
    const term = query.trim().toLowerCase();
    const result = products.filter(product => (group === 'all' || product.group === group) && (group !== 'boards' || category === 'All boards' || product.category === category) && (use === 'All spaces' || product.uses.includes(use)) && (!term || `${product.name} ${product.category} ${product.summary} ${product.keywords}`.toLowerCase().includes(term)));
    return sort === 'alphabetical' ? [...result].sort((a, b) => a.name.localeCompare(b.name)) : result;
  }, [query, group, category, use, sort]);
  const count = cart.reduce((total, item) => total + item.quantity, 0);

  function addToCart(id, quantity = 1, size = '') {
    const trimmed = size.trim() || onlyOption(id);
    setCart(previous => { const index = previous.findIndex(item => item.id === id && item.size.toLowerCase() === trimmed.toLowerCase()); return index < 0 ? [...previous, { id, quantity, size: trimmed }] : previous.map((item, i) => i === index ? { ...item, quantity: Math.min(99, item.quantity + quantity) } : item); });
    setToast(`${byId[id].name} added to quote cart`);
  }
  function openProduct(id) { window.location.hash = `#product/${id}`; setSelectedProduct(id); }
  function backToShop() { window.history.pushState(null, '', window.location.pathname + window.location.search); setSelectedProduct(null); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  function openCart() { setCartStep('cart'); setCartOpen(true); }
  function pickGroup(id) { setGroup(id); setCategory('All boards'); }
  function selectGroup(id) { pickGroup(id); setFiltersOpen(false); if (selectedProduct) backToShop(); setTimeout(() => document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' }), selectedProduct ? 120 : 0); }
  function clearFilters() { pickGroup('all'); setUse('All spaces'); }
  function updateItem(index, patch) { setCart(previous => previous.map((item, i) => i === index ? { ...item, ...patch } : item)); }

  return <div className="market-site"><BoilFilters />
    <header className="market-header"><div className="market-container market-header-main"><Logo href="/ecommerce/" note="Shop" onClick={event => { if (selectedProduct) { event.preventDefault(); backToShop(); } }} /><div className="market-search"><Icon name="search" size={19} /><input type="search" value={query} onChange={event => { setQuery(event.target.value); if (selectedProduct) backToShop(); }} onKeyDown={event => { if (event.key === 'Enter') document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' }); }} placeholder="Search boards, furniture, fire safety, sound..." aria-label="Search products" />{query && <button onClick={() => setQuery('')} aria-label="Clear search"><Icon name="close" size={16} /></button>}</div><div className="market-header-actions"><a className="market-main-link" href="/">Main website ↗</a><button className="market-cart-button" onClick={openCart}><Icon name="bag" size={21} /><span>Quote cart</span><b>{count}</b></button></div></div><nav className="market-container market-nav" aria-label="Product groups">{groupTabs.map(item => <button key={item.id} className={group === item.id ? 'active' : ''} onClick={() => selectGroup(item.id)}>{item.name}</button>)}<span>Request a quote • No payment required</span></nav></header>

    {selectedProduct ? <ProductPage key={selectedProduct} product={byId[selectedProduct]} onBack={backToShop} onGroup={selectGroup} onAdd={addToCart} onOpen={openProduct} /> : <main>
      <Hero />
      <section id="catalog" className="market-catalog market-container"><div className="market-catalog-heading"><div><h2>{group === 'all' ? 'Shop all products' : `Shop ${groupById[group].name.toLowerCase()}`}</h2><p>{group === 'all' ? 'Find what your space needs and request a tailored quote.' : groupById[group].blurb}</p></div><span>{visible.length} product{visible.length === 1 ? '' : 's'}</span></div>
        <div className="market-catalog-layout"><aside className={`market-filters ${filtersOpen ? 'open' : ''}`}><div className="market-filter-head"><strong>Filters</strong><button onClick={clearFilters}>Clear all</button></div><div className="market-filter-group"><h3>Products</h3>{groupTabs.map(item => <button key={item.id} className={group === item.id ? 'selected' : ''} onClick={() => pickGroup(item.id)}><span className="market-radio" />{item.name}<small>{item.id === 'all' ? products.length : productsIn(item.id).length}</small></button>)}</div>{group === 'boards' && <div className="market-filter-group"><h3>Board type</h3>{categories.map(item => <button key={item} className={category === item ? 'selected' : ''} onClick={() => setCategory(item)}><span className="market-radio" />{item}<small>{item === 'All boards' ? productsIn('boards').length : productsIn('boards').filter(product => product.category === item).length}</small></button>)}</div>}<div className="market-filter-group"><h3>Shop by space</h3>{uses.map(item => <button key={item} className={use === item ? 'selected' : ''} onClick={() => setUse(item)}><span className="market-radio" />{item}</button>)}</div><div className="market-filter-help"><strong>Need something specific?</strong><p>Add a note when you request your quote.</p></div></aside><div className="market-results"><div className="market-toolbar"><button className="market-mobile-filter" onClick={() => setFiltersOpen(!filtersOpen)} aria-expanded={filtersOpen}>Filters {(group !== 'all' || use !== 'All spaces') && '•'}</button><span>Showing {visible.length} of {products.length} products</span><label>Sort by <select value={sort} onChange={event => setSort(event.target.value)}><option value="featured">Featured</option><option value="alphabetical">Name A–Z</option></select></label></div>{visible.length ? <div className="market-grid">{visible.map(product => <ProductCard key={product.id} product={product} index={visible.indexOf(product)} onOpen={openProduct} onAdd={addToCart} />)}</div> : <div className="market-empty"><h3>No products found</h3><p>Try another search or clear your filters.</p><button className="market-primary" onClick={() => { setQuery(''); clearFilters(); }}>Show all products</button></div>}</div></div>
      </section><section className="market-help market-container"><div><h2>Know what you need? Get a quote.</h2><p>Send your selected products, sizes and quantities. We’ll confirm availability, pricing and delivery.</p></div><button className="market-primary" onClick={openCart}>Open quote cart <Icon name="arrow" size={18} /></button></section>
    </main>}
    <footer className="market-footer"><div className="market-container"><div><strong>Paradise Enterprise</strong><p>Boards, furniture, fire safety and sound systems for classrooms, workplaces and institutions.</p></div><div><strong>Explore</strong><button onClick={() => selectGroup('all')}>All products</button><a href="/">Main website</a></div><div><strong>Contact</strong><a href="tel:+919922404078">+91 99224 04078</a><button onClick={openCart}>Request a quote</button></div></div><small>Product illustrations are representative. Specifications, pricing, delivery and payment are confirmed with your quote.</small></footer>
    {cartOpen && <QuoteDrawer items={cart} step={cartStep} onStep={setCartStep} onClose={() => setCartOpen(false)} onQuantity={(index, quantity) => updateItem(index, { quantity })} onSize={(index, size) => updateItem(index, { size })} onRemove={index => setCart(previous => previous.filter((_, i) => i !== index))} onSuccess={() => setCart([])} />}
    {count > 0 && !cartOpen && <button className="market-cartbar" onClick={openCart}><span><b>{count}</b> {count === 1 ? 'item' : 'items'} in your quote</span><strong>View quote cart <Icon name="arrow" size={18} /></strong></button>}
    {toast && <div className="market-toast" role="status">✓ {toast}<button onClick={openCart}>View cart</button></div>}
  </div>;
}
