'use client';

import { useRef, useCallback } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ScrollText, Sparkles } from 'lucide-react';

interface AnimatedParchmentProps {
  onClick: () => void;
}

export default function AnimatedParchment({ onClick }: AnimatedParchmentProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { stiffness: 50, damping: 20, mass: 0.5 };
  const rotateX = useSpring(
    useTransform(mouseY, [-0.5, 0.5], [5, -5]),
    springConfig
  );
  const rotateY = useSpring(
    useTransform(mouseX, [-0.5, 0.5], [-5, 5]),
    springConfig
  );

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!containerRef.current || (typeof window !== 'undefined' && window.innerWidth < 768)) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
      const y = (e.clientY - rect.top - rect.height / 2) / rect.height;
      mouseX.set(x);
      mouseY.set(y);
    },
    [mouseX, mouseY]
  );

  const handleMouseLeave = useCallback(() => {
    mouseX.set(0);
    mouseY.set(0);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, scale: 0.8, y: 60 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      className="relative mx-auto max-w-3xl cursor-pointer select-none"
      onClick={onClick}
    >
      {/* Multi-layered golden glow behind image */}
      <motion.div
        className="absolute rounded-2xl blur-md md:blur-xl pointer-events-none"
        style={{
          top: '-15px',
          left: '-15px',
          right: '-15px',
          bottom: '-15px',
          background:
            'linear-gradient(135deg, rgba(212,168,67,0.25), rgba(107,29,42,0.15), rgba(212,168,67,0.25))',
        }}
        animate={{ opacity: [0.3, 0.7, 0.3], scale: [1, 1.03, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="hidden md:block absolute rounded-xl blur-md pointer-events-none"
        style={{
          top: '-8px',
          left: '-8px',
          right: '-8px',
          bottom: '-8px',
          background:
            'linear-gradient(135deg, rgba(212,168,67,0.35), rgba(184,145,46,0.2), rgba(212,168,67,0.35))',
        }}
        animate={{ opacity: [0.5, 0.9, 0.5] }}
        transition={{
          duration: 2.5,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 0.5,
        }}
      />

      {/* Main image container with float animation */}
      <motion.div
        className="relative rounded-xl border-2 border-gold/50 p-2 shadow-2xl shadow-gold/20"
        style={{
          animation: 'float-slow 6s ease-in-out infinite',
          transformStyle: 'preserve-3d',
        }}
        whileHover={{
          scale: 1.02,
          transition: { duration: 0.3 },
        }}
      >
        {/* Inner glow border */}
        <div className="absolute inset-0 rounded-xl border border-gold/20 pointer-events-none z-10" />

        {/* The image */}
        <img
          src="/images/parchment.png"
          alt="Aged parchment with handwritten mathematical equations"
          className="w-full h-auto rounded-lg block"
          loading="lazy"
          draggable={false}
        />

        {/* Subtle vignette overlay on image */}
        <div
          className="absolute inset-0 rounded-lg pointer-events-none z-[5]"
          style={{
            background:
              'radial-gradient(ellipse at center, transparent 50%, rgba(28,24,18,0.3) 100%)',
          }}
        />

        {/* Corner ornaments floating */}
        <motion.span
          className="absolute top-4 left-4 text-gold/60 z-10 pointer-events-none select-none"
          animate={{ rotate: [0, 360], scale: [1, 1.2, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        >
          &#10022;
        </motion.span>
        <motion.span
          className="absolute top-4 right-4 text-gold/60 z-10 pointer-events-none select-none"
          animate={{ rotate: [360, 0], scale: [1, 1.2, 1] }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
            delay: 2,
          }}
        >
          &#10022;
        </motion.span>
        <motion.span
          className="absolute bottom-16 left-4 text-gold/40 z-10 pointer-events-none select-none"
          animate={{ y: [0, 8, 0], rotate: [0, 10, 0] }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <ScrollText className="w-6 h-6" />
        </motion.span>
        <motion.span
          className="absolute bottom-16 right-4 text-gold/40 z-10 pointer-events-none select-none"
          animate={{ y: [0, 6, 0], rotate: [0, -15, 0] }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 0.8,
          }}
        >
          <Sparkles className="w-5 h-5" />
        </motion.span>
      </motion.div>

      {/* "Click Here!" button - overlaid at bottom of image */}
      <motion.div
        className="absolute -bottom-5 left-1/2 -translate-x-1/2 z-20"
        initial={{ opacity: 0, y: 20, scale: 0.8 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{
          duration: 0.8,
          delay: 0.8,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        <motion.button
          animate={{
            scale: [1, 1.06, 1],
            boxShadow: [
              '0 4px 20px rgba(212,168,67,0.3), 0 0 0 0 rgba(212,168,67,0)',
              '0 6px 30px rgba(212,168,67,0.5), 0 0 0 6px rgba(212,168,67,0.1)',
              '0 4px 20px rgba(212,168,67,0.3), 0 0 0 0 rgba(212,168,67,0)',
            ],
          }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          whileHover={{
            scale: 1.1,
            boxShadow:
              '0 8px 40px rgba(212,168,67,0.6), 0 0 0 8px rgba(212,168,67,0.15)',
          }}
          whileTap={{ scale: 0.95 }}
          className="relative flex items-center gap-2.5 px-8 py-3.5 rounded-xl font-display font-bold text-base sm:text-lg tracking-wider text-[#2C1810] shadow-lg overflow-hidden"
          style={{
            background:
              'linear-gradient(135deg, #E8C96A 0%, #D4A843 40%, #B8912E 100%)',
          }}
        >
          {/* Shimmer sweep */}
          <motion.span
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.4) 50%, transparent 60%)',
              backgroundSize: '200% 100%',
            }}
            animate={{ backgroundPosition: ['200% 0', '-200% 0'] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'linear',
              repeatDelay: 2,
            }}
          />
          <span className="relative z-10">Click Here!</span>
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
