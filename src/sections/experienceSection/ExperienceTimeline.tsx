'use client';

import { motion, useReducedMotion, useScroll } from 'motion/react';
import { useRef, useSyncExternalStore, type ReactNode } from 'react';

const railClass = 'absolute left-1 top-[0.875rem] bottom-2.5 w-px origin-top bg-rule-strong';

/** Nothing to subscribe to: the flag only tells the server snapshot from the client one. */
const subscribe = () => () => undefined;
const isClient = () => true;
const isServer = () => false;

/**
 * The ruled rail of the timeline, from the first dot to the last one.
 * It ships drawn, so the timeline reads without JavaScript, and is redrawn from the top
 * as the list scrolls past the line three quarters of the way down the viewport.
 */
const ExperienceTimeline = ({ children }: { children: ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null);
  const mounted = useSyncExternalStore(subscribe, isClient, isServer);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 75%'] });

  return (
    <div ref={ref} className="relative">
      {mounted && !reducedMotion ? (
        <motion.span aria-hidden="true" className={railClass} style={{ scaleY: scrollYProgress }} />
      ) : (
        <span aria-hidden="true" className={railClass} />
      )}
      {children}
    </div>
  );
};

export default ExperienceTimeline;
