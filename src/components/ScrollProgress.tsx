import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * Thin scroll-linked gold progress line across the top of the viewport.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-50 h-[2.5px] origin-left bg-gradient-to-r from-[#214D37] via-[#B28A45] to-[#D7BA7A] pointer-events-none"
    />
  );
}
