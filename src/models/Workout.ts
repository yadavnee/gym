import mongoose, { Schema, Document, Model } from "mongoose";

export interface IWorkout extends Document {
  title: string;
  category: "strength" | "cardio" | "flexibility" | "hiit";
  difficulty: "beginner" | "intermediate" | "advanced";
  duration: number;
  exercises: Array<{
    name: string;
    sets: number;
    reps: string;
    restTime: number;
  }>;
  description: string;
  createdBy: mongoose.Types.ObjectId;
  createdAt: Date;
}

const WorkoutSchema = new Schema<IWorkout>(
  {
    title: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ["strength", "cardio", "flexibility", "hiit"],
      required: true,
    },
    difficulty: {
      type: String,
      enum: ["beginner", "intermediate", "advanced"],
      required: true,
    },
    duration: { type: Number, required: true },
    exercises: [
      {
        name: { type: String, required: true },
        sets: { type: Number, required: true },
        reps: { type: String, required: true },
        restTime: { type: Number, default: 60 },
      },
    ],
    description: { type: String, default: "" },
    createdBy: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

const Workout: Model<IWorkout> =
  mongoose.models.Workout || mongoose.model<IWorkout>("Workout", WorkoutSchema);
export default Workout;
