import { motion } from "framer-motion";
import { ArrowLeft, Building2, ArrowRight, FileDown } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const projects = [
  {
    id: "phase-1",
    name: "Phase 1",
    plots: 42,
    avgSqft: "800 - 1,534",
    pricePerSqft: "₹1,499",
    description: "S.No 7/1, Thakkolam Village — Premium plots with 30ft & 40ft wide roads, park-facing and corner plot options.",
    features: ["42 Plots", "30ft & 40ft Roads", "Park Facing", "DTCP Approved"],
  },
  {
    id: "phase-2",
    name: "Phase 2",
    plots: 20,
    avgSqft: "767 - 1,457",
    pricePerSqft: "₹1,499",
    description: "S.No 46/2F, Nagarikuppam Village — Exclusive gated community with avenue trees and premium locations.",
    features: ["20 Plots", "Gated Community", "Avenue Trees", "DTCP Approved"],
  },
  {
    id: "phase-3",
    name: "Phase 3",
    plots: 10,
    avgSqft: "880 - 1,150",
    pricePerSqft: "₹1,499",
    description: "S.No 46/2, Nagarikuppam Village — Well-planned layout with excellent infrastructure.",
    features: ["10 Plots", "Well Planned", "Wide Roads", "DTCP Approved"],
  },
];

const ProjectsPage = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <section className="relative pt-24 pb-16 bg-gradient-to-br from-primary/10 via-background to-secondary/5 overflow-hidden">
      <div className="absolute top-0 right-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="container mx-auto px-4 relative z-10">
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
            <Building2 className="w-7 h-7 text-primary" />
          </div>
          <div>
            <h1 className="text-3xl md:text-5xl font-heading font-bold">Our <span className="text-gradient">Projects</span></h1>
            <p className="text-muted-foreground mt-1">Select a phase to explore individual plots — All phases at ₹1,499/sq.ft</p>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="mt-4">
          <a href="/Angel-New-Aero-City-Brochure.pdf" download className="inline-flex items-center gap-2 bg-secondary text-secondary-foreground px-4 py-2 rounded-lg text-sm font-semibold hover:bg-secondary/90 transition-colors">
            <FileDown className="w-4 h-4" /> Download Brochure
          </a>
        </motion.div>
      </div>
    </section>

    <section className="section-padding">
      <div className="container mx-auto max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div key={project.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }}>
              <Link to={`/projects/${project.id}`}
                className="block bg-card border border-border rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all group hover:-translate-y-1">
                <div className="bg-gradient-to-br from-primary/10 to-secondary/5 p-8 text-center">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
                    <Building2 className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-heading font-bold text-2xl">{project.name}</h3>
                  <p className="text-primary font-mono font-bold text-lg mt-1">{project.pricePerSqft}/sq.ft</p>
                </div>
                <div className="p-6">
                  <p className="text-sm text-muted-foreground mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.features.map((f) => (
                      <span key={f} className="text-xs bg-muted px-2.5 py-1 rounded-full text-muted-foreground font-medium">{f}</span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{project.avgSqft} sq.ft</span>
                    <span className="text-primary font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                      View Plots <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
    <Footer />
  </div>
);

export default ProjectsPage;
