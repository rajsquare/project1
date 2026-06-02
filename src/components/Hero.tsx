"use client";

import { motion } from "framer-motion";
import ThreeBackground from "./ThreeBackground";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <ThreeBackground />

      <div className="relative z-10 px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="font-heading text-5xl font-light leading-none tracking-tight text-ivory md:text-7xl lg:text-8xl"
        >
          Stillness Is a Practice.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mx-auto mt-6 max-w-md font-body text-base text-stone md:mt-8 md:max-w-lg md:text-lg"
        >
          An intentional community gathering in extraordinary spaces to explore
          the depth of collective silence.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.1, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-6"
        >
          <a
            href="#sessions"
            className="inline-block border border-gold px-8 py-3 font-body text-sm uppercase tracking-widest text-gold transition-all duration-300 hover:bg-gold hover:text-charcoal"
          >
            View Upcoming Sessions
          </a>
          <a
            href="#gatherings"
            className="group inline-flex items-center gap-2 font-body text-sm uppercase tracking-widest text-stone transition-colors hover:text-ivory"
          >
            Explore Past Gatherings
            <span className="inline-block transition-transform group-hover:translate-x-1">
              &rarr;
            </span>
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2"
        >
          <span className="font-body text-xs uppercase tracking-widest text-stone/60">
            Scroll
          </span>
          <div className="h-8 w-px bg-gradient-to-b from-stone/60 to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  );
}
