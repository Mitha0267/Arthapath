import React, { useState } from 'react';
import { useFinancial } from '../context/FinancialContext';
import { useLanguage } from '../context/LanguageContext';
import {
  Target,
  Plus,
  Trash2,
  Sparkles,
  SlidersHorizontal,
} from 'lucide-react';
import { Goal } from '../types';
import { formatINR, formatDate } from '../utils/formatters';
import { calculateRequiredSIP } from '../utils/calculations';
import { DataInsightActionCard } from '../components/common/DataInsightActionCard';

interface GoalsPageProps {
  onNavigate: (route: string) => void;
}

export const GoalsPage: React.FC<GoalsPageProps> = ({ onNavigate }) => {
  const { goals, addGoal, deleteGoal } = useFinancial();
  const { t } = useLanguage();

  const [showAddModal, setShowAddModal] = useState(false);
  const [activeSimulationGoalId, setActiveSimulationGoalId] = useState<string | null>(null);
  const [simulatedExtraSIP] = useState<number>(2000);

  // New Goal form state
  const [newGoal, setNewGoal] = useState<Omit<Goal, 'id' | 'status'>>({
    title: '',
    category: 'Education',
    targetAmount: 200000,
    currentAmount: 25000,
    targetDate: '2028-06-30',
    monthlyContribution: 3500,
    priority: 'High',
    notes: '',
  });

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGoal.title.trim() || newGoal.targetAmount <= 0) return;
    addGoal(newGoal);
    setShowAddModal(false);
    setNewGoal({
      title: '',
      category: 'Education',
      targetAmount: 200000,
      currentAmount: 25000,
      targetDate: '2028-06-30',
      monthlyContribution: 3500,
      priority: 'High',
      notes: '',
    });
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-soft">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Target className="w-6 h-6 text-royal" />
            <h1 className="text-2xl font-black text-slate-900">
              {t('goals.title', 'Goal-Based Financial Planning')}
            </h1>
          </div>
          <p className="text-xs text-slate-500">
            Link your savings and SIPs directly to tangible life aspirations.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-royal hover:bg-royal-dark text-white text-xs font-bold shadow-card transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>{t('goals.newGoal', 'Create New Goal')}</span>
        </button>
      </div>

      {/* Goals Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {goals.map((goal) => {
          const percent = Math.min(100, Math.round((goal.currentAmount / goal.targetAmount) * 100));
          const remainingAmount = Math.max(0, goal.targetAmount - goal.currentAmount);
          const requiredSIP = calculateRequiredSIP(
            goal.targetAmount,
            goal.currentAmount,
            goal.targetDate,
            12
          );
          const isSimulating = activeSimulationGoalId === goal.id;

          // Simulation calculation
          const simulatedSIP = goal.monthlyContribution + simulatedExtraSIP;
          const monthsSaved = Math.max(
            1,
            Math.round(remainingAmount / Math.max(500, goal.monthlyContribution)) -
              Math.round(remainingAmount / Math.max(500, simulatedSIP))
          );

          return (
            <div
              key={goal.id}
              className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-soft hover:shadow-md transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-sand-200 text-slate-700">
                      {goal.category}
                    </span>
                    <h3 className="font-bold text-slate-900 text-base mt-1.5 leading-snug">
                      {goal.title}
                    </h3>
                  </div>
                  <span
                    className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                      goal.status === 'On Track'
                        ? 'bg-emerald-100 text-emerald-800'
                        : goal.status === 'Achieved'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-amber-100 text-amber-900'
                    }`}
                  >
                    {goal.status}
                  </span>
                </div>

                {/* Progress Ring / Bar */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-bold text-slate-700">
                    <span>Saved: {formatINR(goal.currentAmount)}</span>
                    <span className="text-royal font-black">{percent}%</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                    <div
                      className="h-3 rounded-full bg-gradient-to-r from-royal to-brand-500 transition-all duration-700"
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-[11px] text-slate-400 font-medium">
                    <span>Remaining: {formatINR(remainingAmount)}</span>
                    <span>Target: {formatINR(goal.targetAmount)}</span>
                  </div>
                </div>

                {/* Metadata details */}
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 text-xs">
                  <div className="p-2 rounded-xl bg-sand-50">
                    <span className="text-[10px] text-slate-400 block font-bold uppercase">
                      Target Date
                    </span>
                    <span className="font-bold text-slate-800">{formatDate(goal.targetDate)}</span>
                  </div>
                  <div className="p-2 rounded-xl bg-sand-50">
                    <span className="text-[10px] text-slate-400 block font-bold uppercase">
                      Current Monthly SIP
                    </span>
                    <span className="font-bold text-royal">{formatINR(goal.monthlyContribution)}/mo</span>
                  </div>
                </div>

                {/* What-If Inline Scenario Simulator */}
                {isSimulating ? (
                  <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-2 text-xs animate-in fade-in">
                    <div className="flex items-center justify-between font-bold text-royal">
                      <span className="flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                        <span>Scenario Simulation (+{formatINR(simulatedExtraSIP)}/mo)</span>
                      </span>
                      <button
                        onClick={() => setActiveSimulationGoalId(null)}
                        className="text-[10px] text-slate-400 hover:text-slate-700"
                      >
                        Close
                      </button>
                    </div>
                    <p className="text-[11px] text-slate-700 leading-snug">
                      Increasing your SIP to <strong>{formatINR(simulatedSIP)}/mo</strong> achieves this goal{' '}
                      <strong className="text-royal">{monthsSaved} months sooner</strong>!
                    </p>
                  </div>
                ) : (
                  <button
                    onClick={() => setActiveSimulationGoalId(goal.id)}
                    className="w-full py-1.5 rounded-xl border border-emerald-200/80 bg-emerald-50/50 hover:bg-emerald-100/60 text-royal text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                    <span>{t('goals.simulateImpact', 'Simulate SIP Impact (+₹2,000)')}</span>
                  </button>
                )}
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                <span className="text-[11px] text-slate-400">
                  Ideal SIP: <strong>{formatINR(requiredSIP)}/mo</strong>
                </span>
                <button
                  onClick={() => deleteGoal(goal.id)}
                  className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition-colors"
                  title="Delete Goal"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* DATA -> EXPLANATION -> INSIGHT -> ACTION Banner */}
      <DataInsightActionCard
        title="Goal Acceleration Strategy"
        dataText="M3 MacBook Air Goal: ₹48,000 / ₹85,000 (56% achieved, Target: Nov 2026)."
        explanationText="At current ₹4,500/month SIP, you are on track to complete this goal on schedule."
        insightText="Adding a one-time internship bonus of ₹15,000 will shorten the completion date by 3.5 months."
        actionText="Allocate unallocated savings surplus towards this high-priority goal."
      />

      {/* Add Goal Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl border border-slate-200 space-y-4 animate-in fade-in zoom-in-95">
            <h3 className="font-black text-slate-900 text-lg">Create New Financial Goal</h3>

            <form onSubmit={handleAddSubmit} className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Goal Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Higher Education, Car, Laptop"
                  value={newGoal.title}
                  onChange={(e) => setNewGoal({ ...newGoal, title: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:border-royal bg-sand-50 text-slate-900 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Category</label>
                  <select
                    value={newGoal.category}
                    onChange={(e) => setNewGoal({ ...newGoal, category: e.target.value as any })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:border-royal bg-sand-50 text-slate-900 text-xs"
                  >
                    <option value="Education">Higher Education</option>
                    <option value="Gadgets">Gadgets / Laptop</option>
                    <option value="Vehicle">Vehicle / Car</option>
                    <option value="House">House / Down Payment</option>
                    <option value="Travel">Travel & Vacation</option>
                    <option value="Emergency">Emergency Buffer</option>
                    <option value="Wedding">Wedding</option>
                    <option value="Retirement">Retirement (FIRE)</option>
                    <option value="Custom">Custom Goal</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Target Amount (₹)</label>
                  <input
                    type="number"
                    min={5000}
                    step={5000}
                    required
                    value={newGoal.targetAmount}
                    onChange={(e) => setNewGoal({ ...newGoal, targetAmount: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:border-royal bg-sand-50 text-slate-900 text-xs font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Current Saved (₹)</label>
                  <input
                    type="number"
                    min={0}
                    value={newGoal.currentAmount}
                    onChange={(e) => setNewGoal({ ...newGoal, currentAmount: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:border-royal bg-sand-50 text-slate-900 text-xs"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Monthly SIP (₹)</label>
                  <input
                    type="number"
                    min={500}
                    step={500}
                    value={newGoal.monthlyContribution}
                    onChange={(e) =>
                      setNewGoal({ ...newGoal, monthlyContribution: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:border-royal bg-sand-50 text-slate-900 text-xs font-bold"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Target Date</label>
                <input
                  type="date"
                  required
                  value={newGoal.targetDate}
                  onChange={(e) => setNewGoal({ ...newGoal, targetDate: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:border-royal bg-sand-50 text-slate-900 text-xs"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 font-bold hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-royal hover:bg-royal-dark text-white font-bold shadow-sm"
                >
                  Create Goal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
