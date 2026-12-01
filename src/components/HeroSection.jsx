import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import profileImg from "../assets/profile.jpeg";
import SwarmCursor from "./SwarmCursor";

const HeroSection = () => {
  const [isDark, setIsDark] = useState(() =>
    typeof document !== "undefined"
      ? document.documentElement.classList.contains("dark")
      : true
  );

  useEffect(() => {
    const root = document.documentElement;
    const syncTheme = () => setIsDark(root.classList.contains("dark"));
    syncTheme();

    const observer = new MutationObserver(syncTheme);
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  return (
    <SwarmCursor
      count={800}
      size={2.6}
      spread={90}
      swirl={0.6}
      clickEffect="burst"
      color={isDark ? "#00C9C3" : "#006A67"}
      accentColor={isDark ? "#00E5DF" : "#00C9C3"}
      lightMode={!isDark}
      className="min-h-[90vh]"
    >
      <section className="relative z-10 flex flex-col justify-center min-h-[90vh] max-w-6xl mx-auto py-10 lg:py-14 px-6">
      {/* Subtle atmospheric background glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] lg:left-1/4 lg:top-1/2 lg:w-[600px] lg:h-[600px] bg-brand/10 rounded-full blur-[120px]" />
        <div className="hidden lg:block absolute top-1/2 right-0 -translate-y-1/2 w-[460px] h-[460px] bg-brand/10 rounded-full blur-[130px]" />

        {/* Subtle cybernetic wave vectors (large screens only) */}
        <svg
          className="hidden lg:block absolute -left-24 top-8 w-80 h-64 text-brand-dark/20 dark:text-brand/20"
          viewBox="0 0 320 240"
          fill="none"
          aria-hidden="true"
        >
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path
              key={i}
              d={`M -20 ${40 + i * 14} C 60 ${10 + i * 10}, 110 ${140 - i * 8}, 210 ${85 + i * 12} C 260 ${55 + i * 8}, 290 ${95 + i * 6}, 330 ${70 + i * 8}`}
              stroke="currentColor"
              strokeWidth="1"
            />
          ))}
        </svg>

        <svg
          className="hidden lg:block absolute -right-20 bottom-6 w-80 h-56 text-brand-dark/20 dark:text-brand/20"
          viewBox="0 0 320 220"
          fill="none"
          aria-hidden="true"
        >
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path
              key={i}
              d={`M 10 ${180 - i * 10} C 80 ${80 + i * 8}, 150 ${190 - i * 12}, 230 ${105 + i * 10} C 275 ${60 + i * 6}, 300 ${110 + i * 6}, 340 ${90 + i * 8}`}
              stroke="currentColor"
              strokeWidth="1"
            />
          ))}
        </svg>
      </div>

      {/* Main layout: centered column on mobile/tablet, 12-col asymmetrical split on lg+ */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-12 w-full">
        {/* Left column on lg+: Intro text, bio, CTAs */}
        <div className="order-2 lg:order-1 lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
          {/* Badge */}
          <motion.div
            className="mb-6 inline-flex items-center gap-2 border border-brand/30 bg-brand/10 rounded-full px-4 py-1.5 text-sm text-brand-dark dark:text-brand-light"
            initial={{ opacity: 0, y: -16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            viewport={{ once: false }}
          >
            <span className="w-2 h-2 bg-brand-dark dark:bg-brand-bright rounded-full animate-pulse" />
            Available for Freelance
          </motion.div>

          {/* Name */}
          <motion.h1
            className="text-5xl sm:text-7xl lg:text-6xl xl:text-7xl font-bold lg:font-extrabold tracking-tight mb-3 lg:mb-4 text-neutral-900 dark:text-neutral-100"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: "easeOut" }}
            viewport={{ once: false }}
          >
            Keyur Patel
          </motion.h1>

          {/* Title */}
          <motion.h2
            className="text-2xl sm:text-4xl lg:text-3xl xl:text-4xl font-semibold mb-6 text-neutral-900 dark:text-neutral-100"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2, ease: "easeOut" }}
            viewport={{ once: false }}
          >
            <span className="bg-gradient-to-r from-brand-dark to-brand dark:from-brand-glow dark:to-brand text-transparent bg-clip-text">
              Frontend Developer
            </span>
          </motion.h2>

          {/* Bio */}
          <motion.p
            className="max-w-2xl lg:max-w-xl text-lg lg:text-base xl:text-lg text-neutral-600 leading-relaxed mb-10 dark:text-neutral-400"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
            viewport={{ once: false }}
          >
            I craft fast, accessible, and delightful web experiences. Passionate
            about clean code, thoughtful UI, and turning ideas into pixel-perfect
            products.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-wrap justify-center lg:justify-start gap-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.4, ease: "easeOut" }}
            viewport={{ once: false }}
          >
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="bg-gradient-to-r from-brand-bright to-brand py-3 px-7 rounded-md font-semibold text-brand-abyss hover:shadow-[0_0_24px_rgba(0,201,195,0.45)] transition-all duration-200"
            >
              View My Work
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="py-3 px-7 rounded-md border border-neutral-300 text-neutral-700 hover:border-brand-dark hover:text-brand-dark hover:bg-brand/5 transition-all duration-200 dark:border-neutral-600 dark:text-neutral-300 dark:hover:border-brand-bright dark:hover:text-brand dark:hover:bg-brand/10"
            >
              Get In Touch
            </motion.a>
          </motion.div>
        </div>

        {/* Right column on lg+: Profile Photo with Concentric Orbital Rings */}
        <div className="order-1 lg:order-2 lg:col-span-5 flex justify-center items-center">
          <motion.div
            className="relative flex items-center justify-center w-[248px] h-[248px] sm:w-[272px] sm:h-[272px] lg:w-[360px] lg:h-[360px] xl:w-[410px] xl:h-[410px]"
            initial={{ opacity: 0, scale: 0.82 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, ease: "easeOut" }}
            viewport={{ once: false, amount: 0.4 }}
          >
            {/* Outer ambient halo */}
            <div className="absolute inset-4 lg:inset-6 rounded-full bg-brand/10 blur-2xl pointer-events-none" />

            {/* Rotating outer orbital wireframe + glowing cyan arc */}
            <motion.svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 400 400"
              fill="none"
              animate={{ rotate: 360 }}
              transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="cyberOrbitArc" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#00E5DF" />
                  <stop offset="100%" stopColor="#00C9C3" stopOpacity="0.2" />
                </linearGradient>
                <filter id="cyberGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Base hairline orbital circle */}
              <circle
                cx="200"
                cy="200"
                r="186"
                className="stroke-brand-dark/25 dark:stroke-brand/30"
                strokeWidth="1.25"
              />

              {/* Glowing bright cyan arc */}
              <circle
                cx="200"
                cy="200"
                r="186"
                stroke="url(#cyberOrbitArc)"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeDasharray="240 930"
                filter="url(#cyberGlow)"
              />

              {/* Satellite indicator dot 1 (top-right orbital node) */}
              <circle
                cx="331.5"
                cy="68.5"
                r="6.5"
                className="fill-brand-dark dark:fill-brand-bright"
                filter="url(#cyberGlow)"
              />
              <circle
                cx="331.5"
                cy="68.5"
                r="11"
                className="stroke-brand-dark/40 dark:stroke-brand/50"
                strokeWidth="1.25"
              />

              {/* Satellite indicator dot 2 (bottom-left orbital node) */}
              <circle
                cx="68.5"
                cy="331.5"
                r="5.5"
                className="fill-brand"
                filter="url(#cyberGlow)"
              />
              <circle
                cx="68.5"
                cy="331.5"
                r="10"
                className="stroke-brand/40"
                strokeWidth="1.25"
              />
            </motion.svg>

            {/* Subtle counter-rotating inner hairline ring */}
            <motion.svg
              className="absolute inset-4 lg:inset-7 w-[calc(100%-2rem)] h-[calc(100%-2rem)] lg:w-[calc(100%-3.5rem)] lg:h-[calc(100%-3.5rem)] pointer-events-none"
              viewBox="0 0 320 320"
              fill="none"
              animate={{ rotate: -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              aria-hidden="true"
            >
              <circle
                cx="160"
                cy="160"
                r="152"
                className="stroke-brand-dark/15 dark:stroke-brand/20"
                strokeWidth="1"
                strokeDasharray="6 10"
              />
            </motion.svg>

            {/* Profile Photo */}
            <motion.div
              data-swarm-target
              className="relative z-20 rounded-full p-1 lg:p-1.5 bg-gradient-to-br from-brand/50 via-brand-bright/20 to-transparent shadow-[0_0_28px_rgba(0,201,195,0.22)] lg:shadow-[0_0_36px_rgba(0,201,195,0.22)]"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              <img
                src={profileImg}
                alt="profile"
                className="relative z-20 w-40 h-40 sm:w-44 sm:h-44 lg:w-60 lg:h-60 xl:w-72 xl:h-72 rounded-full object-cover object-top border-2 border-white/80 dark:border-neutral-950"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll hint */}
      <motion.div
        className="relative z-10 mt-10 lg:mt-14 text-neutral-500 flex flex-col items-center gap-1 dark:text-neutral-600"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.8 }}
        viewport={{ once: false, amount: 0.5 }}
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ArrowDown size={16} className="animate-bounce" />
      </motion.div>
      </section>
    </SwarmCursor>
  );
};

export default HeroSection;
