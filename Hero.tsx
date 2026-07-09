"use client";

import { motion } from "framer-motion";
import { Button } from "./ui/button";

export const Hero = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Video Background */}
      <div className="absolute inset-0 w-full h-full">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="object-cover w-full h-full scale-105"
          poster="https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070"
        >
          {/* Add a real video source here when available */}
        </video>
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-primary/60 mix-blend-multiply" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-5xl md:text-7xl lg:text-8xl font-heading text-accent mb-6 drop-shadow-lg tracking-wide"
        >
          Nygta Wedding Gallery
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          className="text-xl md:text-2xl font-light text-white mb-6 drop-shadow-md tracking-wider"
        >
          Every Love Story Deserves to Be Remembered.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
          className="text-base md:text-lg text-textSecondary mb-10 max-w-2xl font-light"
        >
          We capture every smile, every tear, and every beautiful moment of your special day with elegance and passion.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9, ease: "easeOut" }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Button size="lg" className="px-10 rounded-none tracking-widest uppercase text-sm">
            View Gallery
          </Button>
          <Button variant="outline" size="lg" className="px-10 rounded-none tracking-widest uppercase text-sm border-white text-white hover:bg-white hover:text-primary">
            Book Consultation
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
