'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

export default function ScrollCurrentEffect() {
  const [mounted, setMounted] = useState(false);
  const [enabled, setEnabled] = useState(true);

  // 1. Real scroll-position binding via Framer Motion's useScroll()
  const { scrollY } = useScroll();

  // Smooth spring physics for fluid deceleration when scroll stops
  const smoothScrollY = useSpring(scrollY, {
    damping: 30,
    stiffness: 160,
    mass: 0.2,
  });

  // 2. Short, subtle traveling spark dashoffsets (x=15 far left gold, x=985 far right cyan)
  const pulseOffset1 = useTransform(smoothScrollY, (y) => -y * 0.85);
  const pulseOffset2 = useTransform(smoothScrollY, (y) => -y * 1.1 + 300);

  // 3. Subtle ambient spark bubble oscillations (clamped +/- 30px)
  const bubbleY1 = useTransform(smoothScrollY, (y) => Math.sin(y * 0.005) * 30);
  const bubbleY2 = useTransform(smoothScrollY, (y) => Math.cos(y * 0.005) * 30);

  useEffect(() => {
    setMounted(true);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setEnabled(false);
    }
  }, []);

  if (!mounted || !enabled) return null;

  const content = (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {/* 2. SVG with viewBox="0 0 1000 3500" — 2 Far-Margin Circuit Lines (x=15, x=985) */}
      <svg className="w-full h-full" viewBox="0 0 1000 3500" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
        {/* Static Base Lines (15% opacity, 1.2px width) */}
        <g fill="none" strokeWidth="1.2" strokeOpacity="0.15">
          <path d="M 15 0 V 3500" stroke="#F4C430" />
          <path d="M 985 0 V 3500" stroke="#06B6D4" />
        </g>

        {/* Moving Spark Segment (70% opacity, 60px spark, 5px glow blur) */}
        <g fill="none" strokeWidth="1.8">
          {/* Far-Left Gold Spark (x=15) */}
          <motion.path
            d="M 15 0 V 3500"
            stroke="#F4C430"
            strokeOpacity="0.75"
            strokeDasharray="60 850"
            style={{
              strokeDashoffset: pulseOffset1,
              filter: 'drop-shadow(0px 0px 5px #F4C430)',
            }}
          />

          {/* Far-Right Cyan Spark (x=985) */}
          <motion.path
            d="M 985 0 V 3500"
            stroke="#06B6D4"
            strokeOpacity="0.7"
            strokeDasharray="65 900"
            style={{
              strokeDashoffset: pulseOffset2,
              filter: 'drop-shadow(0px 0px 5px #06B6D4)',
            }}
          />
        </g>
      </svg>

      {/* Two Ambient Spark Dots (w-1.5 h-1.5, 50% opacity) */}
      <motion.div
        style={{ y: bubbleY1 }}
        className="absolute top-[15%] left-[1.2%] w-1.5 h-1.5 rounded-full bg-accent-gold shadow-[0_0_6px_#F4C430] opacity-50"
      />
      <motion.div
        style={{ y: bubbleY2 }}
        className="absolute top-[75%] left-[98.2%] w-1.5 h-1.5 rounded-full bg-accent-cyan shadow-[0_0_6px_#06B6D4] opacity-50"
      />
    </div>
  );

  return createPortal(content, document.body);
}
