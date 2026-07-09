"use client";

import { motion } from "framer-motion";
import { LuxuryDivider } from "./ui/decorations";

const steps = [
  { title: "Consultation", desc: "Share your vision and preferences with our expert team." },
  { title: "Planning", desc: "We design a customized plan tailored to your dream wedding." },
  { title: "Booking", desc: "Secure your date and let us handle the preparations." },
  { title: "Wedding Day", desc: "Enjoy your special day while we capture every beautiful moment." },
  { title: "Editing", desc: "Our editors craft your photos and videos with cinematic flair." },
  { title: "Gallery Delivery", desc: "Relive your memories through a beautiful digital and physical gallery." },
];

export const Process = () => {
  return (
    <section className="py-24 bg-primary relative">
      <div className="max-w-4xl mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-heading text-accent mb-6"
          >
            Our Process
          </motion.h2>
          <LuxuryDivider />
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-accent/30 hidden md:block" />

          <div className="space-y-12">
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className={`flex flex-col md:flex-row items-center justify-between w-full ${
                  idx % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                <div className="w-full md:w-[45%] p-6 bg-secondary/20 border border-accent/10 backdrop-blur-sm text-center md:text-left hover:border-accent/40 transition-colors">
                  <h3 className="text-2xl font-heading text-white mb-3">{step.title}</h3>
                  <p className="text-textSecondary font-light text-sm">{step.desc}</p>
                </div>
                
                {/* Center Node */}
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-primary border-2 border-accent items-center justify-center z-10 shadow-[0_0_15px_rgba(200,169,106,0.3)]">
                  <span className="text-accent font-heading text-xl">{idx + 1}</span>
                </div>
                
                <div className="w-full md:w-[45%] hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
