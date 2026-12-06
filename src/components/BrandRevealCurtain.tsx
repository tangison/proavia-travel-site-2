'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { MEDIA } from '../data/proaviaData';

export function BrandRevealCurtain() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let shouldShow = true;
    try {
      shouldShow = !window.sessionStorage.getItem('proavia-curtain-seen');
    } catch {
      shouldShow = true;
    }
    if (!shouldShow) return;

    setVisible(true);
    const timer = window.setTimeout(() => {
      setVisible(false);
      try {
        window.sessionStorage.setItem('proavia-curtain-seen', '1');
      } catch {
        // ignore storage errors
      }
    }, 960);
    return () => window.clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div aria-hidden="true" className="pa-brand-reveal">
      <div className="pa-brand-reveal-orbit" />
      <div className="pa-brand-reveal-orbit-inner" />
      <Image
        src={MEDIA.logo}
        alt=""
        width={310}
        height={150}
        priority
        className="pa-brand-reveal-logo"
      />
    </div>
  );
}
