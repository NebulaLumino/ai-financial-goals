"use client";
import { useState } from "react";

const GOAL_TYPES = ["Emergency Fund", "Home Purchase", "Retirement", "Education / Tuition", "Wedding", "Business Startup", "Investment Portfolio", "Debt Payoff", "Other"];
const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];

function getYears() {
  const y = new Date().getFullYear();
  return Array.from({ length: 10 }, (_, i) => String(y + i));
}

export default function FinancialGoalsPage() {
  const [netWorth, setNetWorth] = useState("");
  const [assets, setAssets] = useState("");
  const [liabilities, setLiabilities] = useState("");
  const [goalType, setGoalType] = useState("");
  const [targetYear, setTargetYear] = useState(String(new Date().getFullYear() + 3));
  const [targetMonth, setTargetMonth] = useState(MONTHS[new Date().getMonth()]);
  const [monthlyContribution, setMonthlyContribution] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ netWorth, assets, liabilities, goalType, targetDate: `${targetMonth} ${targetYear}`, monthlyContribution }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setResult(data.result);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="border-b border-amber-500/20 bg-black/20">
        <div className="max-w-5xl mx-auto px-6 py-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-amber-600 flex items-center justify-center text-xl">🎯</div>
            <h1 className="text-3xl font-bold tracking-tight">AI Financial Goal Planner</h1>
          </div>
          <p className="text-gray-400 text-sm">Generate a goal timeline, milestone projections, net worth tracker, and actionable steps to reach your financial goals.</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <form onSubmit={handleSubmit} className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6 space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Current Net Worth ($)</label>
              <input type="number" value={netWorth} onChange={(e) => setNetWorth(e.target.value)} placeholder="e.g. 50000" className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Assets ($)</label>
              <textarea value={assets} onChange={(e) => setAssets(e.target.value)} placeholder="Checking: $5,000&#10;Savings: $10,000&#10;401k: $35,000" rows={3} className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm resize-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Liabilities ($)</label>
              <textarea value={liabilities} onChange={(e) => setLiabilities(e.target.value)} placeholder="Credit card: $3,000&#10;Student loans: $20,000" rows={3} className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm resize-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Financial Goal</label>
              <select value={goalType} onChange={(e) => setGoalType(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm">
                <option value="">Select a goal</option>
                {GOAL_TYPES.map(g => <option key={g} value={g}>{g}</option>)}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-medium text-gray-400 mb-1">Target Month</label>
                <select value={targetMonth} onChange={(e) => setTargetMonth(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-amber-500 text-sm">
                  {MONTHS.map(m => <option key={m} value={m}>{m}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-400 mb-1">Target Year</label>
                <select value={targetYear} onChange={(e) => setTargetYear(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-amber-500 text-sm">
                  {getYears().map(y => <option key={y} value={y}>{y}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Monthly Contribution ($)</label>
              <input type="number" value={monthlyContribution} onChange={(e) => setMonthlyContribution(e.target.value)} placeholder="e.g. 1000" className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm" />
            </div>
            <button type="submit" disabled={loading} className="w-full bg-amber-600 hover:bg-amber-500 disabled:bg-amber-800 disabled:cursor-not-allowed text-white font-semibold py-2.5 px-6 rounded-xl transition-all duration-200 text-sm flex items-center justify-center gap-2">
              {loading ? <><span className="animate-spin">⚙️</span>Planning...</> : "🎯 Generate Goal Plan"}
            </button>
          </form>
        </div>

        <div className="lg:col-span-2">
          {loading && (
            <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-12 flex flex-col items-center justify-center text-gray-400">
              <div className="text-5xl mb-4 animate-pulse">🎯</div>
              <p className="text-lg font-medium">Building your financial goal plan...</p>
            </div>
          )}
          {error && (
            <div className="bg-red-900/20 border border-red-800 rounded-2xl p-6 text-red-300 text-sm"><strong>Error:</strong> {error}</div>
          )}
          {result && !loading && (
            <div className="bg-gray-900/60 border border-amber-500/30 rounded-2xl p-6 lg:p-8">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-amber-300">📋 Financial Goal Plan</h2>
                <span className="text-xs text-gray-500">{goalType} · Target: {targetMonth} {targetYear}</span>
              </div>
              <div className="prose prose-invert prose-sm max-w-none text-gray-300 leading-relaxed whitespace-pre-wrap">{result}</div>
            </div>
          )}
          {!result && !loading && !error && (
            <div className="bg-gray-900/40 border border-dashed border-gray-700 rounded-2xl p-12 flex flex-col items-center justify-center text-gray-500">
              <div className="text-5xl mb-4">📈</div>
              <p className="text-lg">Enter your financial details</p>
              <p className="text-sm mt-1">Your goal plan and milestones will appear here</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
