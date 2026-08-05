"use client";

import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/useScrollReveal";

interface SectionTitleProps {
  label: string;
  title: string;
  subtitle?: string;
}

export function SectionTitle({ label, title, subtitle }: SectionTitleProps) {
  const { ref, isVisible } = useScrollReveal();

  return (
    <div ref={ref} className="text-center mb-16">
      <motion.span
        className="inline-block font-mono text-xs tracking-[0.3em] uppercase text-gold/70 mb-4"
        initial={{ opacity: 0, y: 20 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        ◆ {label} ◆
      </motion.span>
      <motion.h2
        className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-gold mb-6"
        initial={{ opacity: 0, y: 30 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          className="font-body text-lg text-sepia/80 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {subtitle}
        </motion.p>
      )}
      <motion.div
        className="ornament-divider mt-6"
        initial={{ opacity: 0, scaleX: 0 }}
        animate={isVisible ? { opacity: 1, scaleX: 1 } : {}}
        transition={{ duration: 1, delay: 0.5 }}
      >
        <span className="text-gold text-lg">✦</span>
      </motion.div>
    </div>
  );
}
