import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, CheckCircle, Gift, Shield, MapPin } from "lucide-react";

const SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycby6ihmeIGUSXt9CGod-Gm1Hh3lFsj2OJd2U5BE3qXkN-G8F3-Tc2fd5IWSEucd8-HZb/exec";

const EnquiryPopup = () => {
  const [show, setShow] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", location: "", plotSize: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const alreadySubmitted = sessionStorage.getItem("enquiry_popup_submitted");
    if (alreadySubmitted) {
      setSubmitted(true);
      return;
    }
    const timer = setTimeout(() => setShow(true), 15000);
    return () => clearTimeout(timer);
  }, []);

  if (submitted || !show) return null;

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Required";
    if (!form.phone.trim() || !/^\d{10,15}$/.test(form.phone.trim())) e.phone = "Valid phone required";
    if (!form.location.trim()) e.location = "Required";
    if (!form.plotSize.trim()) e.plotSize = "Required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      await fetch(SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          number: form.phone.trim(),
          location: form.location.trim(),
          reference: `Popup - Interested in ${form.plotSize.trim()}`,
          email: "",
          message: `Interested plot size: ${form.plotSize.trim()}`,
        }),
      });
      sessionStorage.setItem("enquiry_popup_submitted", "true");
      setSubmitted(true);
      setShow(false);
    } catch {
      // silent fail
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "w-full px-3 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring";

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4"
        style={{ backgroundColor: "hsl(var(--foreground) / 0.7)" }}
      >
        <motion.div
          initial={{ scale: 0.8, y: 50, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          transition={{ type: "spring", duration: 0.6 }}
          className="bg-card border border-border rounded-2xl shadow-2xl max-w-3xl w-full overflow-hidden"
        >
          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Left - Company Info */}
            <div className="bg-gradient-to-br from-primary to-primary/80 p-8 text-primary-foreground flex flex-col justify-center">
              <h3 className="font-heading font-bold text-2xl mb-4">Angel New Aero City</h3>
              <p className="text-primary-foreground/80 text-sm mb-6">Premium DTCP & RERA Approved Gated Community Plots at Thakkolam</p>
              
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Gift className="w-5 h-5 text-secondary" />
                  <span className="text-sm">🎁 Online Booking Special Offer</span>
                </div>
                <div className="flex items-center gap-3">
                  <Shield className="w-5 h-5 text-secondary" />
                  <span className="text-sm">100% Legal & Clear Title</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-secondary" />
                  <span className="text-sm">15 min from Parandur Airport</span>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-primary-foreground/20">
                <p className="text-xs text-primary-foreground/60">📞 044 4764 9464</p>
                <p className="text-xs text-primary-foreground/60">DTCP No: 42/2024</p>
              </div>
            </div>

            {/* Right - Form */}
            <div className="p-8">
              <h3 className="font-heading font-bold text-xl mb-1">Get Exclusive Offer!</h3>
              <p className="text-sm text-muted-foreground mb-5">Fill to unlock website & receive special pricing</p>

              <form onSubmit={handleSubmit} className="space-y-3">
                <div>
                  <input type="text" placeholder="Your Name *" value={form.name} onChange={(e) => setForm(f => ({ ...f, name: e.target.value }))} className={inputClass} />
                  {errors.name && <p className="text-xs text-destructive mt-0.5">{errors.name}</p>}
                </div>
                <div>
                  <input type="tel" inputMode="numeric" placeholder="Phone Number *" value={form.phone} onChange={(e) => setForm(f => ({ ...f, phone: e.target.value.replace(/\D/g, "") }))} className={inputClass} />
                  {errors.phone && <p className="text-xs text-destructive mt-0.5">{errors.phone}</p>}
                </div>
                <div>
                  <input type="text" placeholder="Your Location *" value={form.location} onChange={(e) => setForm(f => ({ ...f, location: e.target.value }))} className={inputClass} />
                  {errors.location && <p className="text-xs text-destructive mt-0.5">{errors.location}</p>}
                </div>
                <div>
                  <select value={form.plotSize} onChange={(e) => setForm(f => ({ ...f, plotSize: e.target.value }))} className={inputClass}>
                    <option value="">Interested Plot Size *</option>
                    <option value="600-800 sqft">600 - 800 sq.ft</option>
                    <option value="800-1000 sqft">800 - 1,000 sq.ft</option>
                    <option value="1000-1200 sqft">1,000 - 1,200 sq.ft</option>
                    <option value="1200-1500 sqft">1,200 - 1,500 sq.ft</option>
                    <option value="1500+ sqft">1,500+ sq.ft</option>
                  </select>
                  {errors.plotSize && <p className="text-xs text-destructive mt-0.5">{errors.plotSize}</p>}
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
                >
                  {submitting ? <><Loader2 className="w-4 h-4 animate-spin" /> Submitting...</> : "Submit & Unlock Website"}
                </button>
              </form>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default EnquiryPopup;
