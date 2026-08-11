"use client";

import { motion } from "framer-motion";
import { useEffect, useState, useMemo } from "react";
import {
  ClipboardCheck,
  GraduationCap,
  FileText,
  Trophy,
  Calendar,
} from "lucide-react";
import { SectionTitle } from "@/components/slymc/SectionTitle";
import { AnimatedBackground } from "@/components/slymc/AnimatedBackground";
import { useScrollReveal } from "@/hooks/useScrollReveal";

interface TimelineItem {
  date: string;
  title: string;
  description: string;
  icon: React.ElementType;
  status: "OPEN" | "UPCOMING";
}

const timelineData: TimelineItem[] = [
  {
    date: "August 2026",
    title: "Registration Opens",
    description:
      "Registration portal opens for all undergraduate participants and math enthusiasts across Sri Lanka. Individuals welcome.",
    icon: ClipboardCheck,
    status: "OPEN",
  },
  {
    date: "During Registration Period",
    title: "Training Sessions",
    description:
      "3 to 4 official training sessions conducted by Mathematical Experts! Designed to introduce competition style mathematics, problem solving strategies, and examination format.",
    icon: GraduationCap,
    status: "UPCOMING",
  },
  {
    date: "Saturday, 29 August 2026",
    title: "Written Examination",
    description:
      "A 2 hour physical written examination at the University of Moratuwa starting at 1.15 p.m. Testing raw problem solving ability, logical deduction, and creative mathematical reasoning.",
    icon: FileText,
    status: "UPCOMING",
  },
  {
    date: "Saturday, 19 September 2026",
    title: "Prize Giving",
    description:
      "Top performers will be awarded cash prizes, championship medals, Gold Honour Certificates, and Special Recognition Certificates at the grand ceremony.",
    icon: Trophy,
    status: "UPCOMING",
  },
];

function Sparkle({ delay, x, y }: { delay: number; x: number; y: number }) {
  return (
    <motion.span
      className="absolute pointer-events-none"
      style={{ left: x, top: y }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{
        opacity: [0, 1, 0],
        scale: [0, 1.2, 0],
      }}
      transition={{
        duration: 2.5,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <span className="block w-1 h-1 rounded-full bg-[#B8912E] shadow-[0_0_6px_rgba(184,145,46,0.8)]" />
    </motion.span>
  );
}

function SparkleField() {
  const sparkles = useMemo(
    () =>
      Array.from({ length: 10 }).map((_, i) => ({
        id: i,
        delay: i * 0.35,
        x: Math.cos((i / 10) * Math.PI * 2) * (18 + Math.random() * 10),
        y: Math.sin((i / 10) * Math.PI * 2) * (18 + Math.random() * 10),
      })),
    []
  );

  return (
    <span className="absolute inset-0 pointer-events-none">
      {sparkles.map((s) => (
        <Sparkle key={s.id} delay={s.delay} x={s.x} y={s.y} />
      ))}
    </span>
  );
}

function TimelineCard({
  item,
  index,
  isVisible,
}: {
  item: TimelineItem;
  index: number;
  isVisible: boolean;
}) {
  const isLeft = index % 2 === 0;
  const Icon = item.icon;
  const isActive = item.status === "OPEN";
  const rotationClass = isLeft ? "-rotate-[1deg]" : "rotate-[1deg]";

  return (
    <motion.div
      className={`relative md:w-[calc(50%-40px)] w-[calc(100%-64px)] md:ml-0 ml-8 ${
        isLeft ? "md:mr-auto" : "md:ml-auto"
      }`}
      initial={{
        opacity: 0,
        x: isLeft ? -60 : 60,
        y: 30,
        rotate: isLeft ? -3 : 3,
      }}
      animate={
        isVisible
          ? { opacity: 1, x: 0, y: 0, rotate: 0 }
          : {
              opacity: 0,
              x: isLeft ? -60 : 60,
              y: 30,
              rotate: isLeft ? -3 : 3,
            }
      }
      transition={{
        duration: 0.7,
        delay: 0.15,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <motion.div
        className={
          `relative paper-texture border-2 border-[#C9B97A]/40 rounded-lg p-5 md:p-6
          cursor-default select-none
          transition-all duration-300 ease-out
          ${rotationClass}
          hover:rotate-0
          hover:border-[#B8912E]/60
          hover:shadow-[0_0_30px_rgba(212,168,67,0.15)]`
        }
        whileHover={{ y: -4 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        <div className="flex items-center gap-2 mb-3">
          <Calendar className="w-3.5 h-3.5 text-[#8B4513]/70" />
          <motion.span
            className="font-mono text-xs tracking-wider text-[#8B4513] uppercase"
            initial={{ opacity: 0 }}
            animate={isVisible ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {item.date}
          </motion.span>
        </div>

        <div className="flex items-start gap-3 mb-3">
          <motion.div
            className={`flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center border
              ${
                isActive
                  ? "bg-[#B8912E]/15 border-[#B8912E]/40"
                  : "bg-[#8B4513]/10 border-[#8B4513]/30"
              }`}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={
              isVisible
                ? { opacity: 1, scale: 1 }
                : { opacity: 0, scale: 0.5 }
            }
            transition={{
              duration: 0.5,
              delay: 0.3,
              type: "spring",
              stiffness: 400,
              damping: 15,
            }}
          >
            <Icon
              className={`w-5 h-5 ${
                isActive ? "text-[#B8912E]" : "text-[#5C4A2A]"
              }`}
            />
          </motion.div>
          <div className="flex-1">
            <h3 className="font-display text-lg md:text-xl font-semibold text-[#2A1F0E] leading-tight">
              {item.title}
            </h3>
          </div>
        </div>

        <motion.p
          className="font-body text-sm md:text-base text-[#3D2E1E]/90 leading-relaxed"
          initial={{ opacity: 0, y: 10 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          {item.description}
        </motion.p>

        <motion.div
          className="mt-4"
          initial={{ opacity: 0, x: -10 }}
          animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <span
            className={
              `inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono tracking-wider uppercase border
              ${
                isActive
                  ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                  : "bg-[#B8912E]/10 border-[#B8912E]/30 text-[#8B4513]"
              }`
            }
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                isActive
                  ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]"
                  : "bg-[#B8912E]/50"
              }`}
              style={
                isActive
                  ? {
                      animation:
                        "status-blink 1.8s ease-in-out infinite",
                    }
                  : undefined
              }
            />
            {item.status}
          </span>
        </motion.div>

        {isActive && (
          <motion.div
            className="absolute top-0 left-4 right-4 h-[2px] rounded-full bg-gradient-to-r from-transparent via-[#B8912E]/60 to-transparent"
            initial={{ scaleX: 0 }}
            animate={isVisible ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          />
        )}
      </motion.div>
    </motion.div>
  );
}

function TimelineDot({
  item,
  index,
  isVisible,
}: {
  item: TimelineItem;
  index: number;
  isVisible: boolean;
}) {
  const isActive = item.status === "OPEN";

  return (
    <div className="absolute left-4 md:left-1/2 -translate-x-1/2 z-10">
      {isActive && isVisible && (
        <motion.span
          className="absolute inset-0 -m-3 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(184,145,46,0.25) 0%, transparent 70%)",
          }}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      )}

      {isActive && isVisible && (
        <motion.span
          className="absolute inset-0 -m-2 rounded-full border border-emerald-400/40"
          initial={{ scale: 1, opacity: 0.8 }}
          animate={{ scale: 2.5, opacity: 0 }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeOut",
          }}
        />
      )}

      <motion.div
        className={`relative w-4 h-4 rounded-full border-2 transition-colors duration-300 ${
          isActive
            ? "bg-[#B8912E] border-[#B8912E] shadow-[0_0_12px_rgba(184,145,46,0.6),0_0_24px_rgba(184,145,46,0.2)]"
            : isVisible
              ? "bg-[#1C1812] border-[#B8912E]/60"
              : "bg-[#1C1812] border-[#B8912E]/20"
        }`}
        initial={{ scale: 0 }}
        animate={
          isVisible
            ? {
                scale: [0, 1.3, 0.9, 1.1, 1],
              }
            : { scale: 0 }
        }
        transition={{
          duration: 0.7,
          delay: 0.1,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        <span
          className={`absolute inset-[3px] rounded-full ${
            isActive ? "bg-[#E8C96A]" : isVisible ? "bg-[#B8912E]/40" : "bg-[#B8912E]/15"
          }`}
        />

        {isActive && isVisible && <SparkleField />}
      </motion.div>
    </div>
  );
}

function TimelineItemRow({
  item,
  index,
}: {
  item: TimelineItem;
  index: number;
}) {
  const { ref, isVisible } = useScrollReveal(0.2);
  const isLast = index === timelineData.length - 1;

  return (
    <div
      ref={ref}
      className="relative flex items-start md:items-start pb-12 md:pb-16 last:pb-0"
    >
      {!isLast && (
        <div className="absolute left-4 md:left-1/2 -translate-x-1/2 top-4 w-[2px] h-[calc(100%+8px)] overflow-hidden">
          <motion.div
            className="w-full h-full"
            style={{
              background:
                "linear-gradient(to bottom, #B8912E, #8B2D3E)",
              transformOrigin: "top",
            }}
            initial={{ scaleY: 0 }}
            animate={isVisible ? { scaleY: 1 } : { scaleY: 0 }}
            transition={{
              duration: 1.4,
              delay: 0.3 + index * 0.1,
              ease: [0.16, 1, 0.3, 1],
            }}
          />
        </div>
      )}

      <TimelineDot item={item} index={index} isVisible={isVisible} />

      <div className={`hidden md:block w-[calc(50%-40px)] ${index % 2 === 0 ? "" : "order-last"}`} />

      <TimelineCard item={item} index={index} isVisible={isVisible} />
    </div>
  );
}

export function Timeline() {
  const { ref: sectionRef, isVisible: sectionVisible } = useScrollReveal(0.1);

  return (
    <section
      id="timeline"
      className="relative py-24 md:py-32 overflow-hidden"
      style={{ backgroundColor: "#1C1812" }}
    >
      <AnimatedBackground />

      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-8">
        <SectionTitle
          label="CHRONOLOGICAL DISPATCH"
          title="Competition Timeline"
        />

        <div ref={sectionRef} className="relative">
          <motion.div
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2"
            style={{
              background:
                "linear-gradient(to bottom, rgba(184,145,46,0.15) 0%, rgba(184,145,46,0.08) 50%, rgba(139,45,62,0.12) 100%)",
            }}
            initial={{ scaleY: 0, transformOrigin: "top" }}
            animate={sectionVisible ? { scaleY: 1 } : { scaleY: 0 }}
            transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
          />

          <motion.div
            className="md:hidden absolute left-4 top-0 bottom-0 w-[2px]"
            style={{
              background:
                "linear-gradient(to bottom, rgba(184,145,46,0.15) 0%, rgba(139,45,62,0.12) 100%)",
            }}
            initial={{ scaleY: 0, transformOrigin: "top" }}
            animate={sectionVisible ? { scaleY: 1 } : { scaleY: 0 }}
            transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
          />

          {timelineData.map((item, index) => (
            <div key={index} data-timeline-item>
              <TimelineItemRow item={item} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
