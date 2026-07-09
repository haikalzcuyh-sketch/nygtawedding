"use client";

import { motion } from "framer-motion";
import { Instagram, MessageCircle, Mail } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-[#121c14] pt-20 pb-10 border-t border-accent/20">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        
        <div className="md:col-span-2">
          <h3 className="text-3xl font-heading text-accent mb-4">Nygta Wedding Gallery</h3>
          <p className="text-textSecondary font-light text-sm max-w-md leading-relaxed">
            Capturing the essence of your love story with elegance, professionalism, and cinematic artistry. Let us preserve your most beautiful memories.
          </p>
        </div>

        <div>
          <h4 className="text-white font-heading text-xl mb-4 tracking-wide uppercase text-sm">Navigation</h4>
          <ul className="space-y-2 font-light text-sm text-textSecondary">
            <li><a href="#" className="hover:text-accent transition-colors">Home</a></li>
            <li><a href="#" className="hover:text-accent transition-colors">About Us</a></li>
            <li><a href="#" className="hover:text-accent transition-colors">Gallery</a></li>
            <li><a href="#" className="hover:text-accent transition-colors">Packages</a></li>
            <li><a href="#" className="hover:text-accent transition-colors">Contact</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-heading text-xl mb-4 tracking-wide uppercase text-sm">Connect</h4>
          <div className="space-y-4 font-light text-sm text-textSecondary">
            <p>123 Wedding Boulevard, <br />City of Love, 10293</p>
            <div className="flex gap-4">
              <a href="#" className="text-textSecondary hover:text-accent transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-textSecondary hover:text-accent transition-colors">
                <MessageCircle className="h-5 w-5" />
              </a>
              <a href="#" className="text-textSecondary hover:text-accent transition-colors">
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 border-t border-accent/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-textSecondary/50 font-light">
        <p>&copy; {new Date().getFullYear()} Nygta Wedding Gallery. All rights reserved.</p>
        <p className="mt-2 md:mt-0">Designed with elegant simplicity.</p>
      </div>
    </footer>
  );
};
