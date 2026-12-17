"use client";

import { motion } from "motion/react";

const EASE_ENTERPRISE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function HeroBackdrop({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ scale: 1.06 }}
      animate={{ scale: 1 }}
      transition={{ duration: 1.4, ease: EASE_ENTERPRISE }}
      className="absolute inset-0"
    >
      {children}
    </motion.div>
  );
}

export function HeroStagger({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.08,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function HeroItem({
  children,
  className = "",
  y = 18,
}: {
  children: React.ReactNode;
  className?: string;
  y?: number;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.6, ease: EASE_ENTERPRISE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function HeroTrustBar({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.32, ease: EASE_ENTERPRISE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
