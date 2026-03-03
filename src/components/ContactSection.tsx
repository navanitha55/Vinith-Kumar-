import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, CheckCircle, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycby6ihmeIGUSXt9CGod-Gm1Hh3lFsj2OJd2U5BE3qXkN-G8F3-Tc2fd5IWSEucd8-HZb/exec";

const ContactSection = () => {
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    number: "",
    reference: "",
    location: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.number.trim()) e.number = "Number is required";
    else if (!/^\d{7,15}$/.test(form.number.trim())) e.number = "Enter a valid number";
    if (!form.reference.trim()) e.reference = "Reference is required";
    if (!form.location.trim()) e.location = "Location is required";
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      e.email = "Enter a valid email";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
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
          number: form.number.trim(),
          reference: form.reference.trim(),
          location: form.location.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
        }),
      });
      setSubmitted(true);
      setForm({ name: "", number: "", reference: "", location: "", email: "", message: "" });
      toast({ title: "Enquiry Sent!", description: "We'll get back to you soon." });
      setTimeout(() => setSubmitted(false), 4000);
    } catch {
      toast({ title: "Error", description: "Something went wrong. Please try again.", variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring";

  return (
    <section id="contact" className="section-padding bg-background">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-sm font-semibold tracking-widest uppercase text-primary">Get In Touch</span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold mt-2 mb-4">Contact Us</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Ready to invest in your future? Schedule a site visit today.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="font-heading font-bold text-xl mb-6 text-gradient">Sathya Elite Properties</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Call Us</p>
                    <a href="tel:04447649464" className="font-semibold text-foreground hover:text-primary transition-colors">
                      044 4764 9464
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email Us</p>
                    <a href="mailto:sathyapropertiesmart@gmail.com" className="font-semibold text-foreground hover:text-primary transition-colors">
                      sathyapropertiesmart@gmail.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Visit Us</p>
                    <p className="font-semibold text-foreground">Thakkolam, Tamil Nadu</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <form onSubmit={handleSubmit} className="bg-card border border-border rounded-xl p-6 space-y-4">
              {submitted && (
                <div className="flex items-center gap-2 bg-success/10 text-success p-3 rounded-lg text-sm font-medium">
                  <CheckCircle className="w-5 h-5" />
                  Enquiry submitted successfully!
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-1 block">
                    Name <span className="text-destructive">*</span>
                  </label>
                  <input type="text" placeholder="Your name" value={form.name} onChange={(e) => handleChange("name", e.target.value)} className={inputClass} />
                  {errors.name && <p className="text-xs text-destructive mt-1">{errors.name}</p>}
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1 block">
                    Number <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="tel"
                    inputMode="numeric"
                    placeholder="Your phone number"
                    value={form.number}
                    onChange={(e) => handleChange("number", e.target.value.replace(/\D/g, ""))}
                    className={inputClass}
                  />
                  {errors.number && <p className="text-xs text-destructive mt-1">{errors.number}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-1 block">
                    Reference <span className="text-destructive">*</span>
                  </label>
                  <input type="text" placeholder="How did you hear about us?" value={form.reference} onChange={(e) => handleChange("reference", e.target.value)} className={inputClass} />
                  {errors.reference && <p className="text-xs text-destructive mt-1">{errors.reference}</p>}
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1 block">
                    Location <span className="text-destructive">*</span>
                  </label>
                  <input type="text" placeholder="Your location" value={form.location} onChange={(e) => handleChange("location", e.target.value)} className={inputClass} />
                  {errors.location && <p className="text-xs text-destructive mt-1">{errors.location}</p>}
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-foreground mb-1 block">Email</label>
                <input type="email" placeholder="Your email (optional)" value={form.email} onChange={(e) => handleChange("email", e.target.value)} className={inputClass} />
                {errors.email && <p className="text-xs text-destructive mt-1">{errors.email}</p>}
              </div>

              <div>
                <label className="text-sm font-medium text-foreground mb-1 block">Message</label>
                <textarea
                  rows={4}
                  placeholder="I'm interested in..."
                  value={form.message}
                  onChange={(e) => handleChange("message", e.target.value)}
                  className={`${inputClass} resize-none`}
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Sending...
                  </>
                ) : (
                  "Send Enquiry"
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
