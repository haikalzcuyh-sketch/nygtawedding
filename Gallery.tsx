"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { LuxuryDivider } from "./ui/decorations";
import { cn } from "@/lib/utils";

const categories = ["All", "Wedding", "Engagement", "Prewedding", "Reception", "Traditional", "Cinematic"];

const images = [
  { id: 1, category: "Wedding", src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=2069" },
  { id: 2, category: "Prewedding", src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=2070" },
  { id: 3, category: "Traditional", src: "https://images.unsplash.com/photo-1583939000140-5202611e03a9?q=80&w=2070" },
  { id: 4, category: "Engagement", src: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=2070" },
  { id: 5, category: "Reception", src: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2070" },
  { id: 6, category: "Cinematic", src: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=2070" },
  { id: 7, category: "Wedding", src: "https://images.unsplash.com/photo-1606800052052-a08af7148866?q=80&w=2070" },
  { id: 8, category: "Prewedding", src: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070" },
];

export const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const filteredImages = activeCategory === "All" 
    ? images 
    : images.filter(img => img.category === activeCategory);

  return (
    <section className="py-24 bg-primary relative min-h-screen">
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-heading text-accent mb-6"
          >
            Our Gallery
          </motion.h2>
          <LuxuryDivider className="mb-10" />
          
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "px-6 py-2 rounded-full border text-sm transition-all duration-300 font-light",
                  activeCategory === cat 
                    ? "border-accent bg-accent text-primary" 
                    : "border-accent/30 text-white hover:border-accent hover:text-accent"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry Layout via CSS columns */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          <AnimatePresence>
            {filteredImages.map((img) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={img.id}
                className="break-inside-avoid relative group cursor-pointer overflow-hidden"
                onClick={() => setSelectedImage(img.src)}
              >
                <img 
                  src={img.src} 
                  alt={img.category} 
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white border border-white px-4 py-2 uppercase tracking-widest text-xs font-light backdrop-blur-sm">
                    View
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-6 right-6 text-white hover:text-accent transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X className="h-8 w-8" />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              src={selectedImage}
              alt="Gallery Lightbox"
              className="max-w-full max-h-[90vh] object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
