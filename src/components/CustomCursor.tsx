'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only run on desktop devices with pointer input
    if (window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    const onMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const onMouseDown = () => setIsClicking(true);
    const onMouseUp = () => setIsClicking(false);
    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    const handleHoverStart = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.closest('a') ||
        target.closest('button') ||
        target.closest('input') ||
        target.closest('select') ||
        target.closest('textarea') ||
        target.closest('[role="button"]')
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousemove', handleHoverStart);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousemove', handleHoverStart);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {/* Outer Rotating Mechanical Gear / Electric Voltage Ring */}
      <motion.div
        className="fixed top-0 left-0 rounded-full border border-accent-gold/60 flex items-center justify-center pointer-events-none"
        animate={{
          x: mousePosition.x - (isHovered ? 28 : 20),
          y: mousePosition.y - (isHovered ? 28 : 20),
          scale: isClicking ? 0.75 : isHovered ? 1.4 : 1,
          rotate: 360,
        }}
        transition={{
          x: { type: 'spring', stiffness: 500, damping: 28, mass: 0.5 },
          y: { type: 'spring', stiffness: 500, damping: 28, mass: 0.5 },
          scale: { duration: 0.15 },
          rotate: { repeat: Infinity, duration: 8, ease: 'linear' },
        }}
        style={{
          width: isHovered ? 56 : 40,
          height: isHovered ? 56 : 40,
        }}
      >
        {/* Gear Teeth Accent */}
        <div className="absolute inset-0 rounded-full border border-dashed border-primary-light/80 animate-spin" style={{ animationDuration: '12s' }} />
      </motion.div>

      {/* Inner Glowing Electric Volt Spark Core */}
      <motion.div
        className="fixed top-0 left-0 w-3 h-3 bg-accent-gold rounded-full pointer-events-none shadow-glowGold"
        animate={{
          x: mousePosition.x - 6,
          y: mousePosition.y - 6,
          scale: isClicking ? 1.6 : isHovered ? 0.6 : 1,
        }}
        transition={{
          x: { type: 'spring', stiffness: 1000, damping: 40 },
          y: { type: 'spring', stiffness: 1000, damping: 40 },
        }}
      >
        {/* Pulsing Electric Center Spark */}
        <span className="absolute inset-0 rounded-full bg-primary-light/70 animate-ping opacity-75" />
      </motion.div>
    </div>
  );
}
