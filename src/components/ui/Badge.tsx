"use client";

import { motion } from "framer-motion";

interface BadgeProps {
  children: React.ReactNode;
  color?: string;
  className?: string;
}

export default function Badge({
  children,
  color = "#8b5cf6",
  className = "",
}: BadgeProps) {
  return (
    <motion.span
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: "spring", stiffness: 400, damping: 15 }}
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-semibold ${className}`}
      style={{
        backgroundColor: `${color}30`,
        color: color,
        border: `1px solid ${color}50`,
      }}
    >
      {children}
    </motion.span>
  );
}
