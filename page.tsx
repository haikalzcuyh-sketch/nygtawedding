import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { Gallery } from "@/components/Gallery";
import { Packages } from "@/components/Packages";
import { Process } from "@/components/Process";
import { Testimonials } from "@/components/Testimonials";
import { FAQ } from "@/components/FAQ";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { WatercolorLeaves } from "@/components/ui/decorations";

export default function Home() {
  return (
    <main className="min-h-screen bg-primary overflow-x-hidden relative">
      <WatercolorLeaves />
      <Hero />
      <About />
      <WhyChooseUs />
      <Gallery />
      <Packages />
      <Process />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
