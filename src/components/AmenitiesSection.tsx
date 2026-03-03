import { motion } from "framer-motion";
import { Plane, Train, TrendingUp, Shield, TreePine, FileCheck, MapPin, Building } from "lucide-react";

const amenities = [
  {
    icon: Plane,
    title: "Chennai International Airport",
    desc: "Distance: 15 km (25 min drive)",
    label: "01 — AIRPORT",
    image: "/images/chennai-airport.jpg",
  },
  {
    icon: Train,
    title: "Thakkolam Railway Station",
    desc: "Distance: 2 km (5 min drive)",
    label: "02 — RAILWAY STATION",
    image: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=600&q=80",
  },
  {
    icon: TrendingUp,
    title: "High Investment Growth",
    desc: "Proven track record of appreciation in this corridor.",
    label: "03 — INVESTMENT",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&q=80",
  },
  {
    icon: Shield,
    title: "DTCP Approved Layout",
    desc: "Fully approved with complete legal compliance.",
    label: "04 — APPROVED",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&q=80",
  },
  {
    icon: TreePine,
    title: "Beautiful Green Spaces",
    desc: "Wide roads, parks and thoughtful landscaping.",
    label: "05 — GREEN SPACES",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&q=80",
  },
  {
    icon: FileCheck,
    title: "Clear Title & Documentation",
    desc: "All plots come with clear titles and complete docs.",
    label: "06 — CLEAR TITLE",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&q=80",
  },
];

const AmenitiesSection = () => {
  return (
    <section id="amenities" className="section-padding bg-background">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-sm font-semibold tracking-widest uppercase text-primary">Why Invest Here</span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold mt-2 mb-4">Key Highlights</h2>
        </motion.div>

        <div className="max-w-5xl mx-auto space-y-6">
          {amenities.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`flex flex-col ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} bg-card border border-border rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow group`}
            >
              {/* Image */}
              <div className="md:w-2/5 h-56 md:h-auto overflow-hidden relative">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 to-transparent" />
              </div>

              {/* Content */}
              <div className="md:w-3/5 p-6 md:p-8 flex flex-col justify-center">
                <span className="text-primary font-semibold text-sm tracking-widest mb-2">{item.label}</span>
                <h3 className="font-heading font-bold text-xl md:text-2xl mb-2 text-foreground">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
                <div className="mt-4 w-full h-[2px] bg-primary/20 rounded">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "100%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.3 }}
                    className="h-full bg-primary rounded"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AmenitiesSection;
