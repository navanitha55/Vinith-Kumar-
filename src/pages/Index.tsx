import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import Footer from "@/components/Footer";
import EnquiryPopup from "@/components/EnquiryPopup";
import { motion, useInView } from "framer-motion";
import { Link } from "react-router-dom";
import { useRef, useEffect, useState } from "react";
import {
  Shield, CheckCircle, FileText, MapPin, Lightbulb, CloudRain, Plane,
  DoorOpen, Camera, Lock, Car, TreePine, Droplets, Zap, Star, Gift,
  Building2, Image, Gem, IndianRupee, Phone, ArrowRight,
} from "lucide-react";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";

/* ── Why Invest Data ── */
const whyInvest = [
  { icon: Shield, title: "DTCP Approved", desc: "Government approved layout - DTCP No: 42/2024" },
  { icon: FileText, title: "RERA Approved", desc: "Registered under RERA for transparency" },
  { icon: CheckCircle, title: "Clear Title", desc: "100% legal clear documentation" },
  { icon: Car, title: "30ft & 40ft Roads", desc: "Wide roads for easy accessibility" },
  { icon: Lightbulb, title: "Street Lights", desc: "Well-lit streets for safety" },
  { icon: CloudRain, title: "Drainage System", desc: "Proper underground drainage" },
  { icon: Plane, title: "Airport Connectivity", desc: "15 min from Parandur International Airport" },
  { icon: MapPin, title: "Prime Location", desc: "Thakkolam - Strategic growth corridor" },
];

/* ── Amenities Data ── */
const amenities = [
  { icon: DoorOpen, title: "Grand Entrance Arch", desc: "Impressive welcoming archway" },
  { icon: Lock, title: "24/7 Security", desc: "Round-the-clock security personnel" },
  { icon: Camera, title: "CCTV Surveillance", desc: "Complete video monitoring" },
  { icon: Car, title: "Black Top Roads", desc: "Premium quality roads throughout" },
  { icon: TreePine, title: "Children's Park", desc: "Safe play area for kids" },
  { icon: Shield, title: "Gated Community", desc: "Secure gated living environment" },
  { icon: Droplets, title: "Water Facility", desc: "24/7 water supply infrastructure" },
  { icon: Zap, title: "EB Facility", desc: "Electricity board connection ready" },
];

/* ── Counter Animation Hook ── */
const useCounter = (end: number, duration: number = 2000) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref as React.RefObject<Element>, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) { setCount(end); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, end, duration]);

  return { count, ref };
};

/* ── Quick Links ── */
const quickLinks = [
  { icon: Building2, title: "Our Projects", desc: "Explore premium DTCP-approved plots across 3 phases", href: "/projects", color: "from-primary/10 to-primary/5", iconColor: "text-primary" },
  { icon: Image, title: "Gallery", desc: "View site photos and walkthrough videos", href: "/gallery", color: "from-secondary/10 to-secondary/5", iconColor: "text-secondary" },
  { icon: Gem, title: "Amenities", desc: "Key highlights and infrastructure", href: "/amenities", color: "from-accent/10 to-accent/5", iconColor: "text-accent" },
  { icon: IndianRupee, title: "Pricing", desc: "₹1,499/sq.ft across all phases", href: "/pricing", color: "from-success/10 to-success/5", iconColor: "text-success" },
  { icon: MapPin, title: "Location", desc: "Thakkolam — Near Airport & Highway", href: "/location", color: "from-primary/10 to-primary/5", iconColor: "text-primary" },
  { icon: Phone, title: "Contact Us", desc: "Get in touch for site visits", href: "/contact", color: "from-secondary/10 to-secondary/5", iconColor: "text-secondary" },
];

/* ── Testimonials ── */
const testimonials = [
  { name: "Rajesh Kumar", text: "Excellent investment opportunity! The location near the airport is a huge advantage. Very transparent process.", rating: 5 },
  { name: "Priya Sundaram", text: "Best plotted development I've seen. DTCP approved with clear title. Highly recommended!", rating: 5 },
  { name: "Mohammed Farhan", text: "Great infrastructure and wide roads. The team was very professional and helpful throughout.", rating: 5 },
  { name: "Lakshmi Narayanan", text: "Invested in Phase 1 and very happy. Value has already appreciated significantly.", rating: 5 },
];

const Index = () => {
  const counter1 = useCounter(150);
  const counter2 = useCounter(300);
  const counter3 = useCounter(100);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <EnquiryPopup />

      {/* ── Quick Overview ── */}
      <section className="section-padding bg-muted/30">
        <div className="container mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <span className="text-sm font-semibold tracking-widest uppercase text-primary">Explore</span>
            <h2 className="text-3xl md:text-5xl font-heading font-bold mt-2 mb-4">Everything You Need</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {quickLinks.map((item, i) => (
              <motion.div key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
                <Link to={item.href} className={`block bg-gradient-to-br ${item.color} border border-border rounded-2xl p-6 hover:shadow-xl transition-all duration-300 group hover:-translate-y-1`}>
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl bg-card flex items-center justify-center shadow-sm ${item.iconColor}`}>
                      <item.icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-heading font-bold text-lg text-foreground mb-1 flex items-center gap-2">
                        {item.title}
                        <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                      </h3>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Invest ── */}
      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <span className="text-sm font-semibold tracking-widest uppercase text-primary">Investment Highlights</span>
            <h2 className="text-3xl md:text-5xl font-heading font-bold mt-2 mb-4">Why Invest in Angel New Aero City</h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {whyInvest.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-card border border-border rounded-2xl p-6 text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 group-hover:scale-110 transition-all">
                  <item.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-heading font-bold text-base mb-1">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Amenities ── */}
      <section className="section-padding bg-muted/30">
        <div className="container mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <span className="text-sm font-semibold tracking-widest uppercase text-secondary">World-Class</span>
            <h2 className="text-3xl md:text-5xl font-heading font-bold mt-2 mb-4">Premium Amenities</h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {amenities.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="relative bg-card border border-border rounded-2xl p-6 text-center overflow-hidden group hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-secondary/20 group-hover:scale-110 transition-all">
                    <item.icon className="w-7 h-7 text-secondary" />
                  </div>
                  <h3 className="font-heading font-bold text-base mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Plot Gallery ── */}
      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <span className="text-sm font-semibold tracking-widest uppercase text-primary">Visual Tour</span>
            <h2 className="text-3xl md:text-5xl font-heading font-bold mt-2 mb-4">Plot Gallery</h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              { src: "/images/brochure-layout.jpg", label: "Plot Layout" },
              { src: gallery1, label: "Site Development" },
              { src: gallery2, label: "Site Visit" },
              { src: "/images/chennai-airport.jpg", label: "Airport Connectivity" },
              { src: "/images/brochure-page1.jpg", label: "Brochure Overview" },
              { src: gallery1, label: "Infrastructure" },
            ].map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative rounded-2xl overflow-hidden aspect-[4/3] cursor-pointer"
              >
                <img src={img.src} alt={img.label} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <span className="text-primary-foreground font-semibold">{img.label}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Happy Customers ── */}
      <section className="section-padding bg-muted/30">
        <div className="container mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <span className="text-sm font-semibold tracking-widest uppercase text-primary">Testimonials</span>
            <h2 className="text-3xl md:text-5xl font-heading font-bold mt-2 mb-4">Happy Customers</h2>
          </motion.div>

          {/* Counters */}
          <div className="grid grid-cols-3 gap-6 max-w-3xl mx-auto mb-12">
            {[
              { ref: counter1.ref, count: counter1.count, suffix: "+", label: "Plots Sold" },
              { ref: counter2.ref, count: counter2.count, suffix: "+", label: "Happy Families" },
              { ref: counter3.ref, count: counter3.count, suffix: "%", label: "Legal Clear" },
            ].map((c, i) => (
              <div key={i} ref={c.ref} className="text-center">
                <div className="text-3xl md:text-5xl font-heading font-bold text-primary">
                  {c.count}{c.suffix}
                </div>
                <p className="text-sm text-muted-foreground mt-1">{c.label}</p>
              </div>
            ))}
          </div>

          {/* Testimonial Slider */}
          <div className="max-w-2xl mx-auto">
            <motion.div
              key={currentTestimonial}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              className="bg-card border border-border rounded-2xl p-8 text-center"
            >
              <div className="flex justify-center gap-1 mb-4">
                {Array.from({ length: testimonials[currentTestimonial].rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-secondary fill-secondary" />
                ))}
              </div>
              <p className="text-muted-foreground italic mb-4">"{testimonials[currentTestimonial].text}"</p>
              <p className="font-heading font-bold">{testimonials[currentTestimonial].name}</p>
            </motion.div>
            <div className="flex justify-center gap-2 mt-4">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentTestimonial(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-colors ${i === currentTestimonial ? "bg-primary" : "bg-border"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Offers ── */}
      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <span className="text-sm font-semibold tracking-widest uppercase text-secondary">Limited Time</span>
            <h2 className="text-3xl md:text-5xl font-heading font-bold mt-2 mb-4">Special Offers</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              { emoji: "🎁", title: "Online Booking Offer", desc: "Special discount for online bookings. Book now & save big!", glow: "shadow-primary/20" },
              { emoji: "🎁", title: "First Site Visit Offer", desc: "Exclusive pricing for first-time visitors. Schedule your visit today!", glow: "shadow-secondary/20" },
              { emoji: "🎁", title: "Negotiable Coupon Offers", desc: "Flexible payment plans with special coupon discounts available.", glow: "shadow-success/20" },
            ].map((offer, i) => (
              <motion.div
                key={offer.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className={`relative bg-card border border-border rounded-2xl p-8 text-center hover:shadow-2xl ${offer.glow} hover:-translate-y-2 transition-all duration-300 overflow-hidden group`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative z-10">
                  <div className="text-4xl mb-4">{offer.emoji}</div>
                  <h3 className="font-heading font-bold text-lg mb-2">{offer.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{offer.desc}</p>
                  <Link to="/enquiry" className="inline-block bg-primary text-primary-foreground px-6 py-2 rounded-lg font-semibold text-sm hover:bg-primary/90 transition-colors">
                    Claim Offer
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Brochure Download CTA ── */}
      <section className="section-padding bg-gradient-to-r from-primary/10 to-secondary/10">
        <div className="container mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
              Download Our <span className="text-gradient">Brochure</span>
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto mb-8">
              Get complete project details, plot layouts, pricing, and amenities in one document.
            </p>
            <a
              href="/Angel-New-Aero-City-Brochure.pdf"
              download
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3.5 rounded-lg font-semibold text-lg hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl"
            >
              📥 Download Brochure
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
