import HeroSection from "@/components/landing/HeroSection";
import AboutSection from "@/components/landing/AboutSection";
import ServicesSection from "@/components/landing/ServicesSection";
import TrainersSection from "@/components/landing/TrainersSection";
import MembershipPlans from "@/components/landing/MembershipPlans";
import TransformationsSection from "@/components/landing/TransformationsSection";
import TestimonialsSection from "@/components/landing/TestimonialsSection";
import AIFeaturesSection from "@/components/landing/AIFeaturesSection";
import ContactSection from "@/components/landing/ContactSection";
import AIChatbot from "@/components/ai/AIChatbot";

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <TrainersSection />
      <MembershipPlans />
      <TransformationsSection />
      <TestimonialsSection />
      <AIFeaturesSection />
      <ContactSection />
      <AIChatbot />
    </>
  );
}
