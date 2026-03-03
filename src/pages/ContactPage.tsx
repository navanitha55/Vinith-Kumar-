import { motion } from "framer-motion";
import { ArrowLeft, PhoneCall } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const ContactPage = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    {/* Unique Hero */}
    <section className="relative pt-24 pb-16 bg-gradient-to-tl from-success/5 via-background to-primary/10 overflow-hidden">
      <div className="absolute top-0 left-10 w-80 h-80 bg-success/5 rounded-full blur-3xl -translate-y-1/2" />
      <div className="container mx-auto px-4 relative z-10">
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }} className="flex items-center gap-4 mb-4">
          <div className="w-14 h-14 rounded-2xl bg-success/10 flex items-center justify-center">
            <PhoneCall className="w-7 h-7 text-success" />
          </div>
          <div>
            <h1 className="text-3xl md:text-5xl font-heading font-bold">Get In <span className="text-gradient">Touch</span></h1>
            <p className="text-muted-foreground mt-1">Schedule a site visit or send us your enquiry</p>
          </div>
        </motion.div>
      </div>
    </section>
    <ContactSection />
    <Footer />
  </div>
);

export default ContactPage;
