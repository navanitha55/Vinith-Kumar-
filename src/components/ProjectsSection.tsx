import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

type PlotStatus = "available" | "reserved" | "booked";

interface PlotData {
  id: number;
  status: PlotStatus;
  length: number;
  breadth: number;
  sqft: number;
}

interface Phase {
  name: string;
  plots: PlotData[];
}

const statusColors: Record<PlotStatus, string> = {
  available: "bg-success hover:bg-success/80 text-success-foreground",
  reserved: "bg-secondary hover:bg-secondary/80 text-secondary-foreground",
  booked: "bg-primary hover:bg-primary/80 text-primary-foreground",
};

const statusLabels: Record<PlotStatus, string> = {
  available: "Available",
  reserved: "Reserved",
  booked: "Booked",
};

const createPlots = (count: number, baseSqft: number): PlotData[] =>
  Array.from({ length: count }, (_, i) => {
    const length = 30 + (i % 5) * 2;
    const breadth = Math.round(baseSqft / length);
    return {
      id: i + 1,
      status: "available" as PlotStatus,
      length,
      breadth,
      sqft: length * breadth,
    };
  });

const phases: Phase[] = [
  { name: "Phase 1", plots: createPlots(60, 1200) },
  { name: "Phase 2", plots: createPlots(23, 1500) },
  { name: "Phase 3", plots: createPlots(96, 1100) },
];

const ProjectsSection = () => {
  const [activePhase, setActivePhase] = useState(0);
  const [selectedPlot, setSelectedPlot] = useState<PlotData | null>(null);

  const phase = phases[activePhase];
  const counts = {
    available: phase.plots.filter((p) => p.status === "available").length,
    reserved: phase.plots.filter((p) => p.status === "reserved").length,
    booked: phase.plots.filter((p) => p.status === "booked").length,
  };

  // Split plots into curved theater rows
  const rows: PlotData[][] = [];
  const plotsPerRow = [8, 10, 12, 14, 16];
  let idx = 0;
  for (const size of plotsPerRow) {
    if (idx >= phase.plots.length) break;
    rows.push(phase.plots.slice(idx, idx + size));
    idx += size;
  }
  // Remaining plots
  while (idx < phase.plots.length) {
    rows.push(phase.plots.slice(idx, idx + 16));
    idx += 16;
  }

  return (
    <section id="projects" className="section-padding bg-background">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-sm font-semibold tracking-widest uppercase text-primary">Plot Availability</span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold mt-2 mb-4">Choose Your Plot</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Select from our premium DTCP-approved plots across three phases.
          </p>
        </motion.div>

        {/* Phase Tabs */}
        <div className="flex justify-center gap-3 mb-8">
          {phases.map((p, i) => (
            <button
              key={p.name}
              onClick={() => { setActivePhase(i); setSelectedPlot(null); }}
              className={`px-6 py-2.5 rounded-lg font-semibold text-sm transition-all ${
                activePhase === i
                  ? "bg-primary text-primary-foreground shadow-lg"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {p.name} ({p.plots.length} Plots)
            </button>
          ))}
        </div>

        {/* Legend */}
        <div className="flex justify-center gap-6 mb-8">
          {(["available", "reserved", "booked"] as PlotStatus[]).map((status) => (
            <div key={status} className="flex items-center gap-2">
              <div className={`w-4 h-4 rounded ${statusColors[status].split(" ")[0]}`} />
              <span className="text-sm text-muted-foreground">
                {statusLabels[status]} ({counts[status]})
              </span>
            </div>
          ))}
        </div>

        {/* Theater Layout */}
        <motion.div
          key={activePhase}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="max-w-5xl mx-auto flex flex-col items-center gap-3"
        >
          {/* Stage label */}
          <div className="w-48 py-2 bg-primary/10 border-2 border-primary/30 rounded-t-full text-center text-sm font-semibold text-primary mb-2">
            🏗️ Site Entrance
          </div>

          {rows.map((row, rowIdx) => (
            <motion.div
              key={rowIdx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: rowIdx * 0.05 }}
              className="flex justify-center gap-1.5 md:gap-2"
              style={{
                perspective: "800px",
                transform: `scale(${1 - rowIdx * 0.02})`,
              }}
            >
              {row.map((plot) => (
                <motion.button
                  key={plot.id}
                  whileHover={{ scale: 1.2, zIndex: 10 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedPlot(plot)}
                  className={`${statusColors[plot.status]} rounded-md flex items-center justify-center font-mono font-bold text-xs w-8 h-8 md:w-10 md:h-10 cursor-pointer transition-colors shadow-sm`}
                  title={`Plot ${plot.id} - ${statusLabels[plot.status]}`}
                >
                  {plot.id}
                </motion.button>
              ))}
            </motion.div>
          ))}
        </motion.div>

        {/* Plot Detail Popup */}
        <AnimatePresence>
          {selectedPlot && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
              style={{ backgroundColor: "hsl(var(--foreground) / 0.5)" }}
              onClick={() => setSelectedPlot(null)}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-card border border-border rounded-2xl p-6 shadow-2xl max-w-sm w-full relative"
              >
                <button
                  onClick={() => setSelectedPlot(null)}
                  className="absolute top-3 right-3 text-muted-foreground hover:text-foreground"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="text-center mb-4">
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-xl ${statusColors[selectedPlot.status]} text-2xl font-mono font-bold mb-3`}>
                    {selectedPlot.id}
                  </div>
                  <h3 className="font-heading font-bold text-xl">Plot #{selectedPlot.id}</h3>
                  <span className={`inline-block mt-1 px-3 py-0.5 rounded-full text-xs font-semibold ${statusColors[selectedPlot.status]}`}>
                    {statusLabels[selectedPlot.status]}
                  </span>
                </div>

                <div className="bg-muted/50 rounded-xl p-4 space-y-3">
                  <div className="flex justify-between items-center border-b border-border pb-2">
                    <span className="text-sm text-muted-foreground">Length</span>
                    <span className="font-mono font-bold text-foreground">{selectedPlot.length} ft</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-border pb-2">
                    <span className="text-sm text-muted-foreground">Breadth</span>
                    <span className="font-mono font-bold text-foreground">{selectedPlot.breadth} ft</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Total Area</span>
                    <span className="font-mono font-bold text-lg text-primary">{selectedPlot.sqft} sq.ft</span>
                  </div>
                </div>

                <div className="mt-4 flex gap-2">
                  <a
                    href={`https://wa.me/919345298561?text=${encodeURIComponent(`Hi, I'm interested in Plot #${selectedPlot.id} (${selectedPlot.sqft} sqft) in ${phase.name}. Contact: 044-4764-9464`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-success text-success-foreground py-2.5 rounded-lg font-semibold text-sm text-center hover:bg-success/90 transition-colors"
                  >
                    Enquire on WhatsApp
                  </a>
                  <a
                    href="tel:04447649464"
                    className="flex-1 bg-primary text-primary-foreground py-2.5 rounded-lg font-semibold text-sm text-center hover:bg-primary/90 transition-colors"
                  >
                    Call Now
                  </a>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default ProjectsSection;
