"use client";

import { motion } from "framer-motion";
import { Check, X, Crown } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import NeonButton from "@/components/ui/NeonButton";
import { plans } from "@/data/plans";

export default function MembershipPlans() {
  return (
    <section id="plans" className="section-padding relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[var(--neon-purple)] rounded-full opacity-[0.04] blur-[200px]" />

      <div className="container-custom">
        <SectionHeading
          subtitle="Membership"
          title="Choose Your Plan"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto pt-6">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className={`relative glass-card p-7 flex flex-col ${
                plan.popular
                  ? "border-[var(--neon-purple)] shadow-[0_0_40px_rgba(168,85,247,0.2)] scale-[1.02]"
                  : ""
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-[var(--neon-purple)] to-[var(--neon-pink)] text-white text-xs font-bold">
                  <Crown className="w-3 h-3" />
                  Most Popular
                </div>
              )}

              {/* Plan Header */}
              <div className="text-center mb-6 pt-2">
                <h3
                  className="text-xl font-bold text-[var(--text-primary)] mb-2"
                  style={{ fontFamily: "Outfit, sans-serif" }}
                >
                  {plan.name}
                </h3>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-sm text-[var(--text-muted)]">₹</span>
                  <span
                    className="text-4xl font-bold"
                    style={{ color: plan.color, fontFamily: "Outfit, sans-serif" }}
                  >
                    {plan.price.toLocaleString()}
                  </span>
                  <span className="text-sm text-[var(--text-muted)]">{plan.period}</span>
                </div>
                <p className="text-xs text-[var(--text-muted)] mt-2">{plan.description}</p>
              </div>

              {/* Divider */}
              <div className="h-px w-full bg-[var(--border-glass)] mb-6" />

              {/* Features */}
              <ul className="space-y-3 flex-1 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature.text} className="flex items-center gap-3">
                    {feature.included ? (
                      <div
                        className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center"
                        style={{ background: `${plan.color}20` }}
                      >
                        <Check className="w-3 h-3" style={{ color: plan.color }} />
                      </div>
                    ) : (
                      <div className="flex-shrink-0 w-5 h-5 rounded-full bg-[var(--bg-glass)] flex items-center justify-center">
                        <X className="w-3 h-3 text-[var(--text-muted)]" />
                      </div>
                    )}
                    <span
                      className={`text-sm ${
                        feature.included
                          ? "text-[var(--text-primary)]"
                          : "text-[var(--text-muted)] line-through"
                      }`}
                    >
                      {feature.text}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <NeonButton
                variant={plan.popular ? "primary" : "outline"}
                className="w-full"
              >
                Get Started
              </NeonButton>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
