// @/components/sections/ParallaxSection.tsx
"use client";
import { useRef } from 'react';
import { useScroll, useTransform, motion } from 'framer-motion';

const ParallaxSection = ({ children }: { children: React.ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['-20%', '10%']);

  return (
    <div ref={ref} className="relative overflow-hidden">
      <motion.div
        className="absolute inset-0 z-0"
        style={{ y }}
      >
        <div className="absolute inset-0 bg-background opacity-50"></div>
      </motion.div>
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};

export default ParallaxSection;
