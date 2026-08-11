'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

// Target event date: August 29, 2026 at 1:15 PM (13:15) Sri Lanka Time (UTC+5:30)
const TARGET_DATE = new Date('2026-08-29T13:15:00+05:30').getTime();

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isExpired: boolean;
}

function calculateTimeLeft(): TimeLeft {
  const now = new Date().getTime();
  const difference = TARGET_DATE - now;

  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: true };
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
    isExpired: false,
  };
}

export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (!mounted) {
    // Return placeholder with exact dimensions to avoid layout shift
    return (
      <div className="my-6 sm:my-8 flex flex-col items-center w-full max-w-xl">
        <div className="h-24 sm:h-28 w-full animate-pulse rounded-2xl bg-black/40 border border-gold/20" />
      </div>
    );
  }

  const timeUnits = [
    { label: 'DAYS', value: timeLeft.days },
    { label: 'HOURS', value: timeLeft.hours },
    { label: 'MINUTES', value: timeLeft.minutes },
    { label: 'SECONDS', value: timeLeft.seconds },
  ];

  return (
    <div className="my-6 sm:my-8 flex flex-col items-center w-full max-w-2xl px-2">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full rounded-2xl border border-gold/40 bg-black/60 p-4 sm:p-6 backdrop-blur-md shadow-[0_0_30px_rgba(212,175,55,0.15)]"
      >
        {/* Subtle decorative header text */}
        <div className="mb-4 text-center">
          <span className="font-mono text-xs sm:text-sm tracking-[0.25em] text-gold-light/90 uppercase font-semibold">
            Countdown to Written Examination
          </span>
          <div className="mt-1 font-body text-xs sm:text-sm text-parchment/70 italic">
            Saturday, 29th August 2026 &bull; 1:15 PM
          </div>
        </div>

        {/* Time Units Grid */}
        <div className="grid grid-cols-4 gap-2 sm:gap-4 items-center justify-center">
          {timeUnits.map((unit) => (
            <div key={unit.label} className="flex flex-col items-center">
              {/* Digit Box */}
              <div className="relative flex h-16 w-full sm:h-20 md:h-22 max-w-[100px] items-center justify-center rounded-xl border border-gold/30 bg-gradient-to-b from-[#2C1810] to-[#1C1812] shadow-inner">
                {/* Gold shimmer border line at top */}
                <div className="absolute top-0 left-2 right-2 h-[1px] bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
                
                <span className="font-mono text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-gold gold-shimmer">
                  {String(unit.value).padStart(2, '0')}
                </span>
              </div>

              {/* Unit Label */}
              <span className="mt-2 font-mono text-[10px] sm:text-xs font-semibold tracking-widest text-parchment/70 uppercase">
                {unit.label}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
