"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { LuxuryDivider } from "./ui/decorations";

const testimonials = [
  {
    id: 1,
    name: "Sarah & David",
    date: "August 2025",
    text: "Nygta Wedding Gallery exceeded all our expectations. The photos are breathtaking, and the cinematic video brought tears to our eyes. They captured the soul of our wedding perfectly.",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070",
  },
  {
    id: 2,
    name: "Amanda & John",
    date: "October 2025",
    text: "The decoration was exactly what I dreamed of, elegant and luxurious. The team was so professional and made us feel so comfortable during the photoshoot. Highly recommended!",
    image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=2069",
  },
  {
    id: 3,
    name: "Jessica & Michael",
    date: "December 2025",
    text: "From the first consultation to the final gallery delivery, everything was seamless. The attention to detail is unmatched. Our friends and family can't stop praising the documentation.",
    image: "https://images.unsplash.com/photo-1606800052052-a08af7148866?q=80&w=2070",
  }
];

export const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-24 bg-secondary/30 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 relative z-10 text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-heading text-accent mb-6"
        >
          Words of Love
        </motion.h2>
        <LuxuryDivider className="mb-16" />

        <div className="relative h-[450px] md:h-[400px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="absolute w-full max-w-3xl mx-auto flex flex-col items-center"
            >
              <div className="w-24 h-24 rounded-full overflow-hidden mb-6 border-2 border-accent">
                <img 
                  src={testimonials[currentIndex].image} 
                  alt={testimonials[currentIndex].name}
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                ))}
              </div>

              <p className="text-xl md:text-2xl font-heading text-white italic mb-8 leading-relaxed px-4">
                "{testimonials[currentIndex].text}"
              </p>

              <h4 className="text-accent tracking-widest uppercase text-sm font-bold">
                {testimonials[currentIndex].name}
              </h4>
              <p className="text-textSecondary text-xs mt-1 font-light">
                {testimonials[currentIndex].date}
              </p>
            </motion.div>
          </AnimatePresence>

          <button 
            onClick={prev}
            className="absolute left-0 md:-left-12 top-1/2 -translate-y-1/2 text-white hover:text-accent transition-colors p-2"
          >
            <ChevronLeft className="h-10 w-10" />
          </button>
          
          <button 
            onClick={next}
            className="absolute right-0 md:-right-12 top-1/2 -translate-y-1/2 text-white hover:text-accent transition-colors p-2"
          >
            <ChevronRight className="h-10 w-10" />
          </button>
        </div>
      </div>
    </section>
  );
};
