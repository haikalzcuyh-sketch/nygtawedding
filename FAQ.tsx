"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { LuxuryDivider } from "./ui/decorations";

const faqs = [
  {
    question: "How do I book Nygta Wedding Gallery?",
    answer: "You can book our services by clicking the 'Book Consultation' or 'WhatsApp' button. Our team will guide you through the available dates, packages, and customize a plan for your special day."
  },
  {
    question: "Is a down payment (DP) required to secure a date?",
    answer: "Yes, a 30% down payment is required to lock in your date and ensure our team's availability for your wedding day."
  },
  {
    question: "Can I customize my wedding package?",
    answer: "Absolutely! While we offer Silver, Gold, and Platinum packages, we understand that every wedding is unique. We can tailor our services and decor to perfectly match your vision and budget."
  },
  {
    question: "Do you provide services outside the city?",
    answer: "Yes, we are available for out-of-town and destination weddings. Additional travel and accommodation fees may apply depending on the location."
  },
  {
    question: "How long does it take to receive the edited photos and videos?",
    answer: "We provide a cinematic teaser within 3 days. The complete gallery and full cinematic video usually take 3 to 4 weeks, ensuring the highest quality of editing and color grading."
  }
];

export const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-primary relative">
      <div className="max-w-3xl mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-heading text-accent mb-6"
          >
            Frequently Asked Questions
          </motion.h2>
          <LuxuryDivider />
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="border border-accent/20 bg-secondary/10 backdrop-blur-sm overflow-hidden"
            >
              <button
                className="w-full flex items-center justify-between p-6 text-left"
                onClick={() => toggle(idx)}
              >
                <span className="text-lg font-heading text-white">{faq.question}</span>
                {openIndex === idx ? (
                  <Minus className="text-accent shrink-0 ml-4" />
                ) : (
                  <Plus className="text-accent shrink-0 ml-4" />
                )}
              </button>
              
              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="px-6 pb-6"
                  >
                    <div className="h-px w-full bg-accent/20 mb-4" />
                    <p className="text-textSecondary font-light text-sm leading-relaxed">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
