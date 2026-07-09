"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LuxuryDivider } from "./ui/decorations";
import { Button } from "./ui/button";
import { X, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

const packages = [
  {
    id: "silver",
    name: "Silver",
    popular: false,
    details: {
      Decoration: ["Standard backdrop (4x3m)", "Welcome sign", "Flower arrangements for tables"],
      Catering: ["Buffet for 100 pax", "2 food stalls", "Standard dessert corner"],
      "MUA & Attire": ["1 Bridal makeup & hairdo", "2 parents makeup", "1 set of attire"],
      Documentation: ["1 Photographer", "1 Videographer", "50 Edited photos", "1-minute cinematic teaser"],
      Entertainment: ["Acoustic band (3 pax)", "Standard sound system"],
      Bonus: ["Free pre-wedding photo session (indoor)", "Digital invitation"],
    }
  },
  {
    id: "gold",
    name: "Gold",
    popular: true,
    details: {
      Decoration: ["Premium backdrop (6x3m)", "Custom welcome sign", "Premium flower arrangements", "Aisle decor"],
      Catering: ["Buffet for 300 pax", "4 food stalls", "Premium dessert corner", "VIP tables"],
      "MUA & Attire": ["1 Bridal makeup & hairdo with touch-ups", "4 parents/bridesmaid makeup", "2 sets of attire"],
      Documentation: ["2 Photographers", "2 Videographers", "150 Edited photos", "3-minute cinematic highlight"],
      Entertainment: ["Full band (5 pax)", "Professional sound system", "MC"],
      Bonus: ["Free pre-wedding session (outdoor)", "Premium digital invitation", "Photobooth for 2 hours"],
    }
  },
  {
    id: "platinum",
    name: "Platinum",
    popular: false,
    details: {
      Decoration: ["Luxury custom backdrop", "Extensive floral design", "Custom lighting", "VIP area decor"],
      Catering: ["Buffet for 500 pax", "6 food stalls", "Luxury dessert & beverage corner", "Premium VIP service"],
      "MUA & Attire": ["Premium Bridal MUA (All-day standby)", "Parents, bridesmaids & groomsmen MUA", "3 sets of premium attire"],
      Documentation: ["3 Photographers", "3 Videographers", "Drone coverage", "Same-day edit video", "All photos edited"],
      Entertainment: ["Luxury entertainment package", "Grand sound & lighting system", "Celebrity MC (Optional)"],
      Bonus: ["Destination pre-wedding package", "Printed album + canvas", "Unlimited Photobooth"],
    }
  },
];

export const Packages = () => {
  const [selectedPkg, setSelectedPkg] = useState<typeof packages[0] | null>(null);

  return (
    <section className="py-24 bg-secondary/20 relative">
      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-heading text-accent mb-6"
          >
            Wedding Packages
          </motion.h2>
          <LuxuryDivider />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {packages.map((pkg, idx) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2, duration: 0.6 }}
              className={cn(
                "relative bg-primary/40 backdrop-blur-md border p-8 flex flex-col text-center",
                pkg.popular ? "border-accent transform scale-105 shadow-2xl shadow-accent/10" : "border-accent/20"
              )}
            >
              {pkg.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-accent text-primary px-4 py-1 text-xs font-bold uppercase tracking-widest">
                  Most Popular
                </div>
              )}
              
              <h3 className="text-3xl font-heading text-white mb-2 mt-4">{pkg.name}</h3>
              <div className="my-6">
                <LuxuryDivider />
              </div>
              
              <p className="text-textSecondary mb-8 text-sm font-light leading-relaxed">
                Experience the ultimate luxury and flawless execution for your special day with our {pkg.name} offering.
              </p>

              <div className="mb-8">
                <p className="text-accent text-lg font-medium tracking-wide">Contact Us for Best Offer</p>
              </div>

              <div className="mt-auto">
                <Button 
                  variant={pkg.popular ? "primary" : "outline"} 
                  className="w-full"
                  onClick={() => setSelectedPkg(pkg)}
                >
                  View Package Details
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Package Details Modal */}
      <AnimatePresence>
        {selectedPkg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto"
            onClick={() => setSelectedPkg(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="bg-primary border border-accent/30 w-full max-w-4xl relative mt-auto mb-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 bg-primary/95 backdrop-blur z-10 p-6 border-b border-accent/20 flex justify-between items-center">
                <h3 className="text-3xl font-heading text-accent">{selectedPkg.name} Package Details</h3>
                <button 
                  onClick={() => setSelectedPkg(null)}
                  className="text-textSecondary hover:text-white transition-colors"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              
              <div className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                  {Object.entries(selectedPkg.details).map(([category, items]) => (
                    <div key={category}>
                      <h4 className="text-xl font-heading text-white border-b border-accent/20 pb-2 mb-4 uppercase tracking-widest text-sm">
                        {category}
                      </h4>
                      <ul className="space-y-3">
                        {items.map((item, i) => (
                          <li key={i} className="flex items-start text-textSecondary font-light text-sm">
                            <CheckCircle2 className="h-4 w-4 text-accent mr-3 mt-0.5 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                
                <div className="mt-12 text-center pt-8 border-t border-accent/20">
                  <Button className="px-12 uppercase tracking-widest">Book This Package</Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
