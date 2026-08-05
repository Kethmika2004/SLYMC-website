"use client";

import { motion } from "framer-motion";
import { SectionTitle } from "@/components/slymc/SectionTitle";
import { AnimatedBackground } from "@/components/slymc/AnimatedBackground";
import {
  FolderOpen,
  ExternalLink,
  Wrench,
  Globe,
  Link,
  BookMarked,
} from "lucide-react";

const studyMaterials = [
  {
    name: "Algebra",
    description: "Polynomials, equations, matrices, and algebraic structures.",
    url: "https://drive.google.com/drive/folders/1KRbrq0HKYTP0P2vuBobY50EiTygYnwvt",
  },
  {
    name: "Calculus",
    description: "Limits, derivatives, integrals, and their applications.",
    url: "https://drive.google.com/drive/folders/0B58VOdIkK-XzdTdjYUxEdXFBTlU?resourcekey=0-Pn0DX-WN9aqOvhHNYxVskw",
  },
  {
    name: "Combinatorics",
    description: "Counting principles, permutations, and discrete structures.",
    url: "https://drive.google.com/drive/folders/1S_g8tSurplqW1d0spN4gjv1sopfgAH0T",
  },
  {
    name: "Graph Theory",
    description: "Vertices, edges, paths, trees, and network analysis.",
    url: "https://drive.google.com/drive/folders/1k_iVNq8Gn18ZwOzSh5eXbletkzakGgbL",
  },
  {
    name: "Numerical Methods",
    description: "Approximation techniques, iterative solvers, and error analysis.",
    url: "https://drive.google.com/drive/folders/11Dv1M1riJ1kk7l2diamqYnNEhX8_hYU7",
  },
  {
    name: "Probability and Statistics",
    description: "Distributions, random variables, hypothesis testing, and inference.",
    url: "https://drive.google.com/drive/folders/180CIplnguFVAt2Anq5E9wrCpxKRZUEkI",
  },
];

const tools = [
  {
    name: "Wolfram Mathworld",
    description: "The web's most extensive mathematics resource.",
    url: "https://mathworld.wolfram.com",
  },
  {
    name: "GeoGebra Calculator",
    description: "Interactive graphing, geometry, and algebra tools.",
    url: "https://www.geogebra.org/calculator",
  },
  {
    name: "Digital Library of Mathematical Functions",
    description: "NIST's comprehensive reference for special functions.",
    url: "https://dlmf.nist.gov",
  },
  {
    name: "Math3D Graphing Calculator",
    description: "Powerful 3D graphing and visualization in the browser.",
    url: "https://www.math3d.org",
  },
  {
    name: "ProofWiki",
    description: "Collaborative compendium of mathematical proofs.",
    url: "https://proofwiki.org",
  },
  {
    name: "The Mathematical Atlas",
    description: "A visual map of the various fields of mathematics.",
    url: "https://math-atlas.org",
  },
  {
    name: "Mandelbrot Set Explorer",
    description: "Explore the beauty of fractal geometry interactively.",
    url: "http://mandel.gart.nz",
  },
];

const subsectionVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay: i * 0.2,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5,
      delay: i * 0.05,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

export function Sources() {
  return (
    <section id="sources" className="relative py-24 md:py-32" style={{ backgroundColor: "#1C1812" }}>
      <AnimatedBackground />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <SectionTitle
          label="PREPARATION"
          title="Sources & Learning Materials"
          subtitle="To help you prepare with confidence, we've compiled a curated set of study materials and useful tools covering every topic in the SLYMC syllabus."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Subsection 1: Study Materials */}
          <motion.div
            custom={0}
            variants={subsectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="paper-texture rounded-xl border border-gold/30 p-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <FolderOpen className="h-6 w-6 text-[#5C4A2A]" />
              <h3 className="font-display text-2xl font-bold text-[#2A1F0E]">
                Study Materials
              </h3>
            </div>

            <div className="space-y-3">
              {studyMaterials.map((item, i) => (
                <motion.a
                  key={item.name}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  custom={i}
                  variants={itemVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="group flex items-center justify-between gap-4 rounded-lg border border-[#C9B97A]/30 bg-[#EDE6D2]/60 px-4 py-3 transition-all duration-300 hover:border-[#D4A843] hover:shadow-[0_0_16px_rgba(212,168,67,0.15)] hover:translate-x-1"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <BookMarked className="h-4 w-4 shrink-0 text-[#8B7355] group-hover:text-[#D4A843] transition-colors duration-300" />
                      <span className="font-display text-sm font-semibold text-[#2A1F0E] group-hover:text-[#1A1208]">
                        {item.name}
                      </span>
                    </div>
                    <p className="text-xs text-[#5C4A2A]/70 mt-1 truncate">
                      {item.description}
                    </p>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-[#8B7355]/50 group-hover:text-[#D4A843] transition-all duration-300 group-hover:translate-x-0.5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Subsection 2: Tools */}
          <motion.div
            custom={1}
            variants={subsectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="paper-texture rounded-xl border border-gold/30 p-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <Wrench className="h-6 w-6 text-[#5C4A2A]" />
              <h3 className="font-display text-2xl font-bold text-[#2A1F0E]">
                Mathematical Tools
              </h3>
            </div>

            <div className="space-y-3">
              {tools.map((item, i) => (
                <motion.a
                  key={item.name}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  custom={i}
                  variants={itemVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="group flex items-center gap-3 rounded-lg border border-[#C9B97A]/30 bg-[#EDE6D2]/60 px-4 py-3 transition-all duration-300 hover:border-[#D4A843] hover:shadow-[0_0_16px_rgba(212,168,67,0.15)] hover:translate-x-1"
                >
                  <Globe className="h-4 w-4 shrink-0 text-[#8B7355] group-hover:text-[#D4A843] transition-colors duration-300" />
                  <div className="min-w-0">
                    <span className="block font-display text-sm font-semibold text-[#2A1F0E] group-hover:text-[#1A1208]">
                      {item.name}
                    </span>
                    <p className="text-xs text-[#5C4A2A]/70 mt-0.5 truncate">
                      {item.description}
                    </p>
                  </div>
                  <Link className="ml-auto h-3.5 w-3.5 shrink-0 text-[#8B7355]/50 group-hover:text-[#D4A843] transition-all duration-300" />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
