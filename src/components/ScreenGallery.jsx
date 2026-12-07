'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { screenFilters, screens, screenSize } from '@/data/content';

/**
 * Horizontal strip of real player screenshots: filter chips, small cards (each opens
 * a full-size preview), arrow buttons, and a keyboard-friendly lightbox with arrows and Esc.
 */
export default function ScreenGallery() {
  const [filter, setFilter] = useState('all');
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const dialogRef = useRef(null);
  const stripRef = useRef(null);
  const slide = (dir) => stripRef.current?.scrollBy({ left: dir * 320, behavior: "smooth" });

  const items = filter === 'all' ? screens : screens.filter((s) => s.cat === filter);
  const count = items.length;
  const current = items[index] || items[0];

  const go = useCallback((dir) => setIndex((i) => (i + dir + count) % count), [count]);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const show = (i) => {
    setIndex(i);
    setOpen(true);
  };

  return (
    <div className="mosaic">
      <div className="mosaic__filters" role="group" aria-label="Filter screenshots">
        {screenFilters.map((f) => {
          const n = f.id === 'all' ? screens.length : screens.filter((s) => s.cat === f.id).length;
          return (
            <button
              key={f.id}
              type="button"
              className={`chip${filter === f.id ? ' chip--active' : ''}`}
              aria-pressed={filter === f.id}
              onClick={() => { setFilter(f.id); setIndex(0); }}
            >
              {f.label} <span className="chip__count">{n}</span>
            </button>
          );
        })}
      </div>

      <ul className="mosaic__grid" ref={stripRef} key={filter}>
        {items.map((s, i) => {
          const [w, h] = screenSize(s.image);
          return (
            <li key={s.id} className="mosaic__tile">
              <button type="button" onClick={() => show(i)} aria-label={`Preview screenshot: ${s.title}`}>
                <span className="mosaic__media">
                  <Image
                    src={s.image}
                    alt={`MojoOTT player screenshot: ${s.title}`}
                    width={w}
                    height={h}
                    sizes="300px"
                    loading="lazy"
                    unoptimized
                  />
                  <span className="mosaic__tag"><span className="live-dot" aria-hidden="true" /> {s.tag}</span>
                </span>
                <span className="mosaic__body">
                  <span className="mosaic__title">{s.title}</span>
                                    <span className="mosaic__meta">
                    <span className="mosaic__real"><Icon name="check" />Real player screenshot</span>
                    <span className="mosaic__cta">Click to preview →</span>
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="mosaic__nav">
        <button type="button" className="round-btn" onClick={() => slide(-1)} aria-label="Scroll screenshots left"><Icon name="arrow" style={{ transform: 'rotate(180deg)' }} /></button>
        <button type="button" className="round-btn" onClick={() => slide(1)} aria-label="Scroll screenshots right"><Icon name="arrow" /></button>
      </div>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label={current ? current.title : 'Screenshot preview'}
        onClose={() => setOpen(false)}
        onClick={(e) => { if (e.target === dialogRef.current) setOpen(false); }}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); }}
      >
        {open && current && (
          <figure className="lightbox__inner">
            <Image src={current.image} alt={`MojoOTT player screenshot: ${current.title}`} width={screenSize(current.image)[0]} height={screenSize(current.image)[1]} unoptimized />
            <figcaption><strong>{current.title}</strong> — {current.text} <span className="lightbox__count">{index + 1} / {count}</span></figcaption>
            <button type="button" className="lightbox__close" onClick={() => setOpen(false)} aria-label="Close preview"><Icon name="close" /></button>
            {count > 1 && (
              <>
                <button type="button" className="lightbox__arrow lightbox__arrow--prev" onClick={() => go(-1)} aria-label="Previous screenshot"><Icon name="arrow" style={{ transform: 'rotate(180deg)' }} /></button>
                <button type="button" className="lightbox__arrow lightbox__arrow--next" onClick={() => go(1)} aria-label="Next screenshot"><Icon name="arrow" /></button>
              </>
            )}
          </figure>
        )}
      </dialog>
    </div>
  );
}
