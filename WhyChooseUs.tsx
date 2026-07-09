"use client";

import { motion } from "framer-motion";
import { Camera, Video, Star, Users, Crown, Palette } from "lucide-react";
import { LuxuryDivider } from "./ui/decorations";

const features = [
  {
    title: "Professional Team",
    description: "Highly skilled photographers, videographers, and stylists.",
    icon: Users,
  },
  {
    title: "Premium Quality",
    description: "Only the best equipment for the highest resolution output.",
    icon: Crown,
  },
  {
    title: "Creative Documentation",
    description: "Unique angles and storytelling for a cinematic touch.",
    icon: Video,
  },
  {
    title: "Luxury Decoration",
    description: "Elegant, customized decor tailored to your dream theme.",
    icon: Palette,
  },
  {
    title: "Flexible Packages",
    description: "Options that cater to intimate gatherings or grand celebrations.",
    icon: Camera,
  },
  {
    title: "Trusted by Hundreds",
    description: "Countless happy couples have trusted us with their special day.",
    icon: Star,
  },
];

export const WhyChooseUs = () => {
  return (
    <section className="py-24 bg-secondary/30 relative">
      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-heading text-accent mb-6"
          >
            Why Choose Us
          </motion.h2>
          <LuxuryDivider />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              whileHover={{ y: -10 }}
              className="bg-primary/50 backdrop-blur-md border border-accent/20 p-8 flex flex-col items-center text-center group hover:border-accent/50 transition-colors"
            >
              <div className="h-16 w-16 rounded-full bg-secondary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                <feature.icon className="text-accent h-8 w-8" />
              </div>
              <h3 className="text-xl font-heading text-white mb-3">{feature.title}</h3>
              <p className="text-textSecondary font-light text-sm">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
