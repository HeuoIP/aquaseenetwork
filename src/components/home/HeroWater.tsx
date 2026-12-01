'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { Locale } from '@/lib/locale';

const words = {
  en: { hold: 'Hold to spray', title: 'Interactive water concept', label: 'Water outlet' },
  zh: { hold: '按住喷水', title: '互动喷水概念', label: '喷水口' },
  ar: { hold: 'اضغط مطولاً لرش الماء', title: 'تصور مائي تفاعلي', label: 'فوهة مياه' },
  ru: { hold: 'Удерживайте для распыления', title: 'Интерактивная водная концепция', label: 'Водяное сопло' },
};
const nozzles = [{ u: .657, v: .181 }, { u: .398, v: .211 }, { u: .276, v: .409 }];

/** Isolated, self-hosted renderer; homepage copy and controls remain ordinary HTML. */
export function HeroWater({ locale }: { locale: Locale }) {
  const root = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [host, setHost] = useState<HTMLElement | null>(null);
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const [box, setBox] = useState({ left: 0, top: 0, width: 0, height: 0 });
  const copy = words[locale] ?? words.en;
  const send = (type: string, extra = {}) => frame.current?.contentWindow?.postMessage({ type, ...extra }, window.location.origin);
  const stop = () => { send('aquasee-water-release'); setActive(null); };

  useEffect(() => {
    const element = root.current;
    const section = element?.closest('section');
    if (!element || !section) return;
    setHost(section);
    const measure = () => {
      const r = element.getBoundingClientRect(), s = section.getBoundingClientRect();
      setBox({ left: r.left - s.left, top: r.top - s.top, width: r.width, height: r.height });
    };
    const listener = (e: MessageEvent) => {
      if (e.source !== frame.current?.contentWindow || e.origin !== location.origin) return;
      if (e.data?.type === 'aquasee-water-ready') { setReady(true); measure(); }
      if (e.data?.type === 'aquasee-water-fallback') { setReady(false); setActive(null); }
    };
    const release = () => { frame.current?.contentWindow?.postMessage({ type: 'aquasee-water-release' }, location.origin); setActive(null); };
    const visibility = () => { if (document.hidden) release(); };
    const resize = new ResizeObserver(measure); resize.observe(element); resize.observe(section);
    const intersection = new IntersectionObserver(([entry]) => {
      frame.current?.contentWindow?.postMessage({ type: 'aquasee-water-visible', visible: entry.isIntersecting }, location.origin);
      if (!entry.isIntersecting) release();
    }); intersection.observe(element);
    const ping = window.setInterval(() => frame.current?.contentWindow?.postMessage({ type: 'aquasee-water-ping' }, location.origin), 500);
    const timeout = window.setTimeout(() => window.clearInterval(ping), 15000);
    window.addEventListener('message', listener); window.addEventListener('blur', release);
    document.addEventListener('visibilitychange', visibility); measure();
    return () => { release(); resize.disconnect(); intersection.disconnect(); clearInterval(ping); clearTimeout(timeout); window.removeEventListener('message', listener); window.removeEventListener('blur', release); document.removeEventListener('visibilitychange', visibility); };
  }, []);

  const scale = box.width < 700 ? box.width / (1445 * .80) : Math.max(box.width / 1445, box.height / 1088);
  const viewW = box.width / (scale * 1445), viewH = box.height / (scale * 1445);
  const cameraY = box.width < 700 ? 0 : .04;
  return <div ref={root} className="water-visual">
    <iframe ref={frame} src="/interactive/home-water-v41/index.html" title={copy.title} aria-hidden="true" tabIndex={-1} loading="lazy" onLoad={() => send('aquasee-water-ping')} />
    {ready && host && box.width > 0 && createPortal(<div className="water-controls" style={{ left: box.left, top: box.top, width: box.width, height: box.height }}>
      {nozzles.map((n, i) => <button key={i} type="button" data-water-nozzle={i} className={`water-nozzle${active === i ? ' is-active' : ''}`} aria-label={`${copy.label} ${i + 1}: ${copy.hold}`} aria-pressed={active === i}
        style={{ left: box.width * (.5 + (n.u - .5) / viewW), top: box.height * (.5 - (((.5 - n.v) * 1088 / 1445) - cameraY) / viewH) }}
        onPointerDown={e => { if (e.button !== 0 || active !== null) return; e.preventDefault(); e.currentTarget.setPointerCapture(e.pointerId); send('aquasee-water-press', { nozzle: i }); setActive(i); }}
        onPointerUp={stop} onPointerCancel={stop} onLostPointerCapture={stop} onContextMenu={e => e.preventDefault()}
        onKeyDown={e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!e.repeat) { send('aquasee-water-press', { nozzle: i }); setActive(i); } } if (e.key === 'Escape') stop(); }}
        onKeyUp={e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); stop(); } }} onBlur={stop}>
        <span aria-hidden="true">＋</span><span className="water-nozzle-label">{copy.hold}</span>
      </button>)}
    </div>, host)}
  </div>;
}
