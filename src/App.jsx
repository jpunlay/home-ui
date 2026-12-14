import { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { TopNav } from './components/TopNav.jsx';
import { Footer } from './components/Footer.jsx';
import { CardGrid } from './components/CardGrid.jsx';
import { SectionDetail } from './components/SectionDetail.jsx';
import { sections } from './content.js';

/** Run a state change inside a view transition so the card zooms into place. */
function zoom(update) {
  const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (!document.startViewTransition || reduce) {
    update();
    return;
  }
  document.startViewTransition(() => flushSync(update));
}

export default function App() {
  const [openId, setOpenId] = useState(null);
  const lastOpened = useRef(null);
  const open = sections.find((s) => s.id === openId) ?? null;

  const openSection = useCallback((id) => {
    lastOpened.current = id;
    zoom(() => setOpenId(id));
    window.scrollTo({ top: 0 });
  }, []);

  const close = useCallback(() => zoom(() => setOpenId(null)), []);

  // Put focus back on the card that was opened once the grid is back.
  useEffect(() => {
    if (openId === null && lastOpened.current) {
      document.querySelector(`[data-card="${lastOpened.current}"]`)?.focus({ preventScroll: false });
    }
  }, [openId]);

  return (
    <div className="app">
      <TopNav onHome={() => openId && close()} onOpen={openSection} />
      <main className="stage">
        {open ? (
          <SectionDetail section={open} onClose={close} />
        ) : (
          <CardGrid sections={sections} onOpen={openSection} />
        )}
      </main>
      <Footer />
    </div>
  );
}
