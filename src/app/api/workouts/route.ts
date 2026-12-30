import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Workout from "@/models/Workout";
import { getAuthUser } from "@/lib/auth";

export async function GET(req: NextRequest) {
  try {
    await dbConnect();
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");
    const difficulty = searchParams.get("difficulty");

    const filter: Record<string, string> = {};
    if (category) filter.category = category;
    if (difficulty) filter.difficulty = difficulty;

    const workouts = await Workout.find(filter).sort({ createdAt: -1 }).limit(50);
    return NextResponse.json({ workouts });
  } catch (error) {
    console.error("Workouts GET error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const authUser = await getAuthUser();
    if (!authUser || authUser.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();
    const data = await req.json();
    const workout = await Workout.create({ ...data, createdBy: authUser.id });
    return NextResponse.json({ workout }, { status: 201 });
  } catch (error) {
    console.error("Workouts POST error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
