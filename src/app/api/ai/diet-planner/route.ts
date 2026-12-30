import { NextRequest, NextResponse } from "next/server";
import { getGeminiModel, FITNESS_SYSTEM_PROMPT } from "@/lib/gemini";

export async function POST(req: NextRequest) {
  try {
    const { goal, weight, height, age, dietaryPreferences, mealsPerDay } = await req.json();

    if (!goal || !weight || !height) {
      return NextResponse.json({ error: "Goal, weight, and height are required" }, { status: 400 });
    }

    const model = getGeminiModel();

    const prompt = `${FITNESS_SYSTEM_PROMPT}

Generate a detailed daily diet/meal plan with the following criteria:
- Goal: ${goal}
- Weight: ${weight} kg
- Height: ${height} cm  
- Age: ${age || 25}
- Dietary Preferences: ${dietaryPreferences || "No restrictions"}
- Meals per day: ${mealsPerDay || 4}

Respond in this exact JSON format (no markdown, just pure JSON):
{
  "title": "Plan name",
  "totalCalories": 2000,
  "macros": { "protein": 150, "carbs": 200, "fat": 60 },
  "meals": [
    {
      "name": "Breakfast",
      "time": "7:00 AM",
      "calories": 500,
      "foods": [
        { "name": "Food item", "portion": "100g", "calories": 200, "protein": 20, "carbs": 30, "fat": 5 }
      ]
    }
  ],
  "tips": ["tip1", "tip2"],
  "hydration": "Water recommendation"
}`;

    if (!model) {
      return NextResponse.json({
        plan: {
          title: `${goal} Diet Plan`,
          totalCalories: 2200,
          macros: { protein: 165, carbs: 220, fat: 73 },
          meals: [
            {
              name: "Breakfast",
              time: "7:00 AM",
              calories: 550,
              foods: [
                { name: "Oatmeal with banana", portion: "1 cup + 1 banana", calories: 300, protein: 8, carbs: 55, fat: 5 },
                { name: "Scrambled eggs", portion: "3 eggs", calories: 250, protein: 18, carbs: 2, fat: 18 },
              ],
            },
            {
              name: "Lunch",
              time: "12:30 PM",
              calories: 650,
              foods: [
                { name: "Grilled chicken breast", portion: "200g", calories: 330, protein: 62, carbs: 0, fat: 7 },
                { name: "Brown rice", portion: "1 cup cooked", calories: 220, protein: 5, carbs: 45, fat: 2 },
                { name: "Mixed salad", portion: "Large bowl", calories: 100, protein: 3, carbs: 15, fat: 4 },
              ],
            },
            {
              name: "Snack",
              time: "4:00 PM",
              calories: 350,
              foods: [
                { name: "Greek yogurt with nuts", portion: "200g + 30g", calories: 250, protein: 20, carbs: 15, fat: 12 },
                { name: "Apple", portion: "1 medium", calories: 100, protein: 0, carbs: 25, fat: 0 },
              ],
            },
            {
              name: "Dinner",
              time: "7:30 PM",
              calories: 650,
              foods: [
                { name: "Salmon fillet", portion: "180g", calories: 350, protein: 40, carbs: 0, fat: 20 },
                { name: "Sweet potato", portion: "200g", calories: 180, protein: 4, carbs: 41, fat: 0 },
                { name: "Steamed veggies", portion: "1 cup", calories: 120, protein: 5, carbs: 20, fat: 3 },
              ],
            },
          ],
          tips: [
            "Eat protein within 30 minutes of workout",
            "Prepare meals in advance for consistency",
          ],
          hydration: "Drink at least 3-4 liters of water daily",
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
      return NextResponse.json({ plan: { title: goal, totalCalories: 0, macros: {}, meals: [], tips: [text] } });
    }
  } catch (error) {
    console.error("Diet planner error:", error);
    return NextResponse.json({ error: "AI service error" }, { status: 500 });
  }
}
