"use client";

import { motion } from "framer-motion";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  strong?: boolean;
  animate?: boolean;
  onClick?: () => void;
}

export default function Card({
  children,
  className = "",
  strong = false,
  animate = true,
  onClick,
}: CardProps) {
  const Component = animate ? motion.div : "div";
  const baseClass = strong ? "glass-card-strong" : "glass-card";

  return (
    <Component
      {...(animate
        ? {
            initial: { opacity: 0, y: 20 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.4 },
          }
        : {})}
      onClick={onClick}
      className={`${baseClass} p-6 ${onClick ? "cursor-pointer" : ""} ${className}`}
    >
      {children}
    </Component>
  );
}
