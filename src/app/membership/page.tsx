import { Metadata } from "next";
import ServicesSection from "@/components/landing/ServicesSection";
import MembershipPlans from "@/components/landing/MembershipPlans";

export const metadata: Metadata = {
  title: "Membership Plans | Neeraj Fitness",
  description: "Choose from our flexible membership plans — Starter, Pro, or Elite. Get access to AI-powered fitness features, personal trainers, and premium gym facilities.",
};

export default function MembershipPage() {
  return (
    <div className="pt-20">
      <MembershipPlans />
      <ServicesSection />
    </div>
  );
}
