"use client";

import { motion } from "framer-motion";

export function HeroSection() {
  return (
    <section className="relative h-screen flex items-center justify-center bg-primary-container overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A1628]/80 to-[#0A1628] z-10"></div>
        <img
          className="w-full h-full object-cover opacity-40"
          alt="Modern architectural skyline of Dhaka at dusk with soft golden and navy ambient lighting"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDjTxruWiT7dZBbzDMjTM9wkEwEtxICJ-eR3vypmSck10oj6vg61a7xvXvTFIQK4Auw16npaQMGxeCyXhQ_Mt3n-0NUX7fIu8yL_drz8p4hW8SXMgp5HZC5bfvYRhRvWQOLXRwrtZ6E0nS2AO18KBstJwlPuZQg3NE-j75nALIETnBIm-RtfozacNnixvBf0P9Ig7qn5SoN0H2AZPpIkrAeA5yVMuOXKC8L5WAAI8bHEuyzJD5Gm7BRXbIDMS0uZt9Z6sWxku3e-UM"
        />
      </div>
      <div className="relative z-20 max-w-5xl text-center px-6">
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-label uppercase tracking-[0.3em] text-tertiary mb-6 opacity-90">
          National Strategic Dialogue
        </motion.p>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="font-headline text-6xl md:text-8xl text-on-surface font-extrabold tracking-tight mb-8 leading-[1.1]">
          Development Summit <br /><span className="text-tertiary">Bangladesh 2026</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-xl md:text-2xl text-on-surface-variant max-w-3xl mx-auto mb-12 font-light italic">
          Defining the roadmap for a resilient, sustainable, and technologically advanced future.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="flex flex-col md:flex-row gap-6 justify-center">
          <button className="bg-secondary-container text-on-surface px-10 py-5 rounded font-bold text-lg hover:bg-on-secondary-fixed-variant transition-colors">Register Now</button>
          <button className="border border-tertiary/40 text-tertiary px-10 py-5 rounded font-bold text-lg hover:bg-tertiary/10 transition-colors">Download Concept Note</button>
        </motion.div>
      </div>
    </section>
  );
}
