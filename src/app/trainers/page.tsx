import { Metadata } from "next";
import TrainersSection from "@/components/landing/TrainersSection";

export const metadata: Metadata = {
  title: "Our Trainers | Neeraj Fitness",
  description: "Meet our world-class certified trainers. Experts in strength, HIIT, yoga, and more — dedicated to transforming your fitness journey.",
};

export default function TrainersPage() {
  return (
    <div className="pt-20">
      <TrainersSection />
    </div>
  );
}
