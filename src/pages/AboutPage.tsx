import { motion } from "framer-motion";
import { ArrowLeft, Users, Target, Eye, Award, CheckCircle, Shield, FileText, Building2 } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const values = [
  { icon: Award, title: "Trusted Developers", desc: "Years of experience in delivering premium real estate projects.", color: "from-primary/20 to-primary/5" },
  { icon: Shield, title: "Transparent Process", desc: "Clear documentation, honest dealings, and no hidden charges.", color: "from-secondary/20 to-secondary/5" },
  { icon: Users, title: "Customer First", desc: "Your dream property is our top priority. 300+ happy families.", color: "from-success/20 to-success/5" },
  { icon: Target, title: "Strategic Locations", desc: "Premium locations with excellent connectivity and high appreciation.", color: "from-accent/20 to-accent/5" },
];

const team = [
  { name: "Dr. R. Kalaivanan", role: "Managing Director", image: "/images/team-kalaivanan.jpeg" },
  { name: "Mrs. M. Dharanikarasi", role: "Managing Director", image: "/images/team-dharanikarasi.jpeg" },
  { name: "N. Ranjith Kumar", role: "General Manager — Head Office", image: "/images/team-ranjithkumar.jpg" },
  { name: "M.S. Zuhoorullah", role: "General Manager — Branch Office", image: "/images/team-zuhoorullah.jpg" },
];

const AboutPage = () => (
  <div className="min-h-screen bg-background">
    <Navbar />

    {/* Banner */}
    <section className="relative pt-20 min-h-[50vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img src="/images/brochure-page1.jpg" alt="Banner" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/80 to-foreground/90" />
      </div>
      <div className="relative z-10 text-center px-4">
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-primary-foreground/60 hover:text-primary-foreground mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-6xl font-heading font-bold text-primary-foreground mb-4">
          Building Trust. Creating Landmarks.
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="text-primary-foreground/70 text-lg">
          Sathya Elite Properties — Your Property Our Priority
        </motion.p>
      </div>
    </section>

    {/* About Content */}
    <section className="section-padding">
      <div className="container mx-auto max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="bg-card border border-border rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center"><Eye className="w-5 h-5 text-primary" /></div>
              <h2 className="font-heading font-bold text-2xl">Our Vision</h2>
            </div>
            <p className="text-muted-foreground leading-relaxed">To become Tamil Nadu's most trusted real estate developer by delivering premium, DTCP-approved plotted developments that create lasting value for our customers and communities.</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="bg-card border border-border rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center"><Target className="w-5 h-5 text-secondary" /></div>
              <h2 className="font-heading font-bold text-2xl">Our Mission</h2>
            </div>
            <p className="text-muted-foreground leading-relaxed">To provide affordable, high-quality plots in strategic locations with complete transparency, clear documentation, and world-class infrastructure that exceeds expectations.</p>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16">
          <h2 className="font-heading font-bold text-3xl mb-6 text-center">Who We Are</h2>
          <div className="bg-muted/30 rounded-2xl p-8 md:p-12">
            <p className="text-muted-foreground leading-relaxed text-lg mb-4">
              <span className="font-semibold text-foreground">Sathya Elite Properties Pvt Ltd</span> is a leading real estate developer specializing in premium plotted developments near Chennai. With a commitment to quality, transparency, and customer satisfaction, we have been helping families build their dream homes in strategically located, government-approved layouts.
            </p>
            <p className="text-muted-foreground leading-relaxed text-lg">
              Our flagship project, <span className="font-semibold text-primary">Angel New Aero City</span>, is located in Thakkolam Village, Arakkonam Taluk, Ranipet District — just 15 minutes from the proposed Parandur International Airport, making it an ideal investment for the future.
            </p>
          </div>
        </motion.div>

        {/* Why Choose Us */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16">
          <h2 className="font-heading font-bold text-3xl mb-8 text-center">Why Choose Us</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map((v, i) => (
              <motion.div key={v.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className={`bg-gradient-to-br ${v.color} border border-border rounded-xl p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group`}>
                <div className="w-10 h-10 rounded-lg bg-card flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <v.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-heading font-bold text-lg mb-1">{v.title}</h3>
                <p className="text-sm text-muted-foreground">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Approvals */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16">
          <h2 className="font-heading font-bold text-3xl mb-8 text-center">Our Approvals</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: Shield, title: "DTCP Approved", detail: "No: 42/2024" },
              { icon: FileText, title: "RERA Approved", detail: "TN/36/Layout/2034/2025" },
              { icon: Building2, title: "ISO 9001:2015", detail: "Quality Management Certified" },
            ].map((a, i) => (
              <motion.div key={a.title} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="bg-card border border-border rounded-2xl p-6 text-center hover:shadow-lg transition-shadow">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <a.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-heading font-bold text-lg">{a.title}</h3>
                <p className="text-sm text-muted-foreground font-mono mt-1">{a.detail}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Meet Our Team */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="font-heading font-bold text-3xl mb-8 text-center">Meet Our Team</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <motion.div key={member.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="bg-card border border-border rounded-2xl overflow-hidden group hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="aspect-square overflow-hidden">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                </div>
                <div className="p-4 text-center">
                  <h3 className="font-heading font-bold text-base">{member.name}</h3>
                  <p className="text-sm text-muted-foreground">{member.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
    <Footer />
  </div>
);

export default AboutPage;
