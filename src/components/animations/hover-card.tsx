"use client";

import { motion, type HTMLMotionProps } from "framer-motion";

type HoverCardProps = HTMLMotionProps<"article">;

export function HoverCard({ children, className, ...props }: HoverCardProps) {
  return (
    <motion.article
      whileHover={{ y: -8 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className={className}
      {...props}
    >
      {children}
    </motion.article>
  );
}
