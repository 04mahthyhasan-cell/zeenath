'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [isHovered, setIsHovered] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isOverModal, setIsOverModal] = useState(false);

  // High-performance Motion Values
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth springs
  const springConfig = { damping: 30, stiffness: 400, mass: 0.2 };
  const gearX = useSpring(mouseX, springConfig);
  const gearY = useSpring(mouseY, springConfig);

  const coreX = useSpring(mouseX, { damping: 40, stiffness: 1000, mass: 0.1 });
  const coreY = useSpring(mouseY, { damping: 40, stiffness: 1000, mass: 0.1 });

  const hoverRef = useRef(false);
  const modalRef = useRef(false);

  useEffect(() => {
    // Disable on touch / mobile devices
    if (window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    const onMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      // Detect if pointer is inside any modal dialog or popup container
      const insideModal = Boolean(
        target.closest('[role="dialog"]') ||
        target.closest('.modal-content') ||
        target.closest('.fixed.inset-0.z-50')
      );

      if (insideModal !== modalRef.current) {
        modalRef.current = insideModal;
        setIsOverModal(insideModal);
      }

      // Check interactive elements (only when outside modals)
      const isInteractive = !insideModal && Boolean(
        target.closest('a') ||
        target.closest('button') ||
        target.closest('input') ||
        target.closest('select') ||
        target.closest('textarea') ||
        target.closest('[role="button"]')
      );

      if (isInteractive !== hoverRef.current) {
        hoverRef.current = isInteractive;
        setIsHovered(isInteractive);
      }
    };

    const onMouseDown = () => setIsClicking(true);
    const onMouseUp = () => setIsClicking(false);
    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown, { passive: true });
    window.addEventListener('mouseup', onMouseUp, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
    };
  }, [isVisible, mouseX, mouseY]);

  // Hide custom cursor completely when over modal or invisible
  if (!isVisible || isOverModal) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[99999] overflow-hidden select-none">
      {/* Outer Mechanical Gear & Voltage Ring */}
      <motion.div
        className="fixed top-0 left-0 rounded-full border border-accent-gold/70 flex items-center justify-center pointer-events-none will-change-transform"
        style={{
          x: gearX,
          y: gearY,
          translateX: isHovered ? -28 : -20,
          translateY: isHovered ? -28 : -20,
          width: isHovered ? 56 : 40,
          height: isHovered ? 56 : 40,
        }}
        animate={{
          scale: isClicking ? 0.75 : isHovered ? 1.35 : 1,
          rotate: 360,
        }}
        transition={{
          scale: { duration: 0.15 },
          rotate: { repeat: Infinity, duration: 8, ease: 'linear' },
        }}
      >
        <div className="absolute inset-0 rounded-full border border-dashed border-primary-light/80 animate-spin" style={{ animationDuration: '10s' }} />
      </motion.div>

      {/* Inner Electric Spark Core */}
      <motion.div
        className="fixed top-0 left-0 w-3.5 h-3.5 bg-accent-gold rounded-full pointer-events-none shadow-glowGold will-change-transform"
        style={{
          x: coreX,
          y: coreY,
          translateX: -7,
          translateY: -7,
        }}
        animate={{
          scale: isClicking ? 1.5 : isHovered ? 0.6 : 1,
        }}
        transition={{ duration: 0.15 }}
      >
        <span className="absolute inset-0 rounded-full bg-primary-light/70 animate-ping opacity-75" />
      </motion.div>
    </div>
  );
}
