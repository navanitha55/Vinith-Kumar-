import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

const WhatsAppWidget = () => {
  const phone = "919345298561";
  const url = `https://wa.me/${phone}?text=${encodeURIComponent("Hi, I'm interested in Angel New Aero City plots. Please share more details.")}`;

  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-success text-success-foreground shadow-xl flex items-center justify-center hover:scale-110 transition-transform"
      whileTap={{ scale: 0.9 }}
      aria-label="Chat on WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: "spring" }}
    >
      <MessageCircle className="w-6 h-6" />
    </motion.a>
  );
};

export default WhatsAppWidget;
