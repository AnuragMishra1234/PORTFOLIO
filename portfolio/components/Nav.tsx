"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-[#0A0A0A]/70 backdrop-blur-md border-b border-white/5" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="text-lg font-light tracking-tight text-white hover:text-accent transition-colors duration-300">
          Anurag Mishra
        </Link>
        <div className="flex gap-8 text-[13px] uppercase tracking-[0.15em] text-muted font-medium">
          <Link href="#work" className="hover:text-white transition-colors duration-300">Work</Link>
          <Link href="#about" className="hover:text-white transition-colors duration-300">About</Link>
          <Link href="#contact" className="hover:text-white transition-colors duration-300">Contact</Link>
        </div>
      </div>
    </motion.nav>
  );
}
