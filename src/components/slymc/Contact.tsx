"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { SectionTitle } from "@/components/slymc/SectionTitle";
import { AnimatedBackground } from "@/components/slymc/AnimatedBackground";
import { Mail, Phone, Copy, Check, Send } from "lucide-react";

const coChairs = [
  {
    name: "K A D Y Kethmika",
    initials: "KK",
    email: "kethmikakadyasandu@gmail.com",
    phone: "+94 74 211 7252",
    photo: "/images/team/kethmika.jpg",
  },
  {
    name: "Pabasara Maduwage",
    initials: "PM",
    email: "pabasaramaduwage@gmail.com",
    phone: "+94 77 259 9928",
    photo: "/images/team/pabasara.jpg",
  },
  {
    name: "Mohamed Baasim",
    initials: "MB",
    email: "mohamedbaasimlives@gmail.com",
    phone: "+94 76 625 4025",
    photo: "/images/team/baasim.jpg",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.3 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText("slymcinfo@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="relative py-24 md:py-32 overflow-hidden" style={{ backgroundColor: "#1C1812" }}>
      <AnimatedBackground />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        <SectionTitle
          label="COMMUNICATION"
          title="Contact Us"
          subtitle="Get in touch with our organizing committee for any inquiries"
        />

        {/* Co-Chairs */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {coChairs.map((chair) => (
            <motion.div
              key={chair.email}
              className="group paper-texture border-2 border-[#C9B97A]/40 rounded-xl p-6 text-center hover:border-[#B8912E]/60 transition-all duration-500 hover:shadow-[0_0_30px_rgba(184,145,46,0.12)]"
              variants={cardVariants}
              whileHover={{ y: -5 }}
            >
              <div className="mx-auto mb-4 w-20 h-20 rounded-full overflow-hidden bg-[#B8912E]/15 border-2 border-[#B8912E]/40 group-hover:border-[#B8912E]/70 transition-colors duration-500">
                <img
                  src={chair.photo}
                  alt={chair.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="inline-block mb-3 px-3 py-0.5 border border-[#B8912E]/30 rounded-full">
                <span className="font-display text-xs tracking-[0.2em] text-[#8B4513]">
                  CO CHAIR
                </span>
              </div>

              <h3 className="font-display text-lg text-[#2A1F0E] mb-3 font-semibold">{chair.name}</h3>

              <div className="space-y-2 text-sm">
                <a
                  href={`mailto:${chair.email}`}
                  className="flex items-center justify-center gap-2 text-[#3D2E1E]/80 hover:text-[#B8912E] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span className="truncate">{chair.email}</span>
                </a>
                <a
                  href={`tel:${chair.phone}`}
                  className="flex items-center justify-center gap-2 text-[#3D2E1E]/80 hover:text-[#B8912E] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{chair.phone}</span>
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Mailbox Portal */}
        <motion.div
          className="max-w-lg mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <div className="paper-texture border-2 border-[#C9B97A]/40 rounded-2xl p-8 md:p-10">
            <div
              className="mx-auto mb-4 w-16 h-16 rounded-full bg-[#8B4513]/15 border border-[#B8912E]/30 flex items-center justify-center"
              style={{ animation: "breathe 3s ease-in-out infinite" }}
            >
              <Send className="w-7 h-7 text-[#B8912E]" />
            </div>

            <h3 className="font-display text-2xl text-[#2A1F0E] mb-3 font-semibold">
              Have Questions?
            </h3>
            <p className="font-body text-sm text-[#3D2E1E]/80 mb-6 leading-relaxed">
              Reach out to our organizing committee for any inquiries regarding
              registration, eligibility, examination procedures, or any other
              aspect of SLYMC.
            </p>

            <a
              href="mailto:slymcinfo@gmail.com?subject=SLYMC%20Inquiry"
              className="inline-flex items-center gap-2 px-8 py-3 bg-[#B8912E] text-white font-display font-semibold rounded-lg hover:bg-[#D4A843] transition-all duration-300 hover:shadow-[0_0_25px_rgba(184,145,46,0.4)] hover:scale-105 mb-4"
            >
              <Mail className="w-5 h-5" />
              Send Us an Email
            </a>

            <div className="flex items-center justify-center gap-2 mt-4">
              <span className="font-body text-sm text-[#5C4A2A]">
                slymcinfo@gmail.com
              </span>
              <button
                onClick={handleCopy}
                className="p-1.5 rounded-md border border-[#B8912E]/20 hover:border-[#B8912E]/50 hover:bg-[#B8912E]/10 transition-all"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-green-600" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-[#5C4A2A]" />
                )}
              </button>
              {copied && (
                <span className="text-xs text-green-600 font-body">
                  Copied!
                </span>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
