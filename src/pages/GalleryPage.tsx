import { motion } from "framer-motion";
import { ArrowLeft, Camera } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import GallerySection from "@/components/GallerySection";
import Footer from "@/components/Footer";

const GalleryPage = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    {/* Unique Hero */}
    <section className="relative pt-24 pb-16 bg-gradient-to-bl from-secondary/10 via-background to-primary/5 overflow-hidden">
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
      <div className="container mx-auto px-4 relative z-10">
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }} className="flex items-center gap-4 mb-4">
          <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center">
            <Camera className="w-7 h-7 text-secondary" />
          </div>
          <div>
            <h1 className="text-3xl md:text-5xl font-heading font-bold">Project <span className="text-gradient">Gallery</span></h1>
            <p className="text-muted-foreground mt-1">Photos & videos of our premium development</p>
          </div>
        </motion.div>
      </div>
    </section>
    <GallerySection />
    <Footer />
  </div>
);

export default GalleryPage;
