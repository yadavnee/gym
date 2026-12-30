import mongoose, { Schema, Document, Model } from "mongoose";

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  role: "user" | "admin";
  profile: {
    age?: number;
    weight?: number;
    height?: number;
    goal?: string;
    avatar?: string;
  };
  progress: Array<{
    date: Date;
    weight: number;
    bodyFat?: number;
    workoutsCompleted: number;
  }>;
  createdAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, minlength: 6 },
    role: { type: String, enum: ["user", "admin"], default: "user" },
    profile: {
      age: Number,
      weight: Number,
      height: Number,
      goal: String,
      avatar: String,
    },
    progress: [
      {
        date: { type: Date, default: Date.now },
        weight: Number,
        bodyFat: Number,
        workoutsCompleted: { type: Number, default: 0 },
      },
    ],
  },
  { timestamps: true }
);

const User: Model<IUser> = mongoose.models.User || mongoose.model<IUser>("User", UserSchema);
export default User;
