"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { services } from "@/data/services";

export default function ServicesSection() {
  return (
    <section id="services" className="section-padding relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[var(--neon-cyan)] rounded-full opacity-[0.03] blur-[150px]" />

      <div className="container-custom">
        <SectionHeading
          subtitle="Our Programs"
          title="Elite Training Services"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <GlassCard
              key={service.title}
              delay={index * 0.1}
              glowColor={`${service.color}44`}
              className="group"
            >
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110"
                style={{
                  background: `${service.color}15`,
                  border: `1px solid ${service.color}30`,
                }}
              >
                <service.icon
                  className="w-7 h-7 transition-colors duration-300"
                  style={{ color: service.color }}
                />
              </div>
              <h3
                className="text-lg font-bold text-[var(--text-primary)] mb-3"
                style={{ fontFamily: "Outfit, sans-serif" }}
              >
                {service.title}
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {service.description}
              </p>
              <div
                className="mt-4 h-0.5 w-0 rounded-full transition-all duration-500 group-hover:w-full"
                style={{ background: `linear-gradient(90deg, ${service.color}, transparent)` }}
              />
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
