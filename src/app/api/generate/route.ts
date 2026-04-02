import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

function getClient() {
  if (!process.env.OPENAI_API_KEY) throw new Error("OPENAI_API_KEY not set");
  return new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: "https://api.deepseek.com/v1" });
}

export async function POST(req: NextRequest) {
  try {
    const { netWorth, assets, liabilities, goalType, targetDate, monthlyContribution } = await req.json();

    const prompt = `You are a certified financial planner. Generate a comprehensive financial goal planning and net worth tracking report based on the following inputs:

**Current Net Worth:** $${netWorth || "0"}
**Assets:** ${assets || "Not specified"}
**Liabilities:** ${liabilities || "Not specified"}
**Goal Type:** ${goalType || "Not specified"}
**Target Date:** ${targetDate || "Not specified"}
**Monthly Contribution:** $${monthlyContribution || "0"}

Please provide a detailed financial goal plan with the following sections:

1. **Net Worth Summary** — Current net worth breakdown by assets and liabilities
2. **Goal Timeline** — Detailed month-by-month or year-by-year roadmap to reach the goal
3. **Milestone Projections** — Key checkpoints along the way with projected net worth at each
4. **Savings Gap Analysis** — How much more is needed vs. current trajectory
5. **Net Worth Tracker Template** — A simple table to track assets and liabilities monthly
6. **Action Steps** — 7-10 specific actionable steps to accelerate goal achievement
7. **Investment Allocation Suggestions** — High-level asset allocation recommendations based on goal type and timeline
8. **Risk Considerations** — Key risks to the plan and how to mitigate them

Format as a professional financial planning document. Use markdown tables for projections. Be specific with dollar amounts and timelines.`;

    const client = getClient();
    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
      max_tokens: 3000,
    });

    const result = completion.choices[0]?.message?.content || "No response generated.";
    return NextResponse.json({ result });
  } catch (error: unknown) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Unknown error" }, { status: 500 });
  }
}
