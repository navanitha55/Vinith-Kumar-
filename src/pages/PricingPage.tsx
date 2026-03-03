import { motion } from "framer-motion";
import { ArrowLeft, IndianRupee, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const phases = [
  {
    name: "Phase 1",
    plots: 60,
    avgSqft: "1,200",
    pricePerSqft: "₹1,499",
    startingPrice: "₹17,98,800",
    features: ["DTCP Approved", "Wide 40ft Roads", "Park Facing Plots Available", "Corner Plots Available"],
    highlight: true,
  },
  {
    name: "Phase 2",
    plots: 23,
    avgSqft: "1,500",
    pricePerSqft: "₹1,699",
    startingPrice: "₹25,48,500",
    features: ["DTCP Approved", "Premium Location", "Avenue Trees", "Gated Community"],
    highlight: false,
  },
  {
    name: "Phase 3",
    plots: 96,
    avgSqft: "1,100",
    pricePerSqft: "₹1,299",
    startingPrice: "₹14,28,900",
    features: ["DTCP Approved", "Budget Friendly", "Wide Roads", "Street Lights"],
    highlight: false,
  },
];

const PricingPage = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <section className="relative pt-24 pb-16 bg-gradient-to-br from-success/10 via-background to-primary/5 overflow-hidden">
      <div className="absolute top-0 left-0 w-80 h-80 bg-success/5 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2" />
      <div className="container mx-auto px-4 relative z-10">
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-success/10 flex items-center justify-center">
            <IndianRupee className="w-7 h-7 text-success" />
          </div>
          <div>
            <h1 className="text-3xl md:text-5xl font-heading font-bold">Plot <span className="text-gradient">Pricing</span></h1>
            <p className="text-muted-foreground mt-1">Transparent pricing across all phases</p>
          </div>
        </motion.div>
      </div>
    </section>

    <section className="section-padding">
      <div className="container mx-auto max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {phases.map((phase, i) => (
            <motion.div
              key={phase.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className={`relative bg-card border rounded-2xl overflow-hidden ${
                phase.highlight ? "border-primary shadow-xl ring-2 ring-primary/20" : "border-border shadow-lg"
              }`}
            >
              {phase.highlight && (
                <div className="bg-primary text-primary-foreground text-xs font-bold text-center py-1.5 tracking-widest uppercase">
                  Most Popular
                </div>
              )}
              <div className="p-6">
                <h3 className="font-heading font-bold text-2xl mb-1">{phase.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{phase.plots} Plots Available</p>

                <div className="mb-4">
                  <div className="text-3xl font-mono font-bold text-primary">{phase.pricePerSqft}</div>
                  <p className="text-xs text-muted-foreground">per sq.ft</p>
                </div>

                <div className="bg-muted/50 rounded-xl p-4 mb-4">
                  <p className="text-sm text-muted-foreground">Avg. Plot Size</p>
                  <p className="font-mono font-bold text-lg">{phase.avgSqft} sq.ft</p>
                  <p className="text-sm text-muted-foreground mt-2">Starting from</p>
                  <p className="font-mono font-bold text-xl text-primary">{phase.startingPrice}</p>
                </div>

                <ul className="space-y-2 mb-6">
                  {phase.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-success flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>

                <Link
                  to={`/projects/phase-${i + 1}`}
                  className="block w-full text-center bg-primary text-primary-foreground py-2.5 rounded-lg font-semibold text-sm hover:bg-primary/90 transition-colors"
                >
                  View Plots
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 bg-muted/30 rounded-2xl p-8 text-center"
        >
          <p className="text-muted-foreground">
            * Prices are subject to change. Contact us for the latest rates and special offers.
          </p>
          <Link
            to="/enquiry"
            className="inline-block mt-4 bg-primary text-primary-foreground px-6 py-2.5 rounded-lg font-semibold text-sm hover:bg-primary/90 transition-colors"
          >
            Get Custom Quote
          </Link>
        </motion.div>
      </div>
    </section>
    <Footer />
  </div>
);

export default PricingPage;
