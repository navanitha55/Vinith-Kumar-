import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Building2, X, IndianRupee, FileDown } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

type PlotStatus = "available" | "reserved" | "booked";

interface PlotData {
  id: number;
  status: PlotStatus;
  sqft: number;
  pricePerSqft: number;
  totalPrice: number;
  length: number;
  breadth: number;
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

/* ── Real plot data from brochure ── */
const phase1Plots: { id: number; sqft: number }[] = [
  { id: 1, sqft: 969 }, { id: 2, sqft: 1534 }, { id: 3, sqft: 1489 }, { id: 4, sqft: 1298 },
  { id: 5, sqft: 1297 }, { id: 6, sqft: 1356 }, { id: 7, sqft: 1430 }, { id: 8, sqft: 1068 },
  { id: 9, sqft: 800 }, { id: 10, sqft: 800 }, { id: 11, sqft: 800 }, { id: 12, sqft: 800 },
  { id: 13, sqft: 800 }, { id: 14, sqft: 800 }, { id: 15, sqft: 800 }, { id: 16, sqft: 800 },
  { id: 17, sqft: 800 }, { id: 18, sqft: 800 }, { id: 19, sqft: 800 }, { id: 20, sqft: 800 },
  { id: 21, sqft: 788 }, { id: 22, sqft: 800 }, { id: 23, sqft: 800 }, { id: 24, sqft: 788 },
  { id: 25, sqft: 800 }, { id: 26, sqft: 800 }, { id: 27, sqft: 800 }, { id: 28, sqft: 800 },
  { id: 29, sqft: 800 }, { id: 30, sqft: 800 }, { id: 31, sqft: 800 }, { id: 32, sqft: 800 },
  { id: 33, sqft: 800 }, { id: 34, sqft: 800 }, { id: 35, sqft: 800 }, { id: 36, sqft: 1220 },
  { id: 37, sqft: 1120 }, { id: 38, sqft: 800 }, { id: 39, sqft: 800 }, { id: 40, sqft: 800 },
  { id: 41, sqft: 800 }, { id: 42, sqft: 800 },
];

const phase2Plots: { id: number; sqft: number }[] = [
  { id: 1, sqft: 928 }, { id: 2, sqft: 800 }, { id: 3, sqft: 932 }, { id: 4, sqft: 860 },
  { id: 5, sqft: 1381 }, { id: 6, sqft: 1457 }, { id: 7, sqft: 994 }, { id: 8, sqft: 968 },
  { id: 9, sqft: 968 }, { id: 10, sqft: 767 }, { id: 14, sqft: 1092 }, { id: 16, sqft: 1165 },
  { id: 17, sqft: 1146 }, { id: 18, sqft: 1128 }, { id: 19, sqft: 1103 }, { id: 20, sqft: 1237 },
  { id: 21, sqft: 1040 }, { id: 22, sqft: 1009 }, { id: 23, sqft: 929 }, { id: 25, sqft: 1229 },
];

const phase3Plots: { id: number; sqft: number }[] = [
  { id: 1, sqft: 880 }, { id: 4, sqft: 1000 }, { id: 5, sqft: 1000 }, { id: 6, sqft: 994 },
  { id: 8, sqft: 1000 }, { id: 10, sqft: 1000 }, { id: 11, sqft: 1000 }, { id: 14, sqft: 1000 },
  { id: 37, sqft: 1150 }, { id: 42, sqft: 1150 },
];

interface PhaseConfig {
  name: string;
  rawPlots: { id: number; sqft: number }[];
  pricePerSqft: number;
  description: string;
  surveyNo: string;
}

const phaseConfigs: Record<string, PhaseConfig> = {
  "phase-1": {
    name: "Phase 1",
    rawPlots: phase1Plots,
    pricePerSqft: 1499,
    description: "S.No 7/1, Thakkolam Village — Premium plots with 30ft & 40ft roads",
    surveyNo: "7/1",
  },
  "phase-2": {
    name: "Phase 2",
    rawPlots: phase2Plots,
    pricePerSqft: 1499,
    description: "S.No 46/2F, Nagarikuppam Village — Exclusive gated community",
    surveyNo: "46/2F",
  },
  "phase-3": {
    name: "Phase 3",
    rawPlots: phase3Plots,
    pricePerSqft: 1499,
    description: "S.No 46/2, Nagarikuppam Village — Well-planned layout",
    surveyNo: "46/2",
  },
};

const buildPlots = (config: PhaseConfig): PlotData[] =>
  config.rawPlots.map((p) => {
    const length = Math.round(Math.sqrt(p.sqft * 1.25));
    const breadth = Math.round(p.sqft / length);
    return {
      id: p.id,
      status: "available" as PlotStatus,
      sqft: p.sqft,
      pricePerSqft: config.pricePerSqft,
      totalPrice: p.sqft * config.pricePerSqft,
      length,
      breadth,
    };
  });

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(price);

const ProjectPhasePage = () => {
  const { phaseId } = useParams<{ phaseId: string }>();
  const config = phaseConfigs[phaseId || "phase-1"];
  const [plots] = useState(() => buildPlots(config || phaseConfigs["phase-1"]));
  const [selectedPlot, setSelectedPlot] = useState<PlotData | null>(null);
  const [showQR, setShowQR] = useState(false);
  const [paymentDone, setPaymentDone] = useState(false);

  if (!config) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Phase not found</h1>
          <Link to="/projects" className="text-primary hover:underline">Back to Projects</Link>
        </div>
      </div>
    );
  }

  const counts = {
    available: plots.filter((p) => p.status === "available").length,
    reserved: plots.filter((p) => p.status === "reserved").length,
    booked: plots.filter((p) => p.status === "booked").length,
  };

  const rows: PlotData[][] = [];
  const plotsPerRow = [6, 8, 10, 12, 14];
  let idx = 0;
  for (const size of plotsPerRow) {
    if (idx >= plots.length) break;
    rows.push(plots.slice(idx, idx + size));
    idx += size;
  }
  while (idx < plots.length) {
    rows.push(plots.slice(idx, idx + 14));
    idx += 14;
  }

  const handleBookNow = () => setShowQR(true);

  const handlePaymentDone = () => {
    setPaymentDone(true);
    setTimeout(() => {
      setPaymentDone(false);
      setShowQR(false);
      setSelectedPlot(null);
    }, 4000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section className="relative pt-24 pb-16 bg-gradient-to-br from-primary/10 via-background to-secondary/5 overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
            <Link to="/projects" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-6 transition-colors">
              <ArrowLeft className="w-4 h-4" /> Back to Projects
            </Link>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                <Building2 className="w-7 h-7 text-primary" />
              </div>
              <div>
                <h1 className="text-3xl md:text-5xl font-heading font-bold">{config.name}</h1>
                <p className="text-muted-foreground mt-1">{config.description}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-4 mt-4">
              <span className="bg-card border border-border px-4 py-2 rounded-lg text-sm font-semibold">{plots.length} Plots</span>
              <span className="bg-primary/10 text-primary px-4 py-2 rounded-lg text-sm font-bold">₹{config.pricePerSqft}/sq.ft</span>
              <span className="bg-card border border-border px-4 py-2 rounded-lg text-sm font-semibold">Survey: {config.surveyNo}</span>
            </div>
            <div className="flex gap-3 mt-4">
              <a href="/Angel-New-Aero-City-Brochure.pdf" download className="inline-flex items-center gap-2 bg-secondary text-secondary-foreground px-4 py-2 rounded-lg text-sm font-semibold hover:bg-secondary/90 transition-colors">
                <FileDown className="w-4 h-4" /> Download Brochure
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Layout Image */}
      <section className="py-8 px-4">
        <div className="container mx-auto max-w-5xl">
          <div className="rounded-2xl overflow-hidden border border-border shadow-lg">
            <img src="/images/brochure-layout.jpg" alt={`${config.name} Layout`} className="w-full h-auto" loading="lazy" />
          </div>
        </div>
      </section>

      {/* Plot Grid */}
      <section className="section-padding">
        <div className="container mx-auto">
          <div className="flex justify-center gap-6 mb-8">
            {(["available", "reserved", "booked"] as PlotStatus[]).map((status) => (
              <div key={status} className="flex items-center gap-2">
                <div className={`w-4 h-4 rounded ${statusColors[status].split(" ")[0]}`} />
                <span className="text-sm text-muted-foreground">{statusLabels[status]} ({counts[status]})</span>
              </div>
            ))}
          </div>

          <div className="max-w-5xl mx-auto flex flex-col items-center gap-3">
            <div className="w-48 py-2 bg-primary/10 border-2 border-primary/30 rounded-t-full text-center text-sm font-semibold text-primary mb-2">
              🏗️ Site Entrance
            </div>
            {rows.map((row, rowIdx) => (
              <motion.div key={rowIdx} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: rowIdx * 0.05 }}
                className="flex justify-center gap-1.5 md:gap-2" style={{ transform: `scale(${1 - rowIdx * 0.02})` }}>
                {row.map((plot) => (
                  <motion.button key={plot.id} whileHover={{ scale: 1.2, zIndex: 10 }} whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedPlot(plot)}
                    className={`${statusColors[plot.status]} rounded-md flex items-center justify-center font-mono font-bold text-xs w-8 h-8 md:w-10 md:h-10 cursor-pointer transition-colors shadow-sm`}
                    title={`Plot ${plot.id} - ${plot.sqft} sqft`}>
                    {plot.id}
                  </motion.button>
                ))}
              </motion.div>
            ))}
          </div>

          {/* Online Booking Offer */}
          <div className="max-w-md mx-auto mt-10 bg-gradient-to-r from-primary/10 to-secondary/10 border border-border rounded-2xl p-6 text-center">
            <p className="text-lg font-heading font-bold mb-1">🎁 Online Booking Offer Available!</p>
            <p className="text-sm text-muted-foreground">Book your plot online and get exclusive discounts.</p>
          </div>
        </div>
      </section>

      {/* Plot Detail Popup */}
      <AnimatePresence>
        {selectedPlot && !showQR && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ backgroundColor: "hsl(var(--foreground) / 0.5)" }}
            onClick={() => setSelectedPlot(null)}>
            <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()} className="bg-card border border-border rounded-2xl p-6 shadow-2xl max-w-sm w-full relative">
              <button onClick={() => setSelectedPlot(null)} className="absolute top-3 right-3 text-muted-foreground hover:text-foreground">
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
                {[
                  { label: "Length", value: `${selectedPlot.length} ft` },
                  { label: "Breadth", value: `${selectedPlot.breadth} ft` },
                  { label: "Total Area", value: `${selectedPlot.sqft} sq.ft` },
                  { label: "Price/sq.ft", value: `₹${selectedPlot.pricePerSqft}` },
                ].map((row) => (
                  <div key={row.label} className="flex justify-between items-center border-b border-border pb-2">
                    <span className="text-sm text-muted-foreground">{row.label}</span>
                    <span className="font-mono font-bold text-foreground">{row.value}</span>
                  </div>
                ))}
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground font-semibold">Total Price</span>
                  <span className="font-mono font-bold text-lg text-primary">{formatPrice(selectedPlot.totalPrice)}</span>
                </div>
              </div>

              <div className="mt-4 flex gap-2">
                <button onClick={handleBookNow}
                  className="flex-1 bg-primary text-primary-foreground py-2.5 rounded-lg font-semibold text-sm text-center hover:bg-primary/90 transition-colors flex items-center justify-center gap-1">
                  <IndianRupee className="w-4 h-4" /> Book Now
                </button>
                <a href={`https://wa.me/919345298561?text=${encodeURIComponent(`Hi, I'm interested in Plot #${selectedPlot.id} (${selectedPlot.sqft} sqft, ${formatPrice(selectedPlot.totalPrice)}) in ${config.name}.`)}`}
                  target="_blank" rel="noopener noreferrer"
                  className="flex-1 bg-success text-success-foreground py-2.5 rounded-lg font-semibold text-sm text-center hover:bg-success/90 transition-colors">
                  WhatsApp
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* GPay QR Popup */}
      <AnimatePresence>
        {showQR && selectedPlot && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ backgroundColor: "hsl(var(--foreground) / 0.5)" }}
            onClick={() => { setShowQR(false); setPaymentDone(false); }}>
            <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()} className="bg-card border border-border rounded-2xl p-6 shadow-2xl max-w-md w-full relative">
              <button onClick={() => { setShowQR(false); setPaymentDone(false); }} className="absolute top-3 right-3 text-muted-foreground hover:text-foreground">
                <X className="w-5 h-5" />
              </button>

              {paymentDone ? (
                <div className="text-center py-8">
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-4">
                    <svg className="w-10 h-10 text-success" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                  </motion.div>
                  <h3 className="font-heading font-bold text-xl mb-2">Payment Received!</h3>
                  <p className="text-muted-foreground text-sm">Booking confirmed for Plot #{selectedPlot.id}</p>
                  <p className="text-primary font-semibold mt-2">Our Team Will Contact You Shortly</p>
                </div>
              ) : (
                <>
                  <h3 className="font-heading font-bold text-xl mb-2 text-center">Scan & Pay</h3>
                  <p className="text-sm text-center text-muted-foreground mb-4">Plot #{selectedPlot.id} — Advance: {formatPrice(Math.round(selectedPlot.totalPrice * 0.1))}</p>
                  
                  <div className="bg-muted/30 rounded-xl p-4 flex justify-center mb-4">
                    <img src="/images/gpay-qr.jpeg" alt="GPay QR Code - Sathya Elite Properties" className="w-64 h-auto rounded-lg" />
                  </div>

                  <p className="text-xs text-muted-foreground text-center mb-4">
                    Scan with GPay / PhonePe / Paytm or any UPI app
                  </p>

                  <button onClick={handlePaymentDone}
                    className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors">
                    I've Made the Payment
                  </button>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
};

export default ProjectPhasePage;
