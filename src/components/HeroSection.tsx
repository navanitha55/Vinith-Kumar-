import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Sparkles } from "lucide-react";

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image with overlay */}
      <div className="absolute inset-0">
        <img
          src="/images/brochure-page1.jpg"
          alt="Angel New Aero City Layout"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/80 via-foreground/60 to-foreground/90" />
      </div>

      {/* Parallax decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/15 rounded-full blur-3xl animate-pulse" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* Animated Launch Text */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="mb-6"
          >
            <span className="inline-flex items-center gap-2 bg-secondary/20 backdrop-blur-sm border border-secondary/30 px-6 py-2 rounded-full text-secondary font-semibold tracking-wide">
              <Sparkles className="w-5 h-5" />
              ✨ New Site Launched Successfully
              <Sparkles className="w-5 h-5" />
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold mb-6 leading-tight text-primary-foreground"
          >
            DTCP & RERA Approved{" "}
            <span className="text-gradient">Premium Gated Community</span>{" "}
            Plots
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="text-xl md:text-2xl text-primary-foreground/80 mb-3 font-medium"
          >
            Invest Today. Secure Tomorrow.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="text-sm text-primary-foreground/60 mb-10"
          >
            By <span className="font-semibold text-secondary">Sathya Elite Properties</span> — Your Property Our Priority
          </motion.p>

          {/* Approval badges */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap justify-center gap-3 mb-8"
          >
            {["DTCP No: 42/2024", "RERA No: TN/36/Layout/2034/2025", "ISO 9001:2015"].map((badge) => (
              <span key={badge} className="bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 text-primary-foreground text-xs font-mono px-4 py-1.5 rounded-full">
                {badge}
              </span>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/enquiry"
              className="bg-primary text-primary-foreground px-8 py-3.5 rounded-lg font-semibold text-lg hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl hover:shadow-primary/25 hover:-translate-y-0.5"
            >
              Book Now
            </Link>
            <a
              href="/Angel-New-Aero-City-Brochure.pdf"
              download
              className="bg-primary-foreground/10 backdrop-blur-sm border-2 border-primary-foreground/30 text-primary-foreground px-8 py-3.5 rounded-lg font-semibold text-lg hover:bg-primary-foreground/20 transition-all"
            >
              📥 Download Brochure
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
