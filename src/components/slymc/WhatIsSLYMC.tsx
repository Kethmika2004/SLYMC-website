'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { SectionTitle } from '@/components/slymc/SectionTitle';
import { AnimatedBackground } from '@/components/slymc/AnimatedBackground';
import AnimatedParchment from '@/components/slymc/AnimatedParchment';
import NewspaperModal from '@/components/slymc/NewspaperModal';
import { useSyncExternalStore } from 'react';

const emptySubscribe = () => () => {};
function useMounted() {
  return useSyncExternalStore(emptySubscribe, () => true, () => false);
}

export default function WhatIsSLYMC() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const mounted = useMounted();

  if (!mounted) return null;

  return (
    <div>
      <section
        id="what"
        className="relative py-24 md:py-36 overflow-hidden"
        style={{ backgroundColor: '#1C1812' }}
      >
        <AnimatedBackground />

        {/* Animated gold glow orbs */}
        <motion.div
          className="absolute top-20 left-10 w-72 h-72 rounded-full blur-3xl pointer-events-none"
          style={{
            background:
              'radial-gradient(circle, rgba(212,168,67,0.12) 0%, transparent 70%)',
          }}
          animate={{ scale: [1, 1.3, 1], opacity: [0.15, 0.25, 0.15] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 rounded-full blur-3xl pointer-events-none"
          style={{
            background:
              'radial-gradient(circle, rgba(107,29,42,0.15) 0%, transparent 70%)',
          }}
          animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1.5,
          }}
        />

        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          {/* Section title */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mb-12 md:mb-16"
          >
            <SectionTitle label="CLASSIFIED DOSSIER" title="What is SLYMC?" />
          </motion.div>

          {/* BIG animated parchment image with parallax */}
          <AnimatedParchment onClick={() => setIsModalOpen(true)} />

          {/* Subtle hint text */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 1.2 }}
            className="text-center mt-10 font-body text-sm text-parchment/30 italic"
          >
            Tap the parchment to reveal the full chronicle...
          </motion.p>
        </div>
      </section>

      {/* Newspaper Modal */}
      <NewspaperModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
