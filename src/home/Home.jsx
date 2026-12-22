import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { BoilFilters, scrollToId } from './kit';
import { Footer, Header, MobileBar } from './frame';
import Hero from './Hero';
import Boards from './Boards';
import Wall from './Wall';
import Process from './Process';
import { About, Contact, Faq, More } from './sections';
import { groupById } from '../../ecommerce/src/products';
import './kit.css';
import './home.css';

export default function Home() {
  const [prefill, setPrefill] = useState(null);
  useEffect(() => {
    const lenis = new Lenis({ lerp: .09, anchors: true });
    window.__lenis = lenis; let raf = 0;
    const tick = t => { lenis.raf(t); raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); delete window.__lenis; };
  }, []);
  const quote = (text, product) => { setPrefill({ text, category: groupById[product.group].quote }); scrollToId('contact'); };
  return <>
    <BoilFilters />
    <Header />
    <main id="main"><Hero /><Boards /><More /><Wall onQuote={quote} /><Process /><About /><Faq /><Contact prefill={prefill} /></main>
    <Footer />
    <MobileBar />
  </>;
}
