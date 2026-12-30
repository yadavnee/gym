"use client";

import { Dumbbell, Globe, ExternalLink, Link2, Mail, Phone, MapPin } from "lucide-react";
import Link from "next/link";

const footerLinks = {
  "Quick Links": [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Membership", href: "#plans" },
  ],
  Programs: [
    { name: "Strength Training", href: "#services" },
    { name: "HIIT Programs", href: "#services" },
    { name: "Yoga & Recovery", href: "#services" },
    { name: "Nutrition Coaching", href: "#services" },
  ],
  Company: [
    { name: "Our Trainers", href: "#trainers" },
    { name: "Transformations", href: "#transformations" },
    { name: "AI Features", href: "#ai-features" },
    { name: "Contact Us", href: "#contact" },
  ],
};

export default function Footer() {
  return (
    <footer className="relative border-t border-[var(--border-glass)]" style={{ background: "var(--bg-secondary)" }}>
      {/* Gradient top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--neon-cyan)] to-transparent" />

      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-5">
              <Dumbbell className="w-7 h-7 text-[var(--neon-cyan)]" />
              <span
                className="text-lg font-bold tracking-tight"
                style={{ fontFamily: "Outfit, sans-serif" }}
              >
                <span className="text-[var(--neon-cyan)]">NEERAJ</span>
                <span className="text-[var(--text-primary)]"> FITNESS</span>
              </span>
            </Link>
            <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-6 max-w-sm">
              Fitness and training platform built by Neeraj Yadav with Gemini workout planning, nutrition calculators, transformation showcases, and member dashboards.
            </p>
            <div className="flex gap-3">
              {[
                { Icon: Globe, href: "https://github.com/yadavnee/gym", label: "GitHub Repository" },
                { Icon: ExternalLink, href: "https://www.linkedin.com/in/neeraj-yadav-a53a84458/", label: "LinkedIn Profile" },
                { Icon: Link2, href: "mailto:neerajjyadavv11@gmail.com", label: "Email Developer" },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 rounded-full bg-[var(--bg-glass)] border border-[var(--border-glass)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--neon-cyan)] hover:border-[rgba(0,240,255,0.3)] hover:shadow-[0_0_15px_rgba(0,240,255,0.2)] transition-all duration-300"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold text-[var(--text-primary)] mb-4 text-sm uppercase tracking-wider">
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-sm text-[var(--text-secondary)] hover:text-[var(--neon-cyan)] transition-colors duration-200"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Info */}
        <div className="mt-12 pt-8 border-t border-[var(--border-glass)] flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-wrap items-center gap-6 text-sm text-[var(--text-secondary)]">
            <span className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[var(--neon-cyan)]" />
              neerajjyadavv11@gmail.com
            </span>
            <span className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[var(--neon-cyan)]" />
              +91 84460 64681
            </span>
            <span className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[var(--neon-cyan)]" />
              Mumbai, Maharashtra, India
            </span>
          </div>
          <p className="text-xs text-[var(--text-muted)]">
            © {new Date().getFullYear()} Neeraj Fitness · Built by Neeraj Yadav (B.Sc. Computer Science, Mumbai).
          </p>
        </div>
      </div>
    </footer>
  );
}
