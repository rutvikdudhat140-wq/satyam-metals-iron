"use client";

import React from "react";
import { motion, type Variants } from "framer-motion";

export interface SplittingTextProps {
  text: string;
  className?: string;
  type?: "chars" | "words";
  inView?: boolean;
  delay?: number;
  duration?: number;
  stagger?: number;
}

export function SplittingText({
  text,
  className = "",
  type = "chars",
  inView = true,
  delay = 0,
  duration = 0.6,
  stagger = 0.035,
}: SplittingTextProps) {
  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  const charVariants: Variants = {
    hidden: {
      opacity: 0,
      y: "115%",
      rotateX: -80,
      transition: {
        type: "spring",
        damping: 18,
        stiffness: 140,
      },
    },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        type: "spring",
        damping: 18,
        stiffness: 140,
        duration,
      },
    },
  };

  if (type === "chars") {
    const words = text.split(" ");
    return (
      <motion.span
        className={`inline-flex flex-wrap [perspective:1000px] ${className}`}
        variants={containerVariants}
        initial="hidden"
        whileInView={inView ? "visible" : undefined}
        animate={!inView ? "visible" : undefined}
        viewport={{ once: true, margin: "-10% 0px" }}
      >
        {words.map((word, wordIdx) => (
          <span
            key={wordIdx}
            className="inline-block whitespace-nowrap mr-[0.28em] last:mr-0 overflow-hidden py-1"
          >
            {Array.from(word).map((char, charIdx) => (
              <motion.span
                key={charIdx}
                variants={charVariants}
                className="inline-block will-change-transform"
                style={{ transformStyle: "preserve-3d" }}
              >
                {char}
              </motion.span>
            ))}
          </span>
        ))}
      </motion.span>
    );
  }

  const words = text.split(" ");
  return (
    <motion.span
      className={`inline-flex flex-wrap [perspective:1000px] ${className}`}
      variants={containerVariants}
      initial="hidden"
      whileInView={inView ? "visible" : undefined}
      animate={!inView ? "visible" : undefined}
      viewport={{ once: true, margin: "-10% 0px" }}
    >
      {words.map((word, idx) => (
        <span key={idx} className="inline-block overflow-hidden py-1 mr-[0.28em] last:mr-0">
          <motion.span
            variants={charVariants}
            className="inline-block will-change-transform"
            style={{ transformStyle: "preserve-3d" }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
