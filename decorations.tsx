"use client";

import { motion } from "framer-motion";

export const LuxuryDivider = ({ className }: { className?: string }) => {
  return (
    <div className={`flex items-center justify-center space-x-4 ${className}`}>
      <div className="h-[1px] w-16 bg-accent opacity-50" />
      <motion.div
        initial={{ rotate: -45, opacity: 0 }}
        whileInView={{ rotate: 45, opacity: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="w-3 h-3 border border-accent rotate-45"
      />
      <div className="h-[1px] w-16 bg-accent opacity-50" />
    </div>
  );
};

export const WatercolorLeaves = () => {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Top Left Leaf */}
      <motion.img
        initial={{ opacity: 0, x: -50, y: -50 }}
        whileInView={{ opacity: 0.15, x: 0, y: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        viewport={{ once: true }}
        src="https://images.unsplash.com/photo-1596489379058-293e36e1f0e4?w=500&q=80"
        className="absolute -top-32 -left-32 w-96 h-96 object-cover rounded-full mix-blend-screen opacity-10 blur-[2px]"
        alt=""
        style={{ filter: 'contrast(1.5) sepia(1) hue-rotate(90deg) brightness(0.8)' }}
      />
      
      {/* Top Right Leaf */}
      <motion.img
        initial={{ opacity: 0, x: 50, y: -50 }}
        whileInView={{ opacity: 0.15, x: 0, y: 0 }}
        transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
        viewport={{ once: true }}
        src="https://images.unsplash.com/photo-1596489379058-293e36e1f0e4?w=500&q=80"
        className="absolute -top-32 -right-32 w-96 h-96 object-cover rounded-full mix-blend-screen opacity-10 blur-[2px] scale-x-[-1]"
        alt=""
        style={{ filter: 'contrast(1.5) sepia(1) hue-rotate(90deg) brightness(0.8)' }}
      />

      {/* Bottom Left Leaf */}
      <motion.img
        initial={{ opacity: 0, x: -50, y: 50 }}
        whileInView={{ opacity: 0.15, x: 0, y: 0 }}
        transition={{ duration: 1.5, ease: "easeOut", delay: 0.4 }}
        viewport={{ once: true }}
        src="https://images.unsplash.com/photo-1596489379058-293e36e1f0e4?w=500&q=80"
        className="absolute -bottom-32 -left-32 w-96 h-96 object-cover rounded-full mix-blend-screen opacity-10 blur-[2px] scale-y-[-1]"
        alt=""
        style={{ filter: 'contrast(1.5) sepia(1) hue-rotate(90deg) brightness(0.8)' }}
      />

      {/* Bottom Right Leaf */}
      <motion.img
        initial={{ opacity: 0, x: 50, y: 50 }}
        whileInView={{ opacity: 0.15, x: 0, y: 0 }}
        transition={{ duration: 1.5, ease: "easeOut", delay: 0.6 }}
        viewport={{ once: true }}
        src="https://images.unsplash.com/photo-1596489379058-293e36e1f0e4?w=500&q=80"
        className="absolute -bottom-32 -right-32 w-96 h-96 object-cover rounded-full mix-blend-screen opacity-10 blur-[2px] scale-x-[-1] scale-y-[-1]"
        alt=""
        style={{ filter: 'contrast(1.5) sepia(1) hue-rotate(90deg) brightness(0.8)' }}
      />
    </div>
  );
};
