'use client';

import { MotionConfig } from 'motion/react';
import type { ReactNode } from 'react';

/** The reduced-motion preference for every animated component: transforms and layout animations switch off, opacity stays. */
const MotionProvider = ({ children }: { children: ReactNode }) => (
  <MotionConfig reducedMotion="user">{children}</MotionConfig>
);

export default MotionProvider;
