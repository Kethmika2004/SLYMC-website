"use client";

import { motion } from "framer-motion";
import { SectionTitle } from "@/components/slymc/SectionTitle";
import { AnimatedBackground } from "@/components/slymc/AnimatedBackground";

const topics = [
  {
    name: "Algebra",
    symbol: "σ",
    description:
      "Polynomial equations, inequalities, functions, sequences, matrices, and algebraic reasoning.",
    accent: "text-[#B8912E]",
  },
  {
    name: "Calculus",
    symbol: "∫",
    description:
      "Limits, differentiation, integration, optimization, applications, and fundamental calculus concepts.",
    accent: "text-[#B8912E]",
  },
  {
    name: "Geometry",
    symbol: "△",
    description:
      "Euclidean geometry, coordinate geometry, transformations, circles, triangles, and geometric proofs.",
    accent: "text-[#B8912E]",
  },
  {
    name: "Number Theory",
    symbol: "ℕ",
    description:
      "Divisibility, modular arithmetic, prime numbers, Diophantine equations, and mathematical properties of integers.",
    accent: "text-[#8B4513]",
  },
  {
    name: "Combinatorics",
    symbol: "C(n,k)",
    description:
      "Counting principles, permutations, combinations, recursion, graph based reasoning, and discrete mathematics.",
    accent: "text-[#8B7355]",
  },
  {
    name: "Probability & Statistics",
    symbol: "P(A)",
    description:
      "Probability distributions, counting methods, random variables, expectation, descriptive statistics, and elementary statistical reasoning.",
    accent: "text-[#D4A843]",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay: i * 0.1,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

export function ExamScope() {
  return (
    <section id="scope" className="relative py-24 md:py-32" style={{ backgroundColor: "#1C1812" }}>
      <AnimatedBackground />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <SectionTitle
          label="SYLLABUS"
          title="Examination Scope"
          subtitle="The competition paper will assess mathematical reasoning, creativity, and problem solving ability across several major areas."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {topics.map((topic, i) => (
            <motion.div
              key={topic.name}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="group paper-texture relative border-2 border-[#C9B97A]/40 border-l-[3px] border-l-[#B8912E]/60 p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(184,145,46,0.12)] hover:border-[#B8912E]/60"
            >
              <div
                className={`mb-4 transition-transform duration-500 group-hover:scale-110 ${topic.accent}`}
                style={{ animation: "float-slow 6s ease-in-out infinite" }}
              >
                <span
                  className={`font-equation text-5xl leading-none ${
                    topic.symbol.length > 1 ? "text-3xl" : "text-5xl"
                  }`}
                >
                  {topic.symbol}
                </span>
              </div>

              <h3 className="font-display text-xl text-[#2A1F0E] mb-3 font-semibold">{topic.name}</h3>

              <p className="font-body text-sm text-[#3D2E1E]/90 leading-relaxed">
                {topic.description}
              </p>

              <div className="mt-5 flex items-center justify-center gap-2 opacity-30 group-hover:opacity-60 transition-opacity duration-500">
                <span className="block h-px w-8 bg-gradient-to-r from-transparent to-[#B8912E]/50" />
                <span className="text-[#B8912E]/50 text-xs">✦</span>
                <span className="block h-px w-8 bg-gradient-to-l from-transparent to-[#B8912E]/50" />
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          className="font-body text-center italic text-[#8B7355]/70 mt-12 max-w-xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          The examination paper will be common to both University and Open
          categories.
        </motion.p>
      </div>
    </section>
  );
}
