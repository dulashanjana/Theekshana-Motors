"use client";

import React from "react";
import { motion, Variants } from "framer-motion";

const titleText = "THEEKSHANA";
const subtitleText = "MOTORS";

// Parent container animation sequence
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.2,
    },
  },
};

// Letter popping & morphing animation
const letterVariants: Variants = {
  hidden: { 
    opacity: 0, 
    y: 35, 
    scale: 0.3,
    rotateX: -90 
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    rotateX: 0,
    transition: {
      type: "spring",
      damping: 12,
      stiffness: 150,
    },
  },
};

// Floating morph dots (expression accent icons)
const dotVariants: Variants = {
  hidden: { scale: 0, opacity: 0, y: -20 },
  visible: (i: number) => ({
    scale: [0, 1.4, 1],
    opacity: [0, 1, 0.8],
    y: [-20, 0, -5, 0],
    transition: {
      duration: 0.6,
      delay: i * 0.1,
      ease: "easeOut",
    },
  }),
};

export default function AnimatedHeroTitle() {
  return (
    <div className="relative select-none my-2">
      {/* Dynamic Morphing Accent Dots */}
      <div className="absolute -top-6 left-0 flex gap-3 pointer-events-none">
        {[0, 1, 2].map((index) => (
          <motion.div
            key={index}
            custom={index}
            variants={dotVariants}
            initial="hidden"
            animate="visible"
            className={`rounded-full ${
              index === 1 ? "w-3 h-3 bg-red-500" : "w-2.5 h-2.5 bg-white/80"
            }`}
          />
        ))}
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-1"
      >
        {/* Main Title Word: THEEKSHANA */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tight leading-none text-white drop-shadow-lg flex flex-wrap">
          {titleText.split("").map((letter, idx) => (
            <motion.span
              key={idx}
              variants={letterVariants}
              className="inline-block origin-bottom hover:text-red-400 transition-colors duration-200"
            >
              {letter}
            </motion.span>
          ))}
        </h1>

        {/* Subtitle Word: MOTORS */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tight leading-none text-red-600 drop-shadow-md flex flex-wrap">
          {subtitleText.split("").map((letter, idx) => (
            <motion.span
              key={idx}
              variants={letterVariants}
              className="inline-block origin-bottom hover:text-white transition-colors duration-200"
            >
              {letter}
            </motion.span>
          ))}
        </h1>
      </motion.div>
    </div>
  );
}