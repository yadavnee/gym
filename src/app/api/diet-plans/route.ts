import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import DietPlan from "@/models/DietPlan";
import { getAuthUser } from "@/lib/auth";

export async function GET(req: NextRequest) {
  try {
    await dbConnect();
    const { searchParams } = new URL(req.url);
    const goal = searchParams.get("goal");

    const filter: Record<string, string> = {};
    if (goal) filter.goal = goal;

    const plans = await DietPlan.find(filter).sort({ createdAt: -1 }).limit(50);
    return NextResponse.json({ plans });
  } catch (error) {
    console.error("Diet plans GET error:", error);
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
    const plan = await DietPlan.create({ ...data, createdBy: authUser.id });
    return NextResponse.json({ plan }, { status: 201 });
  } catch (error) {
    console.error("Diet plans POST error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
