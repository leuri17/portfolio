'use client';

import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState, type ReactNode } from 'react';

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const variants = {
  hidden: { opacity: 0, y: 12 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.4, ease } },
};

/**
 * One entrance per band: a 12 px rise and a fade, the first time a fifth of the band is in view.
 * The server HTML carries no hidden state: a band that starts below the fold is hidden after mount,
 * and a band that is already in view is left as it is.
 */
const Reveal = ({ children }: { children: ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [armed, setArmed] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const element = ref.current;
    if (!element || reducedMotion) return;
    if (element.getBoundingClientRect().top > window.innerHeight) setArmed(true);
  }, [reducedMotion]);

  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={armed ? 'hidden' : 'shown'}
      whileInView="shown"
      viewport={{ once: true, amount: 0.2 }}
      variants={variants}
    >
      {children}
    </motion.div>
  );
};

export default Reveal;
