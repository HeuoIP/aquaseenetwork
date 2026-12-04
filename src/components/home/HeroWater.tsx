'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { Locale } from '@/lib/locale';

const words = {
  en: { title: 'Continuous water and mist concept', pause: 'Pause water', play: 'Play water' },
  zh: { title: '持续喷水与水雾概念', pause: '暂停水雾', play: '播放水雾' },
  ar: { title: 'تصور مستمر للمياه والضباب', pause: 'إيقاف الحركة', play: 'تشغيل الحركة' },
  ru: { title: 'Вода и туман в движении', pause: 'Приостановить', play: 'Включить воду' },
};

/** The renderer is decorative; the accessible pause control remains ordinary HTML. */
export function HeroWater({ locale }: { locale: Locale }) {
  const root = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const pausedRef = useRef(false);
  const visibleRef = useRef(true);
  const [host, setHost] = useState<HTMLElement | null>(null);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const [box, setBox] = useState({ left: 0, top: 0, width: 0, height: 0 });
  const copy = words[locale] ?? words.en;
  const send = (type: string, extra = {}) => frame.current?.contentWindow?.postMessage({ type, ...extra }, window.location.origin);

  useEffect(() => {
    const element = root.current, section = element?.closest('section');
    if (!element || !section) return;
    setHost(section);
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    pausedRef.current = media.matches; setPaused(media.matches);
    const measure = () => {
      const a = element.getBoundingClientRect(), b = section.getBoundingClientRect();
      setBox({ left: a.left - b.left, top: a.top - b.top, width: a.width, height: a.height });
    };
    const notifyVisibility = () => frame.current?.contentWindow?.postMessage({ type: 'aquasee-water-visible', visible: visibleRef.current && !document.hidden }, location.origin);
    const listener = (e: MessageEvent) => {
      if (e.source !== frame.current?.contentWindow || e.origin !== location.origin) return;
      if (e.data?.type === 'aquasee-water-ready') {
        setReady(true); measure();
        frame.current?.contentWindow?.postMessage({ type: 'aquasee-water-pause', paused: pausedRef.current }, location.origin);
        notifyVisibility();
      }
      if (e.data?.type === 'aquasee-water-fallback') setReady(false);
    };
    const onPreference = () => {
      if (media.matches) {
        pausedRef.current = true; setPaused(true);
        frame.current?.contentWindow?.postMessage({ type: 'aquasee-water-pause', paused: true }, location.origin);
      }
    };
    const resize = new ResizeObserver(measure); resize.observe(element); resize.observe(section);
    const intersection = new IntersectionObserver(([entry]) => { visibleRef.current = entry.isIntersecting; notifyVisibility(); }); intersection.observe(element);
    const ping = setInterval(() => frame.current?.contentWindow?.postMessage({ type: 'aquasee-water-ping' }, location.origin), 500);
    const timeout = setTimeout(() => clearInterval(ping), 15000);
    window.addEventListener('message', listener); document.addEventListener('visibilitychange', notifyVisibility);
    media.addEventListener('change', onPreference); measure();
    return () => {
      frame.current?.contentWindow?.postMessage({ type: 'aquasee-water-visible', visible: false }, location.origin);
      resize.disconnect(); intersection.disconnect(); clearInterval(ping); clearTimeout(timeout);
      window.removeEventListener('message', listener); document.removeEventListener('visibilitychange', notifyVisibility); media.removeEventListener('change', onPreference);
    };
  }, []);

  const toggle = () => {
    const next = !pausedRef.current; pausedRef.current = next; setPaused(next);
    send('aquasee-water-pause', { paused: next });
  };
  return <div ref={root} className="water-visual" data-water-mode="continuous">
    <iframe ref={frame} src="/interactive/home-water-v5/index.html" title={copy.title} aria-hidden="true" tabIndex={-1} loading="lazy" onLoad={() => send('aquasee-water-ping')} />
    {ready && host && box.width > 0 && createPortal(<div className="water-controls" style={{ left: box.left, top: box.top, width: box.width, height: box.height }}>
      <button type="button" className="water-playback" data-water-playback aria-label={paused ? copy.play : copy.pause} onClick={toggle}>
        <span aria-hidden="true">{paused ? '▷' : 'Ⅱ'}</span><span>{paused ? copy.play : copy.pause}</span>
      </button>
    </div>, host)}
  </div>;
}
