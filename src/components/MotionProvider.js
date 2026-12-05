'use client';

import { MotionConfig } from 'framer-motion';

// Site-wide: framer-motion skips transform/layout animations when the OS asks for reduced motion.
export default function MotionProvider({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
