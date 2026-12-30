import mongoose, { Schema, Document, Model } from "mongoose";

export interface IDietPlan extends Document {
  title: string;
  goal: "weight-loss" | "muscle-gain" | "maintenance";
  calories: number;
  meals: Array<{
    name: string;
    time: string;
    foods: Array<{
      name: string;
      portion: string;
      calories: number;
      protein: number;
      carbs: number;
      fat: number;
    }>;
  }>;
  description: string;
  createdBy: mongoose.Types.ObjectId;
  createdAt: Date;
}

const DietPlanSchema = new Schema<IDietPlan>(
  {
    title: { type: String, required: true, trim: true },
    goal: {
      type: String,
      enum: ["weight-loss", "muscle-gain", "maintenance"],
      required: true,
    },
    calories: { type: Number, required: true },
    meals: [
      {
        name: { type: String, required: true },
        time: { type: String, required: true },
        foods: [
          {
            name: { type: String, required: true },
            portion: String,
            calories: Number,
            protein: Number,
            carbs: Number,
            fat: Number,
          },
        ],
      },
    ],
    description: { type: String, default: "" },
    createdBy: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

const DietPlan: Model<IDietPlan> =
  mongoose.models.DietPlan || mongoose.model<IDietPlan>("DietPlan", DietPlanSchema);
export default DietPlan;
