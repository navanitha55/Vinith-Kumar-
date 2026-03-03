import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

const LocationSection = () => {
  return (
    <section id="location" className="section-padding bg-muted/30">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-sm font-semibold tracking-widest uppercase text-primary">Find Us</span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold mt-2 mb-4">Location</h2>
          <p className="text-muted-foreground flex items-center justify-center gap-2">
            <MapPin className="w-5 h-5 text-primary" />
            Thakkolam, Near Chennai International Airport
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto rounded-xl overflow-hidden shadow-lg border border-border">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62267.07489523!2d79.60!3d13.05!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52f0e9f2a0b0c7%3A0x4e9e9e9e9e9e9e9e!2sThakkolam%2C+Tamil+Nadu!5e0!3m2!1sen!2sin!4v1"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            title="Location Map"
          />
        </div>
      </div>
    </section>
  );
};

export default LocationSection;
