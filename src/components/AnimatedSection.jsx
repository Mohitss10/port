import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

/**
 * Reusable scroll-triggered animated wrapper.
 * Fades + translates in when the element enters the viewport.
 */
const AnimatedSection = ({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  duration = 0.6,
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  const getInitial = () => {
    switch (direction) {
      case 'up':    return { opacity: 0, y: 28 };
      case 'down':  return { opacity: 0, y: -28 };
      case 'left':  return { opacity: 0, x: 28 };
      case 'right': return { opacity: 0, x: -28 };
      default:      return { opacity: 0, y: 28 };
    }
  };

  return (
    <motion.div
      ref={ref}
      initial={getInitial()}
      animate={isInView ? { opacity: 1, y: 0, x: 0 } : getInitial()}
      transition={{
        duration,
        delay,
        ease: [0.21, 0.47, 0.32, 0.98],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default AnimatedSection;
