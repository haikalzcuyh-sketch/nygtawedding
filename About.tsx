"use client";

import { motion } from "framer-motion";
import { LuxuryDivider } from "./ui/decorations";

export const About = () => {
  return (
    <section className="py-24 relative bg-primary">
      <div className="max-w-4xl mx-auto px-4 text-center z-10 relative">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-heading text-accent mb-6"
        >
          About Nygta Wedding Gallery
        </motion.h2>
        
        <LuxuryDivider className="mb-10" />

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg md:text-xl text-textSecondary leading-relaxed font-light"
        >
          At Nygta Wedding Gallery, we believe every wedding is unique. Our mission is to preserve your once-in-a-lifetime moments through stunning photography, cinematic videography, and elegant wedding services. We are dedicated to capturing and creating unforgettable wedding moments with elegance, professionalism, and heartfelt storytelling.
        </motion.p>
      </div>
    </section>
  );
};
