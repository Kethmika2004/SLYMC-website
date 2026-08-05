"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Trophy, Award, FileBadge, Globe } from "lucide-react";
import { SectionTitle } from "@/components/slymc/SectionTitle";
import { AnimatedBackground } from "@/components/slymc/AnimatedBackground";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const cards = [
  { id: "prize-pool", icon: Trophy, delay: 0 },
  { id: "medals", icon: Award, delay: 0.2 },
  { id: "certificates", icon: FileBadge, delay: 0.4 },
  { id: "global-exposure", icon: Globe, delay: 0.6 },
];

function CountUpNumber({ target, isVisible }: { target: number; isVisible: boolean }) {
  const [count, setCount] = useState(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isVisible) return;
    const duration = 2000;
    const startTime = performance.now();
    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate);
      }
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isVisible, target]);

  return <span>Rs. {count.toLocaleString("en-IN")}+</span>;
}

function MedalShine({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex flex-col items-center gap-1.5">
      <div
        className="relative w-12 h-12 rounded-full flex items-center justify-center overflow-hidden"
        style={{
          background: `radial-gradient(circle at 35% 35%, ${color}, ${color}88, ${color}55)`,
          boxShadow: `0 0 12px ${color}55, 0 0 24px ${color}22`,
        }}
      >
        <span className="text-[10px] font-bold tracking-wider text-white/90 drop-shadow-md">
          {label}
        </span>
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.45) 0%, transparent 40%, transparent 60%, rgba(255,255,255,0.15) 100%)",
            animation: "shimmer 3s ease-in-out infinite",
            backgroundSize: "200% 200%",
          }}
        />
      </div>
    </div>
  );
}

export function WhyParticipate() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="why"
      className="relative py-24 md:py-32 overflow-hidden"
      style={{ backgroundColor: "#1C1812" }}
    >
      <AnimatedBackground />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle label="REWARDS" title="Why Participate?" />

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1: Prize Pool */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: cards[0].delay }}
            className="group paper-texture relative border-2 border-[#C9B97A]/40 rounded-xl p-6
                       hover:border-[#B8912E]/60 transition-all duration-500
                       hover:shadow-[0_0_30px_rgba(212,168,67,0.15)]
                       before:absolute before:top-0 before:left-0 before:right-0 before:h-[2px]
                       before:bg-gradient-to-r before:from-transparent before:via-[#B8912E]/60 before:to-transparent"
          >
            <div className="flex items-start justify-between mb-4">
              <Trophy className="w-7 h-7 text-[#8B4513]" />
              <svg width="28" height="28" viewBox="0 0 28 28" className="opacity-50">
                <circle cx="14" cy="14" r="12" fill="none" stroke="#B8912E" strokeWidth="1.5" />
                <circle cx="14" cy="14" r="8" fill="#B8912E" opacity="0.2" />
                <text x="14" y="18" textAnchor="middle" fontSize="10" fill="#B8912E" fontWeight="bold">★</text>
              </svg>
            </div>

            <p className="font-display text-4xl text-[#B8912E] mb-2">
              <CountUpNumber target={75000} isVisible={isVisible} />
            </p>

            <h3 className="font-display text-xl font-semibold text-[#2A1F0E] mb-3">
              Total Prize Pool
            </h3>

            <p className="font-body text-sm leading-relaxed text-[#3D2E1E]/90">
              Top 3 performers across both categories will be awarded cash prizes
              in recognition of their exceptional talent.
            </p>
          </motion.div>

          {/* Card 2: Medals */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: cards[1].delay }}
            className="group paper-texture relative border-2 border-[#C9B97A]/40 rounded-xl p-6
                       hover:border-[#B8912E]/60 transition-all duration-500
                       hover:shadow-[0_0_30px_rgba(212,168,67,0.15)]
                       before:absolute before:top-0 before:left-0 before:right-0 before:h-[2px]
                       before:bg-gradient-to-r before:from-transparent before:via-[#B8912E]/60 before:to-transparent"
          >
            <Award className="w-7 h-7 text-[#8B4513] mb-4" />

            <h3 className="font-display text-xl font-semibold text-[#2A1F0E] mb-4">
              Championship Medals
            </h3>

            <div className="flex items-center justify-center gap-6 mb-5">
              <MedalShine color="#FFD700" label="1ST" />
              <MedalShine color="#C0C0C0" label="2ND" />
              <MedalShine color="#CD7F32" label="3RD" />
            </div>

            <div className="space-y-2 font-body text-sm text-[#3D2E1E]/90">
              <p>
                <span className="text-[#B8912E] font-semibold">First Place:</span> Gold Medal + Cash Prize
              </p>
              <p>
                <span className="text-[#8B7355] font-semibold">Second Place:</span> Silver Medal + Cash Prize
              </p>
              <p>
                <span className="text-[#8B4513] font-semibold">Third Place:</span> Bronze Medal + Cash Prize
              </p>
            </div>

            <p className="font-body text-xs text-[#8B4513]/70 mt-3 italic">
              Each medal winner also receives a Special Recognition Certificate.
            </p>
          </motion.div>

          {/* Card 3: Certificates */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: cards[2].delay }}
            className="group paper-texture relative border-2 border-[#C9B97A]/40 rounded-xl p-6
                       hover:border-[#B8912E]/60 transition-all duration-500
                       hover:shadow-[0_0_30px_rgba(212,168,67,0.15)]
                       before:absolute before:top-0 before:left-0 before:right-0 before:h-[2px]
                       before:bg-gradient-to-r before:from-transparent before:via-[#B8912E]/60 before:to-transparent"
          >
            <FileBadge className="w-7 h-7 text-[#8B4513] mb-4" />

            <h3 className="font-display text-xl font-semibold text-[#2A1F0E] mb-5">
              Certificates
            </h3>

            <div className="space-y-4">
              <div className="flex items-start gap-3 p-3 rounded-lg bg-[#B8912E]/8 border border-[#B8912E]/20">
                <div className="w-2 h-2 rounded-full bg-[#B8912E] mt-1.5 shrink-0" />
                <div>
                  <p className="font-display text-sm font-semibold text-[#8B4513] mb-0.5">
                    Gold Honour Certificates
                  </p>
                  <p className="font-body text-xs text-[#3D2E1E]/80 leading-relaxed">
                    Top 10% of participants receive the prestigious Gold Honour
                    Certificate.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-lg bg-[#8B7355]/8 border border-[#8B7355]/20">
                <div className="w-2 h-2 rounded-full bg-[#8B7355] mt-1.5 shrink-0" />
                <div>
                  <p className="font-display text-sm font-semibold text-[#5C4A2A] mb-0.5">
                    Participation Certificates
                  </p>
                  <p className="font-body text-xs text-[#3D2E1E]/80 leading-relaxed">
                    Every registered participant receives an Official Verified
                    E Certificate.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 4: Global Exposure */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: cards[3].delay }}
            className="group paper-texture relative border-2 border-[#C9B97A]/40 rounded-xl p-6
                       hover:border-[#B8912E]/60 transition-all duration-500
                       hover:shadow-[0_0_30px_rgba(212,168,67,0.15)]
                       before:absolute before:top-0 before:left-0 before:right-0 before:h-[2px]
                       before:bg-gradient-to-r before:from-transparent before:via-[#B8912E]/60 before:to-transparent"
          >
            <div className="flex items-start justify-between mb-4">
              <Globe className="w-7 h-7 text-[#8B4513]" />
              <svg width="28" height="28" viewBox="0 0 28 28" className="opacity-40">
                <circle cx="14" cy="14" r="11" fill="none" stroke="#B8912E" strokeWidth="1" />
                <ellipse cx="14" cy="14" rx="5" ry="11" fill="none" stroke="#B8912E" strokeWidth="0.8" />
                <line x1="3" y1="14" x2="25" y2="14" stroke="#B8912E" strokeWidth="0.8" />
                <ellipse cx="14" cy="8" rx="9" ry="3" fill="none" stroke="#B8912E" strokeWidth="0.6" />
                <ellipse cx="14" cy="20" rx="9" ry="3" fill="none" stroke="#B8912E" strokeWidth="0.6" />
              </svg>
            </div>

            <h3 className="font-display text-xl font-semibold text-[#2A1F0E] mb-3">
              Guidance &amp; Global Exposure
            </h3>

            <p className="font-body text-sm leading-relaxed text-[#3D2E1E]/90">
              Participants will receive guidance towards the International Youth
              Maths Challenge (IYMC), and will have the opportunity to work with
              mathematics enthusiasts and researchers from both local and foreign
              regions.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
