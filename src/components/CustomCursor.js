import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const CustomCursor = () => {
  const pointerX = useMotionValue(-40);
  const pointerY = useMotionValue(-40);
  const x = useSpring(pointerX, { damping: 24, stiffness: 320, mass: 0.35 });
  const y = useSpring(pointerY, { damping: 24, stiffness: 320, mass: 0.35 });
  const [isVisible, setIsVisible] = useState(false);
  const [sparks, setSparks] = useState([]);
  const previousPosition = useRef(null);
  const lastSparkAt = useRef(0);
  const nextSparkId = useRef(0);

  useEffect(() => {
    const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (
      prefersReducedMotion.matches ||
      !hasFinePointer.matches
    ) {
      return undefined;
    }

    const handlePointerMove = (event) => {
      pointerX.set(event.clientX + 8);
      pointerY.set(event.clientY + 8);
      setIsVisible(true);

      const previous = previousPosition.current;
      const now = Date.now();
      if (previous && now - lastSparkAt.current >= 75) {
        const deltaX = event.clientX - previous.x;
        const deltaY = event.clientY - previous.y;
        const distance = Math.hypot(deltaX, deltaY);

        if (distance > 3) {
          const trailAngle = Math.atan2(deltaY, deltaX) + Math.PI;
          const colors = ['var(--accent)', '#f4c95d', 'var(--ink)'];
          const newSparks = Array.from({ length: 3 }, (_, index) => {
            const angle = trailAngle + (Math.random() - 0.5) * 1.4;
            const startDistance = 5 + Math.random() * 7;
            const travelDistance = 10 + Math.random() * 14;

            return {
              id: nextSparkId.current++,
              x: event.clientX + Math.cos(angle) * startDistance,
              y: event.clientY + Math.sin(angle) * startDistance,
              dx: Math.cos(angle) * travelDistance,
              dy: Math.sin(angle) * travelDistance - 2,
              color: colors[index],
            };
          });

          setSparks((current) => [...current, ...newSparks].slice(-24));
          lastSparkAt.current = now;
        }
      }

      previousPosition.current = { x: event.clientX, y: event.clientY };
    };
    const hideSprite = () => {
      setIsVisible(false);
      previousPosition.current = null;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', hideSprite);
    window.addEventListener('blur', hideSprite);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', hideSprite);
      window.removeEventListener('blur', hideSprite);
    };
  }, [pointerX, pointerY]);

  return (
    <>
      {sparks.map((spark) => (
        <motion.svg
          key={spark.id}
          aria-hidden="true"
          viewBox="0 0 12 12"
          className="pointer-events-none fixed left-0 top-0 z-[99] h-3 w-3"
          initial={{ x: spark.x, y: spark.y, opacity: 0, scale: 0.3 }}
          animate={{
            x: spark.x + spark.dx,
            y: spark.y + spark.dy,
            opacity: [0, 1, 0],
            scale: [0.3, 1, 0],
            rotate: 90,
          }}
          transition={{ duration: 0.48, ease: 'easeOut' }}
          onAnimationComplete={() => {
            setSparks((current) => current.filter((item) => item.id !== spark.id));
          }}
        >
          <path
            d="M6 .5 7.5 4.5 11.5 6 7.5 7.5 6 11.5 4.5 7.5 .5 6 4.5 4.5 6 .5Z"
            fill={spark.color}
          />
        </motion.svg>
      ))}

      <motion.div
        aria-hidden="true"
        className="cursor-sprite pointer-events-none fixed left-0 top-0 z-[100] h-11 w-10"
        style={{ x, y }}
        initial={{ opacity: 0 }}
        animate={{ opacity: isVisible ? 1 : 0 }}
        transition={{ opacity: { duration: 0.18 } }}
      >
        <motion.svg
          viewBox="0 0 48 52"
          className="h-full w-full drop-shadow-[0_2px_6px_rgba(224,123,78,0.45)]"
          animate={{ y: [0, -2, 0], rotate: [-2, 2, -2] }}
          transition={{ duration: 0.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path
            d="m20 29-6 8-6 4 5 2 8-4 5-8"
            fill="none"
            stroke="#47352a"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="m28 29 6 6-1 8 5 1 3-10-7-9"
            fill="none"
            stroke="#47352a"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="m19 20-7 5-4-3"
            fill="none"
            stroke="#edc3a0"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="m29 20 7-5 4 2"
            fill="none"
            stroke="#edc3a0"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M18 19c2-3 10-3 12 0l2 12H16l2-12Z"
            fill="var(--accent)"
            stroke="var(--paper)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="24" cy="10" r="6.5" fill="#edc3a0" stroke="#47352a" strokeWidth="1" />
          <path d="M18 9c0-8 12-9 13 0l-3-1-2-2-4 3-4 1Z" fill="#33241c" />
          <circle cx="22" cy="11" r=".7" fill="#211a13" />
          <circle cx="26" cy="11" r=".7" fill="#211a13" />
          <path d="M22.5 13.5q1.5 1.2 3 0" fill="none" stroke="#8c5142" strokeWidth=".8" strokeLinecap="round" />
        </motion.svg>
      </motion.div>
    </>
  );
};

export default CustomCursor;
