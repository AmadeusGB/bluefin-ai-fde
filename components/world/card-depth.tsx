'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

const cards =
  '.bf-mosaic a,.bf-album,.bf-theory,.offer-directory a,.library-feature,.event-card,.founder-card,.offer-pair article,.report-row';

// Delegate events so filtering the library or entering another section does
// not leave handlers on stale cards. Touch gestures belong to the browser.
export function CardDepth() {
  const path = usePathname();
  useEffect(() => {
    const main = document.querySelector('main');
    if (!main || !main.querySelector('[data-ocean],.ocean-switch')) return;
    const enabled = matchMedia(
      '(pointer:fine) and (hover:hover) and (prefers-reduced-motion:no-preference)',
    );
    let active: HTMLElement | null = null;
    let frame = 0;
    function clear() {
      cancelAnimationFrame(frame);
      active?.style.removeProperty('--lean-x');
      active?.style.removeProperty('--lean-y');
      active?.removeAttribute('data-lean');
      active = null;
    }
    function move(e: PointerEvent) {
      if (
        !enabled.matches ||
        e.pointerType === 'touch' ||
        !(e.target instanceof Element)
      )
        return;
      const card = e.target.closest<HTMLElement>(cards);
      if (active !== card) clear();
      if (!card) return;
      active = card;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = card.getBoundingClientRect();
        const dx = (e.clientX - box.left) / box.width - 0.5;
        const dy = (e.clientY - box.top) / box.height - 0.5;
        const factor = card.matches('.report-row,.bf-theory,.library-feature')
          ? 3.5
          : 7;
        card.style.setProperty('--lean-y', dx * factor + 'deg');
        card.style.setProperty('--lean-x', -dy * factor + 'deg');
        card.dataset.lean = '';
      });
    }
    main.addEventListener('pointermove', move, { passive: true });
    main.addEventListener('pointerleave', clear);
    enabled.addEventListener('change', clear);
    window.addEventListener('blur', clear);
    window.addEventListener('scroll', clear, { passive: true });
    return () => {
      clear();
      main.removeEventListener('pointermove', move);
      main.removeEventListener('pointerleave', clear);
      enabled.removeEventListener('change', clear);
      window.removeEventListener('blur', clear);
      window.removeEventListener('scroll', clear);
    };
  }, [path]);
  return null;
}
