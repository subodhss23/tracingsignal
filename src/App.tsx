import { useCaliforniaClock } from './hooks/useCaliforniaClock';
import { useReveal } from './hooks/useReveal';
import { useScrollChrome } from './hooks/useScrollChrome';
import { Preloader } from './components/Preloader';
import { Header } from './components/Header';
import { Chapters } from './components/Chapters';
import { Hero } from './components/Hero';
import { Ticker } from './components/Ticker';
import { Premise } from './components/Premise';
import { Capabilities } from './components/Capabilities';
import { Distance } from './components/Distance';
import { Method } from './components/Method';
import { Manifesto } from './components/Manifesto';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  useCaliforniaClock();
  useReveal();
  useScrollChrome();

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="grain" aria-hidden="true"></div>
      <div className="scroll-progress" aria-hidden="true">
        <span id="scroll-fill"></span>
      </div>
      <Preloader />
      <Header />
      <Chapters />
      <main id="main">
        <Hero />
        <Ticker />
        <Premise />
        <Capabilities />
        <Distance />
        <Method />
        <Manifesto />
        <Contact />
      </main>
      <Footer />
      <div className="spectrum" aria-hidden="true">
        <span></span>
        <span></span>
      </div>
    </>
  );
}
