"use client";

import { motion } from "framer-motion";
import { Button } from "./ui/button";
import { MessageCircle, Instagram, Mail, Video as TikTokIcon } from "lucide-react";
import { LuxuryDivider } from "./ui/decorations";

export const Contact = () => {
  return (
    <section className="py-32 bg-secondary/20 relative">
      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl md:text-6xl font-heading text-accent mb-6"
        >
          Let's Make Your Dream Wedding Come True
        </motion.h2>
        
        <LuxuryDivider className="mb-10" />

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-xl text-textSecondary font-light mb-12"
        >
          We're ready to help you create unforgettable memories. Reach out to us to start planning your perfect day.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <Button variant="primary" className="gap-2 px-8">
            <MessageCircle className="h-5 w-5" />
            WhatsApp
          </Button>
          <Button variant="outline" className="gap-2 px-8">
            <Instagram className="h-5 w-5" />
            Instagram
          </Button>
          <Button variant="outline" className="gap-2 px-8">
            <TikTokIcon className="h-5 w-5" />
            TikTok
          </Button>
          <Button variant="outline" className="gap-2 px-8">
            <Mail className="h-5 w-5" />
            Email
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
