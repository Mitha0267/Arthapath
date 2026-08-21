import React, { useState } from 'react';
import { useFinancial } from '../context/FinancialContext';
import { useLanguage } from '../context/LanguageContext';
import {
  WalletCards,
  Plus,
  Trash2,
  Search,
  AlertTriangle,
  ArrowDownLeft,
  ArrowUpRight,
  BarChart3,
} from 'lucide-react';
import { ExpenseCategory, Transaction } from '../types';
import { formatINR, formatDate } from '../utils/formatters';
import { DataInsightActionCard } from '../components/common/DataInsightActionCard';

interface BudgetPageProps {
  onNavigate: (route: string) => void;
}

export const BudgetPage: React.FC<BudgetPageProps> = ({ onNavigate }) => {
  const {
    budgets,
    transactions,
    addTransaction,
    deleteTransaction,
    updateBudget,
    totalMonthlyExpenses,
    totalMonthlyIncome,
  } = useFinancial();
  const { t } = useLanguage();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showBudgetModal, setShowBudgetModal] = useState(false);

  // New Transaction Form State
  const [newTx, setNewTx] = useState<{
    title: string;
    amount: number;
    category: ExpenseCategory;
    type: 'expense' | 'income';
    paymentMethod: 'UPI' | 'Card' | 'NetBanking' | 'Cash' | 'Auto-Debit';
    date: string;
  }>({
    title: '',
    amount: 500,
    category: 'Food & Dining',
    type: 'expense',
    paymentMethod: 'UPI',
    date: new Date().toISOString().split('T')[0],
  });

  // Selected Budget Edit State
  const [editingBudgetCategory, setEditingBudgetCategory] = useState<ExpenseCategory>('Food & Dining');
  const [editingBudgetAmount, setEditingBudgetAmount] = useState<number>(5000);

  // Filtered transactions
  const filteredTransactions = transactions.filter((tx) => {
    const matchesSearch =
      tx.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tx.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = selectedCategory === 'All' || tx.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const handleAddTxSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTx.title.trim() || newTx.amount <= 0) return;
    addTransaction(newTx);
    setShowAddModal(false);
    setNewTx({
      title: '',
      amount: 500,
      category: 'Food & Dining',
      type: 'expense',
      paymentMethod: 'UPI',
      date: new Date().toISOString().split('T')[0],
    });
  };

  const handleBudgetUpdateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateBudget(editingBudgetCategory, Number(editingBudgetAmount));
    setShowBudgetModal(false);
  };

  const totalAllocatedBudget = budgets.reduce((sum, b) => sum + b.allocatedAmount, 0);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-soft">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <WalletCards className="w-6 h-6 text-royal" />
            <h1 className="text-2xl font-black text-slate-900">
              {t('budget.title', 'Budget & Expense Management')}
            </h1>
          </div>
          <p className="text-xs text-slate-500">
            Set smart spending limits, track daily transactions, and prevent overspending.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => onNavigate('/spend-analysis')}
            className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-200 hover:bg-sand-100 text-xs font-bold text-slate-700 transition-colors"
          >
            <BarChart3 className="w-4 h-4 text-royal" />
            <span>Spend Analysis Deep Dive</span>
          </button>

          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-royal hover:bg-royal-dark text-white text-xs font-bold shadow-card transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>{t('budget.addTransaction', 'Add Transaction')}</span>
          </button>
        </div>
      </div>

      {/* Budget vs Actual KPI Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-soft space-y-1">
          <span className="text-xs font-bold text-slate-500 uppercase">Total Monthly Budget</span>
          <p className="text-2xl font-black text-slate-900">{formatINR(totalAllocatedBudget)}</p>
          <span className="text-[11px] text-slate-400">Sum of all category limits</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-soft space-y-1">
          <span className="text-xs font-bold text-slate-500 uppercase">Actual Expenses Spent</span>
          <p className="text-2xl font-black text-royal">{formatINR(totalMonthlyExpenses)}</p>
          <span className="text-[11px] text-emerald-600 font-semibold">
            {totalAllocatedBudget > 0
              ? `${((totalMonthlyExpenses / totalAllocatedBudget) * 100).toFixed(0)}% of total budget utilized`
              : '0%'}
          </span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-soft space-y-1">
          <span className="text-xs font-bold text-slate-500 uppercase">Remaining Safe Buffer</span>
          <p className="text-2xl font-black text-emerald-700">
            {formatINR(Math.max(0, totalAllocatedBudget - totalMonthlyExpenses))}
          </p>
          <span className="text-[11px] text-slate-400">Available for the rest of the month</span>
        </div>
      </div>

      {/* Category Budgets Grid */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-soft space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-bold text-slate-900 text-base">
              {t('budget.budgetVsActual', 'Budget vs Actual Progress')}
            </h3>
            <p className="text-xs text-slate-500">
              Live tracking per category. Categories in amber or red exceed target threshold.
            </p>
          </div>
          <button
            onClick={() => setShowBudgetModal(true)}
            className="text-xs font-bold text-royal hover:underline"
          >
            Adjust Limits
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {budgets.map((b, idx) => {
            const percent = b.allocatedAmount > 0 ? (b.spentAmount / b.allocatedAmount) * 100 : 0;
            const isOver = b.spentAmount > b.allocatedAmount;
            return (
              <div
                key={idx}
                className={`p-4 rounded-2xl border transition-all ${
                  isOver
                    ? 'bg-rose-50/50 border-rose-200'
                    : percent >= 80
                    ? 'bg-amber-50/50 border-amber-200'
                    : 'bg-sand-50 border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="font-bold text-slate-900">{b.category}</span>
                  <span
                    className={`font-black text-xs px-2 py-0.5 rounded-full ${
                      isOver
                        ? 'bg-rose-100 text-rose-800'
                        : percent >= 80
                        ? 'bg-amber-100 text-amber-900'
                        : 'bg-emerald-100 text-emerald-800'
                    }`}
                  >
                    {percent.toFixed(0)}%
                  </span>
                </div>

                <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden mb-2">
                  <div
                    className={`h-2 rounded-full transition-all duration-500 ${
                      isOver ? 'bg-rose-500' : percent >= 80 ? 'bg-amber-500' : 'bg-emerald-600'
                    }`}
                    style={{ width: `${Math.min(100, percent)}%` }}
                  />
                </div>

                <div className="flex justify-between text-xs text-slate-600 font-medium">
                  <span>Spent: {formatINR(b.spentAmount)}</span>
                  <span>Limit: {formatINR(b.allocatedAmount)}</span>
                </div>

                {isOver && (
                  <p className="text-[10px] font-bold text-rose-700 mt-2 flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3" /> Exceeded limit by {formatINR(b.spentAmount - b.allocatedAmount)}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* CORE DATA -> EXPLANATION -> INSIGHT -> ACTION Banner */}
      <DataInsightActionCard
        title="Expense Control Recommendation"
        dataText="Shopping category is at 140% utilization (₹2,800 spent vs ₹2,000 limit)."
        explanationText="Discretionary weekend clothes and impulse shopping caused the category to breach its monthly limit early."
        insightText="Halting shopping for the remaining 10 days of the month will restore balance and keep your monthly savings intact."
        actionText="Review your transaction ledger below to identify non-essential purchases."
      />

      {/* Transactions Ledger */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-soft space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-bold text-slate-900 text-base">
              {t('budget.recentTransactions', 'Transaction Ledger')}
            </h3>
            <p className="text-xs text-slate-500">Filter, search, or delete transactions</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Search */}
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-sand-50 text-xs">
              <Search className="w-3.5 h-3.5 text-slate-400" />
              <input
                type="text"
                placeholder="Search transactions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent focus:outline-none text-slate-800 text-xs w-36 sm:w-48"
              />
            </div>

            {/* Category Filter */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-1.5 rounded-xl border border-slate-200 bg-sand-50 text-xs font-semibold text-slate-700 focus:outline-none"
            >
              <option value="All">All Categories</option>
              {budgets.map((b, i) => (
                <option key={i} value={b.category}>
                  {b.category}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Transactions Table / List */}
        <div className="divide-y divide-slate-100">
          {filteredTransactions.length === 0 ? (
            <p className="text-center py-8 text-xs text-slate-400">No matching transactions found.</p>
          ) : (
            filteredTransactions.map((tx) => (
              <div
                key={tx.id}
                className="py-3.5 flex items-center justify-between gap-4 hover:bg-sand-50/80 px-2 rounded-xl transition-colors text-xs"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      tx.type === 'income'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-sand-200 text-slate-700'
                    }`}
                  >
                    {tx.type === 'income' ? (
                      <ArrowDownLeft className="w-4 h-4" />
                    ) : (
                      <ArrowUpRight className="w-4 h-4" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="font-bold text-slate-900 truncate">{tx.title}</p>
                    <p className="text-[11px] text-slate-500">
                      {tx.category} • {tx.paymentMethod} • {formatDate(tx.date)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span
                    className={`font-black text-sm ${
                      tx.type === 'income' ? 'text-emerald-700' : 'text-slate-900'
                    }`}
                  >
                    {tx.type === 'income' ? '+' : '-'}
                    {formatINR(tx.amount)}
                  </span>
                  <button
                    onClick={() => deleteTransaction(tx.id)}
                    className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition-colors"
                    title="Delete Transaction"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Add Transaction Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl border border-slate-200 space-y-4 animate-in fade-in zoom-in-95">
            <h3 className="font-black text-slate-900 text-lg">Add Manual Transaction</h3>

            <form onSubmit={handleAddTxSubmit} className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Transaction Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Swiggy Dinner, Books, Metro Pass"
                  value={newTx.title}
                  onChange={(e) => setNewTx({ ...newTx, title: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:border-royal bg-sand-50 text-slate-900 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Amount (₹)</label>
                  <input
                    type="number"
                    min={1}
                    required
                    value={newTx.amount}
                    onChange={(e) => setNewTx({ ...newTx, amount: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:border-royal bg-sand-50 text-slate-900 text-xs font-bold"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Type</label>
                  <select
                    value={newTx.type}
                    onChange={(e) => setNewTx({ ...newTx, type: e.target.value as any })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:border-royal bg-sand-50 text-slate-900 text-xs"
                  >
                    <option value="expense">Expense (-)</option>
                    <option value="income">Income (+)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Category</label>
                  <select
                    value={newTx.category}
                    onChange={(e) => setNewTx({ ...newTx, category: e.target.value as any })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:border-royal bg-sand-50 text-slate-900 text-xs"
                  >
                    {budgets.map((b, i) => (
                      <option key={i} value={b.category}>
                        {b.category}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Payment Method</label>
                  <select
                    value={newTx.paymentMethod}
                    onChange={(e) => setNewTx({ ...newTx, paymentMethod: e.target.value as any })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:border-royal bg-sand-50 text-slate-900 text-xs"
                  >
                    <option value="UPI">UPI (GPay/PhonePe)</option>
                    <option value="Card">Debit / Credit Card</option>
                    <option value="NetBanking">Net Banking</option>
                    <option value="Cash">Cash</option>
                    <option value="Auto-Debit">Auto-Debit / NACH</option>
                  </select>
                </div>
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
                  Save Transaction
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Adjust Category Budget Modal */}
      {showBudgetModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl border border-slate-200 space-y-4 animate-in fade-in zoom-in-95">
            <h3 className="font-black text-slate-900 text-lg">Adjust Category Budget Limit</h3>

            <form onSubmit={handleBudgetUpdateSubmit} className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Select Category</label>
                <select
                  value={editingBudgetCategory}
                  onChange={(e) => setEditingBudgetCategory(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:border-royal bg-sand-50 text-slate-900 text-xs"
                >
                  {budgets.map((b, i) => (
                    <option key={i} value={b.category}>
                      {b.category}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Monthly Target Limit (₹)</label>
                <input
                  type="number"
                  min={500}
                  step={500}
                  required
                  value={editingBudgetAmount}
                  onChange={(e) => setEditingBudgetAmount(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:border-royal bg-sand-50 text-slate-900 text-xs font-bold"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowBudgetModal(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 font-bold hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-royal hover:bg-royal-dark text-white font-bold shadow-sm"
                >
                  Update Limit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
