"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, MapPin, Phone, Mail, Clock, User, ArrowRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import NeonButton from "@/components/ui/NeonButton";

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus("sent");
        setForm({ name: "", email: "", phone: "", message: "" });
        setTimeout(() => setStatus("idle"), 3000);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const contactInfo = [
    { icon: MapPin, label: "Visit Us", value: "Mumbai, Maharashtra, India" },
    { icon: Phone, label: "Call Us", value: "+91 84460 64681" },
    { icon: Mail, label: "Email Us", value: "neerajjyadavv11@gmail.com" },
    { icon: Clock, label: "Hours", value: "Mon-Sat: 5AM - 11PM | Sun: 7AM - 9PM" },
  ];

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[var(--neon-cyan)] rounded-full opacity-[0.03] blur-[150px]" />

      <div className="container-custom">
        <SectionHeading subtitle="Get in Touch" title="Contact Us" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3
              className="text-2xl font-bold text-[var(--text-primary)] mb-6"
              style={{ fontFamily: "Outfit, sans-serif" }}
            >
              Let&apos;s Start Your
              <span className="gradient-text"> Fitness Journey</span>
            </h3>
            <p className="text-[var(--text-secondary)] leading-relaxed mb-8">
              Have questions about our programs, membership, or AI features? 
              We&apos;d love to hear from you. Drop us a message and our team will 
              get back to you within 24 hours.
            </p>

            <div className="space-y-5">
              {contactInfo.map((item) => (
                <div key={item.label} className="flex items-start gap-4 group">
                  <div className="flex-shrink-0 w-11 h-11 rounded-lg bg-[var(--bg-glass)] border border-[var(--border-glass)] flex items-center justify-center group-hover:border-[rgba(0,240,255,0.3)] transition-all duration-300">
                    <item.icon className="w-5 h-5 text-[var(--neon-cyan)]" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[var(--text-primary)]">{item.label}</p>
                    <p className="text-sm text-[var(--text-secondary)]">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="glass-card p-8 sm:p-10 border-t border-[var(--border-glow)]">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { name: "name", label: "Full Name", type: "text", placeholder: "Neeraj Yadav", icon: User, width: "col-span-1" },
                  { name: "email", label: "Email Address", type: "email", placeholder: "neerajjyadavv11@gmail.com", icon: Mail, width: "col-span-1" },
                  { name: "phone", label: "Phone Number", type: "tel", placeholder: "+91 84460 64681", icon: Phone, width: "col-span-1 md:col-span-2" },
                ].map((field) => (
                  <div key={field.name} className={field.width}>
                    <label className="block text-xs uppercase tracking-widest font-semibold text-[var(--text-secondary)] mb-2.5">
                      {field.label}
                    </label>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <field.icon className="w-5 h-5 text-[var(--text-muted)] group-focus-within:text-[var(--neon-cyan)] transition-colors duration-300" />
                      </div>
                      <input
                        type={field.type}
                        placeholder={field.placeholder}
                        required
                        value={form[field.name as keyof typeof form]}
                        onChange={(e) => setForm((p) => ({ ...p, [field.name]: e.target.value }))}
                        className="w-full pl-[52px] pr-4 py-4 rounded-xl bg-black/30 border border-[var(--border-glass)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/60 focus:outline-none focus:border-[var(--neon-cyan)] transition-all duration-300 text-sm shadow-inner"
                      />
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-8">
                <label className="block text-xs uppercase tracking-widest font-semibold text-[var(--text-secondary)] mb-2.5">
                  Message
                </label>
                <div className="relative group">
                  <textarea
                    rows={5}
                    placeholder="Tell us about your fitness goals..."
                    required
                    value={form.message}
                    onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                    className="w-full px-5 py-4 rounded-xl bg-black/30 border border-[var(--border-glass)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/60 focus:outline-none focus:border-[var(--neon-cyan)] transition-all duration-300 text-sm resize-none shadow-inner"
                  />
                </div>
              </div>

              <div className="mt-8">
                <motion.button
                  type="submit"
                  disabled={status === "sending"}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  className="relative w-full rounded-xl overflow-hidden group border border-[var(--neon-cyan)]/30 bg-[var(--bg-primary)] p-[1px] hover:border-[var(--neon-cyan)] transition-colors duration-300"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-[var(--neon-cyan)] to-[var(--neon-purple)] opacity-10 group-hover:opacity-30 transition-opacity duration-300" />
                  <div className="relative bg-[var(--bg-secondary)] px-6 py-4 rounded-xl flex items-center justify-center gap-3 w-full">
                    <span 
                      className="font-bold text-[var(--text-primary)] tracking-wide group-hover:text-white transition-colors duration-300 uppercase text-sm" 
                    >
                      {status === "sending" ? "Sending..." : status === "sent" ? "Message Sent! ✓" : "Send Inquiry"}
                    </span>
                    {(status === "idle" || status === "error") && (
                      <ArrowRight className="w-5 h-5 text-[var(--neon-cyan)] transform group-hover:translate-x-1.5 transition-all duration-300" />
                    )}
                  </div>
                </motion.button>
              </div>

              {status === "error" && (
                <p className="mt-4 text-xs font-semibold text-[var(--neon-pink)] text-center tracking-wide">
                  ERROR. PLEASE TRY AGAIN.
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
