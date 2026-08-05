'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useSyncExternalStore } from 'react';

const emptySubscribe = () => () => {};
function useMounted() {
  return useSyncExternalStore(emptySubscribe, () => true, () => false);
}

interface NewspaperModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function NewspaperModal({ isOpen, onClose }: NewspaperModalProps) {
  const mounted = useMounted();
  const [contentVisible, setContentVisible] = useState(false);
  const [foldsVisible, setFoldsVisible] = useState(true);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    },
    [onClose]
  );

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
      // After unfold animation completes, show content
      const timer0 = setTimeout(() => {
        setContentVisible(false);
        setFoldsVisible(true);
      }, 0);
      const timer1 = setTimeout(() => setContentVisible(true), 1300);
      const timer2 = setTimeout(() => setFoldsVisible(false), 1600);
      return () => {
        document.removeEventListener('keydown', handleKeyDown);
        document.body.style.overflow = '';
        clearTimeout(timer0);
        clearTimeout(timer1);
        clearTimeout(timer2);
      };
    } else {
      document.body.style.overflow = '';
    }
  }, [isOpen, handleKeyDown]);

  if (!mounted) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          {/* Dark overlay */}
          <motion.div
            className="absolute inset-0 bg-black/85 backdrop-blur-sm"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Newspaper container with unfold animation */}
          <motion.div
            className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-sm"
            style={{ perspective: '1400px' }}
            initial={{
              scaleX: 0.25,
              scaleY: 0.25,
              rotateY: -30,
              opacity: 0,
            }}
            animate={{
              scaleX: 1,
              scaleY: 1,
              rotateY: 0,
              opacity: 1,
            }}
            exit={{
              scaleX: 0.25,
              scaleY: 0.25,
              rotateY: 30,
              opacity: 0,
            }}
            transition={{
              duration: 1.2,
              ease: [0.22, 1, 0.36, 1],
              times: [0, 0.35, 0.7, 1],
            }}
          >
            {/* Newspaper paper */}
            <div className="newspaper-paper relative p-6 sm:p-8 md:p-10 lg:p-12 shadow-2xl">
              {/* Fold lines (vertical and horizontal creases) */}
              <AnimatePresence>
                {foldsVisible && (
                  <>
                    <motion.div
                      className="absolute top-0 bottom-0 left-1/2 w-px z-20 pointer-events-none"
                      style={{
                        background: 'linear-gradient(to bottom, transparent 5%, rgba(139,115,85,0.25) 20%, rgba(139,115,85,0.3) 50%, rgba(139,115,85,0.25) 80%, transparent 95%)',
                      }}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.5 }}
                    />
                    <motion.div
                      className="absolute left-0 right-0 top-1/2 h-px z-20 pointer-events-none"
                      style={{
                        background: 'linear-gradient(to right, transparent 5%, rgba(139,115,85,0.2) 20%, rgba(139,115,85,0.25) 50%, rgba(139,115,85,0.2) 80%, transparent 95%)',
                      }}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.5 }}
                    />
                  </>
                )}
              </AnimatePresence>

              {/* Close button */}
              <button
                onClick={onClose}
                className="absolute top-3 right-3 sm:top-4 sm:right-4 z-30 w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-full bg-[#2C1810]/10 hover:bg-[#2C1810]/20 transition-colors duration-200 group"
                aria-label="Close newspaper"
              >
                <X className="w-4 h-4 sm:w-5 sm:h-5 text-[#2C1810]/60 group-hover:text-[#2C1810] transition-colors" />
              </button>

              {/* Content with fade-in after unfold */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: contentVisible ? 1 : 0 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
              >
                {/* Masthead */}
                <div className="text-center mb-6 sm:mb-8 pb-4 sm:pb-6 border-b-2 border-[#2C1810] relative">
                  {/* Top decorative line */}
                  <div className="flex items-center justify-center gap-2 mb-3">
                    <span className="h-px flex-1 bg-[#2C1810]/20" />
                    <span className="text-[#8B6914] text-xs sm:text-sm tracking-[0.3em] font-display font-bold">ESTABLISHED 2025</span>
                    <span className="h-px flex-1 bg-[#2C1810]/20" />
                  </div>

                  {/* Main title */}
                  <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-[#1A0F07] tracking-wider leading-none mb-2">
                    THE SLYMC CHRONICLE
                  </h2>

                  {/* Subtitle */}
                  <p className="font-body text-xs sm:text-sm text-[#5C4033] tracking-[0.2em] uppercase mt-2">
                    Vol. I &bull; Inaugural Edition &bull; Official Publication
                  </p>

                  {/* Decorative rule under masthead */}
                  <div className="flex items-center gap-1 mt-4">
                    <span className="h-[3px] flex-1 bg-[#2C1810]" />
                    <span className="h-[1px] flex-1 bg-[#2C1810]/40" />
                  </div>
                  <div className="flex items-center gap-1 mt-1">
                    <span className="h-[1px] flex-1 bg-[#2C1810]/40" />
                    <span className="h-[3px] flex-1 bg-[#2C1810]" />
                  </div>
                </div>

                {/* Headline */}
                <div className="text-center mb-6 sm:mb-8">
                  <h3 className="font-display text-xl sm:text-2xl md:text-3xl font-bold text-[#1A0F07] leading-tight">
                    Welcome to the Inaugural Edition of
                  </h3>
                  <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-black text-[#8B4513] mt-1 underline decoration-[#8B4513]/30 underline-offset-4">
                    Sri Lanka Youth Mathematics Challenge
                  </h3>
                </div>

                {/* Two-column body content */}
                <div className="newspaper-columns mb-8">
                  {/* Left column */}
                  <div className="newspaper-column">
                    <p className="font-body text-sm sm:text-base text-[#2C1810] leading-relaxed mb-4">
                      Proudly organized by the Mathematics Society of the University of Moratuwa, SLYMC represents a{' '}
                      <span className="font-bold text-[#5C2D0E]">historic milestone</span>{' '}
                      as the first and only nationwide mathematics competition of its kind in Sri Lanka. Our mission is to cultivate a culture of rigorous analytical thinking and provide a premier national platform to discover the brightest mathematical minds in the country.
                    </p>
                    <p className="font-body text-sm sm:text-base text-[#2C1810] leading-relaxed">
                      This initiative emerges from a deep commitment to advancing mathematical excellence among the youth of Sri Lanka, offering an unprecedented opportunity for students across the nation to showcase their talents on a grand stage.
                    </p>
                  </div>

                  {/* Column divider */}
                  <div className="hidden sm:block w-px bg-[#2C1810]/15 flex-shrink-0" />

                  {/* Right column */}
                  <div className="newspaper-column">
                    <p className="font-body text-sm sm:text-base text-[#2C1810] leading-relaxed mb-4">
                      The competition features two distinct participant categories:{' '}
                      <span className="font-bold text-[#5C2D0E]">University Applicants</span> and{' '}
                      <span className="font-bold text-[#5C2D0E]">Open Applicants</span>. All candidates will sit for a comprehensive physical written examination designed to test{' '}
                      <span className="font-bold text-[#5C2D0E]">raw problem solving ability</span>, logical deduction, and creative mathematical reasoning.
                    </p>
                    <p className="font-body text-sm sm:text-base text-[#2C1810] leading-relaxed">
                      The examination is carefully crafted by a team of distinguished mathematicians and educators to challenge participants across a wide spectrum of mathematical disciplines.
                    </p>
                  </div>
                </div>

                {/* Bottom highlight section */}
                <div className="border-t-2 border-[#2C1810] pt-6 sm:pt-8">
                  <div className="text-center mb-4">
                    <h4 className="font-display text-lg sm:text-xl font-bold text-[#1A0F07] tracking-wide uppercase">
                      Prizes and Recognition
                    </h4>
                  </div>
                  <div className="flex items-center justify-center gap-2 mb-4">
                    <span className="h-px w-12 bg-[#8B6914]/30" />
                    <span className="text-[#8B6914]">&#9830;</span>
                    <span className="h-px w-12 bg-[#8B6914]/30" />
                  </div>
                  <p className="font-body text-sm sm:text-base text-[#2C1810] leading-relaxed text-center max-w-2xl mx-auto">
                    Beyond the prestige of conquering this unprecedented national challenge, the top performers will be awarded{' '}
                    <span className="font-display font-bold text-lg sm:text-xl text-[#8B4513]">cash prizes</span>{' '}
                    in recognition of their exceptional mathematical prowess and dedication.
                  </p>
                </div>

                {/* Footer decorative element */}
                <div className="mt-8 flex items-center justify-center gap-2">
                  <span className="h-px flex-1 bg-[#2C1810]/20" />
                  <span className="font-display text-xs text-[#8B7355] tracking-[0.15em]">&#9860; MATHEMATICS SOCIETY &#9860;</span>
                  <span className="h-px flex-1 bg-[#2C1810]/20" />
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
