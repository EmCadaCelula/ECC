import AboutAuthor from "@/components/AboutAuthor";
import AboutBook from "@/components/AboutBook";
import ChaptersGallery from "@/components/ChaptersGallery";
import Countdown from "@/components/Countdown";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navigation from "@/components/Navigation";
import PreorderForm from "@/components/PreorderForm";
import Testimonials from "@/components/Testimonials";
import { motion, useScroll, useSpring } from "framer-motion";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div className="min-h-screen bg-background text-foreground antialiased film-grain">
      {/* Scroll progress bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] z-[60] origin-left bg-gradient-to-r from-gold via-gold-soft to-sepia"
      />

      <Navigation />

      <main>
        <Hero />
        <Countdown />
        <AboutBook />
        <ChaptersGallery />
        <Testimonials />
        <AboutAuthor />
        <PreorderForm />
        <FAQ />
      </main>

      <Footer />
    </div>
  );
}
