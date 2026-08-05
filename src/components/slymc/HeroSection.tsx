'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, ExternalLink, BookOpen } from 'lucide-react';
import { FloatingEquations } from '@/components/slymc/FloatingEquations';

const navLinks = [
  { label: 'What is SLYMC', href: '#what' },
  { label: 'Timeline', href: '#timeline' },
  { label: 'Sources', href: '#sources' },
  { label: 'Contact', href: '#contact' },
];

const titleLetters = 'SLYMC'.split('');

export default function HeroSection() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/images/hero-bg.png)' }}
      />

      {/* Heavy Vignette Overlay */}
      <div className="vignette-overlay absolute inset-0 z-[1]" />

      {/* Floating Equations */}
      <div className="absolute inset-0 z-[3]">
        <FloatingEquations />
      </div>

      {/* Navigation Bar */}
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-black/80 backdrop-blur-xl border-b border-gold/10 shadow-lg shadow-black/40'
            : 'bg-black/30 backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          {/* Left: SLYMC text only, no logos */}
          <a href="#hero" className="flex items-center group">
            <span className="font-display text-gold/90 text-lg sm:text-xl font-bold tracking-wider group-hover:text-gold transition-colors duration-300">
              SLYMC
            </span>
          </a>

          {/* Right: Desktop Nav Links */}
          <ul className="hidden md:flex items-center gap-1">
            {navLinks.map((link, i) => (
              <li key={link.href}>
                <motion.a
                  href={link.href}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.08, duration: 0.5 }}
                  className="relative px-4 py-2 text-sm font-body tracking-wide text-parchment/70 hover:text-gold transition-colors duration-300 group"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-1/2 h-px w-0 -translate-x-1/2 bg-gold/60 transition-all duration-300 group-hover:w-3/4" />
                </motion.a>
              </li>
            ))}
          </ul>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden relative z-50 p-2 text-parchment/80 hover:text-gold transition-colors"
            aria-label="Open navigation menu"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-2xl flex flex-col items-center justify-center gap-8"
          >
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-5 right-5 p-2 text-parchment/80 hover:text-gold transition-colors"
              aria-label="Close navigation menu"
            >
              <X className="h-7 w-7" />
            </button>
            {navLinks.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: i * 0.08, duration: 0.4, ease: 'easeOut' }}
                className="text-2xl sm:text-3xl font-display text-parchment/80 hover:text-gold transition-colors duration-300"
              >
                {link.label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Center Content */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 text-center">
        {/* Two Logos + Registration Badge */}
        <motion.div
          initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center gap-4 mb-8 sm:mb-10"
        >
          {/* Two logos side by side */}
          <div className="flex items-center gap-6 sm:gap-8">
            <motion.img
              src="/images/maths-society-new.png"
              alt="Mathematics Society"
              className="h-12 sm:h-14 md:h-16 w-auto mix-blend-screen"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            />
            <div className="w-px h-10 sm:h-12 bg-gold/30" />
            <motion.img
              src="/images/slymc-logo.png"
              alt="SLYMC Logo"
              className="h-12 sm:h-14 md:h-16 w-auto opacity-90"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
            />
          </div>

          {/* Registration badge below logos */}
          <span className="inline-flex items-center gap-2.5 rounded-full border border-gold/20 bg-black/50 px-5 py-2 backdrop-blur-sm">
            <span className="relative flex h-2.5 w-2.5">
              <span className="status-blink absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            <span className="text-xs sm:text-sm font-body tracking-[0.25em] text-gold-light font-semibold uppercase">
              Registration: Open
            </span>
          </span>
        </motion.div>

        {/* Main Title: Staggered Letter Animation */}
        <h1 className="mb-4 sm:mb-6 flex flex-wrap justify-center">
          {titleLetters.map((letter, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 60, rotateX: -90 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.6 + i * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="gold-shimmer inline-block font-display text-6xl sm:text-8xl md:text-9xl font-bold tracking-tight text-gold"
              style={{ textShadow: '0 0 40px rgba(212,175,55,0.3)' }}
            >
              {letter}
            </motion.span>
          ))}
        </h1>

        {/* Subtitle: Increased font size */}
        <motion.p
          initial={{ opacity: 0, y: 30, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{
            duration: 0.8,
            delay: 1.3,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="font-body text-2xl sm:text-3xl md:text-4xl text-parchment/90 max-w-3xl leading-relaxed mb-6 sm:mb-8"
        >
          Sri Lanka Youth Mathematics Challenge
        </motion.p>

        {/* Math Quote: Made more visible */}
        <motion.blockquote
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 0.9,
            delay: 1.6,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mb-10 sm:mb-14 max-w-xl"
        >
          <p className="font-body italic text-base sm:text-lg md:text-xl text-parchment/80 leading-relaxed gold-glow">
            &ldquo;Mathematics is the queen of the sciences.&rdquo;
          </p>
          <cite className="mt-2 block text-sm sm:text-base text-gold/80 not-italic tracking-wide font-display">
            Carl Friedrich Gauss
          </cite>
        </motion.blockquote>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 1.9,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6"
        >
          {/* Primary CTA: Register */}
          <a
            href="https://forms.gle/SKYSe2fdbNQn7Diq9"
            target="_blank"
            rel="noopener noreferrer"
          >
            <motion.span
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="maroon-glow-border inline-flex items-center gap-2.5 rounded-lg bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-600 px-8 py-3.5 text-sm sm:text-base font-bold tracking-widest text-maroon-dark shadow-lg shadow-amber-900/20 transition-shadow duration-300 hover:shadow-amber-700/40"
            >
              REGISTER NOW
              <ExternalLink className="h-4 w-4" />
            </motion.span>
          </a>

          {/* Secondary CTA: View Handbook */}
          <a
            href="https://drive.google.com/file/d/1MmvcfRK5fJ_0_AsDSu--7K-Zs7GJQgDq/view"
            target="_blank"
            rel="noopener noreferrer"
          >
            <motion.span
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2.5 rounded-lg border-2 border-gold/40 bg-transparent px-8 py-3.5 text-sm sm:text-base font-semibold tracking-widest text-gold-light transition-all duration-300 hover:border-gold/70 hover:bg-gold/5 hover:text-gold"
            >
              <BookOpen className="h-4 w-4" />
              VIEW HANDBOOK
            </motion.span>
          </a>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.6, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-xs font-body tracking-[0.3em] text-parchment/30 uppercase">
              Scroll
            </span>
            <ChevronDown className="h-5 w-5 text-parchment/30" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
