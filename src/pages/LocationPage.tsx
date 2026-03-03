import { motion } from "framer-motion";
import { ArrowLeft, MapPin, Plane, Train, School, Building2, Heart, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const landmarks = [
  { icon: Plane, label: "Parandur International Airport (Proposed)", time: "15 min", category: "Transport" },
  { icon: Train, label: "Thiruvalangadu Railway Station", time: "8 min", category: "Transport" },
  { icon: Train, label: "Arakkonam Railway Station", time: "12 min", category: "Transport" },
  { icon: Building2, label: "Mappedu Multi-Modal Logistics Park", time: "12 min", category: "Transport" },
  { icon: Building2, label: "CISF Regional Training Centre", time: "3 min", category: "Defence" },
  { icon: Heart, label: "Government Primary Health Centre", time: "3 min", category: "Hospital" },
  { icon: Heart, label: "Siva Shakthi Hospital", time: "7 min", category: "Hospital" },
  { icon: Heart, label: "Government Hospital", time: "15 min", category: "Hospital" },
  { icon: School, label: "Royal Matriculation School", time: "4 min", category: "School" },
  { icon: School, label: "Kendriya Vidyalaya", time: "6 min", category: "School" },
  { icon: School, label: "Dayana Matriculation School", time: "7 min", category: "School" },
  { icon: School, label: "Govt Arts & Science College", time: "14 min", category: "College" },
];

const LocationPage = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <section className="relative pt-24 pb-16 bg-gradient-to-r from-primary/5 via-background to-secondary/10 overflow-hidden">
      <div className="absolute bottom-0 right-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl translate-y-1/2" />
      <div className="container mx-auto px-4 relative z-10">
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
            <MapPin className="w-7 h-7 text-primary" />
          </div>
          <div>
            <h1 className="text-3xl md:text-5xl font-heading font-bold">Our <span className="text-gradient">Location</span></h1>
            <p className="text-muted-foreground mt-1">Thakkolam Village, Arakkonam Taluk, Ranipet District</p>
          </div>
        </motion.div>
      </div>
    </section>

    <section className="section-padding">
      <div className="container mx-auto max-w-6xl">
        {/* Google Maps */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
          <div className="rounded-2xl overflow-hidden border border-border shadow-lg aspect-video">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3884.2!2d79.68!3d13.06!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDAzJzM2LjAiTiA3OcKwNDAnNDguMCJF!5e0!3m2!1sen!2sin!4v1"
              width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
              referrerPolicy="no-referrer-when-downgrade" title="Angel New Aero City Location"
            />
          </div>
        </motion.div>

        {/* Landmarks */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="text-3xl font-heading font-bold text-center mb-8">Nearby Landmarks</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {landmarks.map((lm, i) => (
              <motion.div key={lm.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="bg-card border border-border rounded-xl p-4 flex items-center gap-4 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 group">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                  <lm.icon className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{lm.label}</p>
                  <p className="text-xs text-muted-foreground">{lm.category}</p>
                </div>
                <div className="flex items-center gap-1 text-primary font-mono font-bold text-sm flex-shrink-0">
                  <Clock className="w-3.5 h-3.5" />
                  {lm.time}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Why Location */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-12">
          <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-8 text-center">
            <h3 className="font-heading font-bold text-2xl mb-4">Why This Location Matters</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-6">
              {["Airport Growth Belt Advantage", "Rapid Infrastructure Development", "High Appreciation Potential", "Peaceful Gated Community Living", "Ideal for Investment & Villa Construction", "Bangalore-Chennai Highway Access"].map((reason) => (
                <div key={reason} className="bg-card border border-border rounded-lg p-4 text-sm font-medium text-foreground">
                  ✅ {reason}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
    <Footer />
  </div>
);

export default LocationPage;
