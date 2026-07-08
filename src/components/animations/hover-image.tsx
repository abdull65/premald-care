"use client";

import { motion, type HTMLMotionProps } from "framer-motion";

type HoverImageProps = HTMLMotionProps<"img">;

export function HoverImage({ className, ...props }: HoverImageProps) {
  return (
    <motion.img
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={className}
      {...props}
    />
  );
}
