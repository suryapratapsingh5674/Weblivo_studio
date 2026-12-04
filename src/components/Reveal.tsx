"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

const EXPO_EASE = [0.16, 1, 0.3, 1] as const;

interface SectionRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function SectionReveal({
  children,
  className = "",
  delay = 0,
  y = 18,
}: SectionRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.7, delay, ease: EXPO_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface LineMaskTextProps {
  lines: string[];
  className?: string;
  lineClassName?: string;
  stagger?: number;
  initialDelay?: number;
}

export function LineMaskText({
  lines,
  className = "",
  lineClassName = "",
  stagger = 0.08,
  initialDelay = 0.06,
}: LineMaskTextProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <span className={`block ${className}`}>
      {lines.map((line, index) => (
        <span key={line} className="block overflow-hidden pb-[0.06em]">
          <motion.span
            className={`block ${lineClassName}`}
            initial={
              shouldReduceMotion ? { opacity: 0 } : { y: "108%", opacity: 0.01 }
            }
            animate={shouldReduceMotion ? { opacity: 1 } : { y: "0%", opacity: 1 }}
            transition={{
              duration: shouldReduceMotion ? 0.35 : 0.85,
              delay: initialDelay + index * stagger,
              ease: EXPO_EASE,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
