'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      return;
    }

    let lenis: Lenis | null = null;
    const onTick = (time: number) => {
      lenis?.raf(time * 1000);
    };

    const rafId = window.requestAnimationFrame(() => {
      lenis = new Lenis({
        duration: 1.0,
        smoothWheel: true,
        touchMultiplier: 1.2,
      });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(onTick);
      gsap.ticker.lagSmoothing(0);
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      gsap.ticker.remove(onTick);
      lenis?.destroy();
    };
  }, []);

  useEffect(() => {
    // Refresh ScrollTrigger measurements smoothly on route navigation
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  return <>{children}</>;
}
