"use client";

import { AnimatedBackground } from "@/components/slymc/AnimatedBackground";
import {
  Facebook,
  Instagram,
  Linkedin,
  ExternalLink,
  Github,
} from "lucide-react";

const socials = [
  {
    name: "Website",
    href: "https://moramaths.mrt.lk/",
    icon: ExternalLink,
  },
  {
    name: "Facebook",
    href: "https://web.facebook.com/p/MoraMaths-100090785496427/",
    icon: Facebook,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/moramath.uom/",
    icon: Instagram,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/uommaths/",
    icon: Linkedin,
  },
];

export function Footer() {
  return (
    <footer className="relative border-t border-[#B8912E]/20">
      <div className="absolute inset-0 bg-[#14100B]" />
      <AnimatedBackground className="opacity-40" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo + Name */}
          <div className="flex items-center gap-3">
            <img
              src="/images/slymc-logo.png"
              alt="SLYMC Logo"
              className="h-10 w-auto"
            />
            <div>
              <p className="font-display text-[#B8912E] text-sm font-semibold">
                SLYMC
              </p>
              <p className="font-body text-xs text-[#8B7355]/70">
                Mathematics Society, University of Moratuwa
              </p>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {socials.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-[#B8912E]/20 flex items-center justify-center text-[#8B7355]/70 hover:text-[#B8912E] hover:border-[#B8912E]/50 hover:bg-[#B8912E]/5 transition-all duration-300"
                aria-label={s.name}
              >
                <s.icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="ornament-divider my-8">
          <span className="text-[#B8912E]/30 text-sm">◆</span>
        </div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="font-body text-xs text-[#8B7355]/50">
            © Mathematics Society, University of Moratuwa. All rights
            reserved.
          </p>
          <p className="font-body text-xs text-[#8B7355]/50 flex items-center gap-1.5">
            Designed by{" "}
            <a
              href="https://github.com/Kethmika2004"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#B8912E]/70 hover:text-[#B8912E] transition-colors duration-300"
            >
              <Github className="w-3.5 h-3.5" />
              Yasandu Kethmika
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
