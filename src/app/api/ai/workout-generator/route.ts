import { NextRequest, NextResponse } from "next/server";
import { getGeminiModel, FITNESS_SYSTEM_PROMPT } from "@/lib/gemini";

export async function POST(req: NextRequest) {
  try {
    const { goal, fitnessLevel, duration, equipment, daysPerWeek } = await req.json();

    if (!goal || !fitnessLevel) {
      return NextResponse.json({ error: "Goal and fitness level are required" }, { status: 400 });
    }

    const model = getGeminiModel();

    const prompt = `${FITNESS_SYSTEM_PROMPT}

Generate a detailed workout plan with the following criteria:
- Goal: ${goal}
- Fitness Level: ${fitnessLevel}
- Duration per session: ${duration || 45} minutes
- Available Equipment: ${equipment || "Full gym"}
- Days per week: ${daysPerWeek || 5}

Respond in this exact JSON format (no markdown, just pure JSON):
{
  "title": "Plan name",
  "description": "Brief plan overview",
  "schedule": [
    {
      "day": "Day 1 - Focus Area",
      "exercises": [
        {
          "name": "Exercise Name",
          "sets": 3,
          "reps": "8-12",
          "rest": "60s",
          "notes": "Form tips"
        }
      ]
    }
  ],
  "tips": ["tip1", "tip2", "tip3"]
}`;

    if (!model) {
      return NextResponse.json({
        plan: {
          title: `${goal} Workout Plan`,
          description: `A ${fitnessLevel} level program designed for ${goal.toLowerCase()}.`,
          schedule: [
            {
              day: "Day 1 - Upper Body",
              exercises: [
                { name: "Bench Press", sets: 4, reps: "8-10", rest: "90s", notes: "Control the negative" },
                { name: "Dumbbell Rows", sets: 3, reps: "10-12", rest: "60s", notes: "Squeeze at the top" },
                { name: "Shoulder Press", sets: 3, reps: "8-10", rest: "60s", notes: "Don't lock out elbows" },
                { name: "Bicep Curls", sets: 3, reps: "12-15", rest: "45s", notes: "Slow and controlled" },
              ],
            },
            {
              day: "Day 2 - Lower Body",
              exercises: [
                { name: "Squats", sets: 4, reps: "8-10", rest: "120s", notes: "Go below parallel" },
                { name: "Romanian Deadlift", sets: 3, reps: "10-12", rest: "90s", notes: "Hinge at the hips" },
                { name: "Leg Press", sets: 3, reps: "12-15", rest: "60s", notes: "Full range of motion" },
                { name: "Calf Raises", sets: 4, reps: "15-20", rest: "45s", notes: "Pause at the top" },
              ],
            },
          ],
          tips: [
            "Stay hydrated — drink at least 3L of water daily",
            "Get 7-8 hours of sleep for optimal recovery",
            "Progressive overload: increase weight by 2.5% weekly",
          ],
        },
      });
    }

    const result = await model.generateContent(prompt);
    const text = result.response.text();

    try {
      const cleaned = text.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
      const plan = JSON.parse(cleaned);
      return NextResponse.json({ plan });
    } catch {
      return NextResponse.json({ plan: { title: goal, description: text, schedule: [], tips: [] } });
    }
  } catch (error) {
    console.error("Workout generator error:", error);
    return NextResponse.json({ error: "AI service error" }, { status: 500 });
  }
}
