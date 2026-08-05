'use client';

import { motion } from 'framer-motion';
import { GraduationCap, BookOpenCheck, Sparkles } from 'lucide-react';
import { SectionTitle } from '@/components/slymc/SectionTitle';
import { AnimatedBackground } from '@/components/slymc/AnimatedBackground';

const cards = [
  {
    icon: GraduationCap,
    title: 'University Students',
    text: 'Undergraduate students enrolled in any recognized university in Sri Lanka.',
    accent: 'UNIVERSITY CATEGORY',
    symbol: '∫∑π',
  },
  {
    icon: BookOpenCheck,
    title: 'School Leavers',
    text: 'Students who have completed or are preparing to complete the G.C.E. Advanced Level Examination but are not yet enrolled in a university.',
    accent: 'OPEN CATEGORY',
    symbol: '∂Δ∇',
  },
  {
    icon: Sparkles,
    title: 'Math Enthusiasts',
    text: 'Any mathematics enthusiast who satisfies the age requirement of 26 years or younger on the competition date.',
    accent: 'AGE ≤ 26',
    symbol: '∞ φ θ',
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.15 * i,
      duration: 0.6,
      ease: 'easeOut',
    },
  }),
};

const iconVariants = {
  hidden: { opacity: 0, rotate: -90 },
  visible: {
    opacity: 1,
    rotate: 0,
    transition: { duration: 0.7, ease: 'easeOut' },
  },
};

export default function WhoCanParticipate() {
  return (
    <section
      id="who"
      className="relative overflow-hidden py-24 md:py-32"
      style={{ backgroundColor: '#1C1812' }}
    >
      <AnimatedBackground />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionTitle label="ELIGIBILITY" title="Who Can Participate?" />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mx-auto mt-6 max-w-2xl text-center text-base text-sepia/90 md:text-lg"
        >
          The Sri Lanka Youth Mathematics Challenge welcomes enthusiastic
          participants from across the country.
        </motion.p>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {cards.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                whileHover={{
                  scale: 1.02,
                  borderColor: 'rgba(212, 175, 55, 0.6)',
                  boxShadow:
                    '0 0 30px rgba(212, 175, 55, 0.15), 0 0 60px rgba(212, 175, 55, 0.08)',
                }}
                className="group paper-texture relative rounded-2xl border-2 border-[#C9B97A]/40 p-6 transition-all duration-300 md:p-8"
              >
                <span className="pointer-events-none absolute right-4 top-4 text-[11px] font-mono leading-none text-[#B8912E]/30 select-none md:right-5 md:top-5">
                  {card.symbol}
                </span>

                <motion.div
                  variants={iconVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#B8912E]/15 ring-1 ring-[#B8912E]/30"
                >
                  <Icon className="h-6 w-6 text-[#8B4513]" strokeWidth={1.8} />
                </motion.div>

                <h3 className="mb-3 text-xl font-semibold text-[#2A1F0E] md:text-2xl">
                  {card.title}
                </h3>

                <p className="mb-6 leading-relaxed text-[#3D2E1E]/90">
                  {card.text}
                </p>

                <span className="inline-block rounded-full border border-[#B8912E]/40 bg-[#B8912E]/10 px-3 py-1 text-xs font-medium tracking-widest text-[#8B4513]">
                  {card.accent}
                </span>
              </motion.div>
            );
          })}
        </div>

        {/* Ornament divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mx-auto mt-16 flex max-w-xs items-center gap-3 md:mt-20"
        >
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#B8912E]/50" />
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-[#B8912E]/50">
            <path d="M8 0L9.79 6.21L16 8L9.79 9.79L8 16L6.21 9.79L0 8L6.21 6.21L8 0Z" fill="currentColor" />
          </svg>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#B8912E]/50" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mx-auto mt-10 max-w-3xl text-center text-sm leading-relaxed text-sepia/70 md:mt-12 md:text-base"
        >
          Both categories will sit for the same examination paper, ensuring a
          common national standard while allowing every participant a fair and
          equal opportunity to compete.
        </motion.p>
      </div>
    </section>
  );
}
