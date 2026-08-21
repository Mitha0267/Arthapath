import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import {
  Transaction,
  Goal,
  InvestmentHolding,
  BudgetCategory,
  NotificationItem,
  FinancialHealthScore,
  RiskAnalysis,
  PortfolioSummary,
  ExpenseCategory,
} from '../types';
import { useAuth } from './AuthContext';
import { DEMO_USERS } from '../data/demoProfiles';
import {
  calculateFinancialHealthScore,
  calculateRiskProfile,
  summarizePortfolio,
} from '../utils/calculations';

interface FinancialContextType {
  transactions: Transaction[];
  budgets: BudgetCategory[];
  goals: Goal[];
  holdings: InvestmentHolding[];
  notifications: NotificationItem[];
  healthScore: FinancialHealthScore;
  riskProfile: RiskAnalysis;
  portfolioSummary: PortfolioSummary;
  netWorth: number;
  totalMonthlyExpenses: number;
  totalMonthlyIncome: number;
  totalMonthlySavings: number;
  // Actions
  addTransaction: (tx: Omit<Transaction, 'id'>) => void;
  editTransaction: (id: string, tx: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;
  updateBudget: (category: ExpenseCategory, amount: number) => void;
  addGoal: (goal: Omit<Goal, 'id' | 'status'>) => void;
  updateGoal: (id: string, goal: Partial<Goal>) => void;
  deleteGoal: (id: string) => void;
  addHolding: (holding: Omit<InvestmentHolding, 'id' | 'returnsPercentage'>) => void;
  deleteHolding: (id: string) => void;
  markNotificationRead: (id: string) => void;
  clearAllNotifications: () => void;
}

const FinancialContext = createContext<FinancialContextType | undefined>(undefined);

export const FinancialProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentUser, currentPersonaId } = useAuth();

  const loadInitialData = () => {
    const defaultData = DEMO_USERS[currentPersonaId] || DEMO_USERS.ananya;
    const savedTx = localStorage.getItem('arthawise_transactions');
    const savedBudgets = localStorage.getItem('arthawise_budgets');
    const savedGoals = localStorage.getItem('arthawise_goals');
    const savedHoldings = localStorage.getItem('arthawise_holdings');
    const savedNotifs = localStorage.getItem('arthawise_notifications');

    return {
      transactions: savedTx ? JSON.parse(savedTx) : defaultData.transactions,
      budgets: savedBudgets ? JSON.parse(savedBudgets) : defaultData.budgets,
      goals: savedGoals ? JSON.parse(savedGoals) : defaultData.goals,
      holdings: savedHoldings ? JSON.parse(savedHoldings) : defaultData.holdings,
      notifications: savedNotifs ? JSON.parse(savedNotifs) : defaultData.notifications,
    };
  };

  const [data, setData] = useState(loadInitialData);

  // Sync state whenever demo persona changes or external event triggers
  useEffect(() => {
    const handleDataChange = () => {
      setData(loadInitialData());
    };
    window.addEventListener('arthawise_data_changed', handleDataChange);
    return () => window.removeEventListener('arthawise_data_changed', handleDataChange);
  }, [currentPersonaId]);

  // Save changes to localStorage
  useEffect(() => {
    localStorage.setItem('arthawise_transactions', JSON.stringify(data.transactions));
  }, [data.transactions]);

  useEffect(() => {
    localStorage.setItem('arthawise_budgets', JSON.stringify(data.budgets));
  }, [data.budgets]);

  useEffect(() => {
    localStorage.setItem('arthawise_goals', JSON.stringify(data.goals));
  }, [data.goals]);

  useEffect(() => {
    localStorage.setItem('arthawise_holdings', JSON.stringify(data.holdings));
  }, [data.holdings]);

  useEffect(() => {
    localStorage.setItem('arthawise_notifications', JSON.stringify(data.notifications));
  }, [data.notifications]);

  // Derived financial statistics
  const portfolioSummary = useMemo(() => {
    return summarizePortfolio(data.holdings);
  }, [data.holdings]);

  const netWorth = useMemo(() => {
    const savings = currentUser?.currentSavings || 0;
    return savings + portfolioSummary.totalCurrent;
  }, [currentUser, portfolioSummary.totalCurrent]);

  const totalMonthlyIncome = useMemo(() => {
    return currentUser?.monthlyIncome || 30000;
  }, [currentUser]);

  const totalMonthlyExpenses = useMemo(() => {
    return data.transactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
  }, [data.transactions]);

  const totalMonthlySavings = useMemo(() => {
    return Math.max(0, totalMonthlyIncome - totalMonthlyExpenses);
  }, [totalMonthlyIncome, totalMonthlyExpenses]);

  const healthScore = useMemo(() => {
    if (!currentUser) {
      return calculateFinancialHealthScore(
        DEMO_USERS.ananya.profile,
        data.goals,
        data.holdings,
        data.transactions
      );
    }
    return calculateFinancialHealthScore(
      currentUser,
      data.goals,
      data.holdings,
      data.transactions
    );
  }, [currentUser, data.goals, data.holdings, data.transactions]);

  const riskProfile = useMemo(() => {
    if (!currentUser) return calculateRiskProfile(DEMO_USERS.ananya.profile);
    return calculateRiskProfile(currentUser);
  }, [currentUser]);

  // Action methods
  const addTransaction = (tx: Omit<Transaction, 'id'>) => {
    const newTx: Transaction = {
      ...tx,
      id: `tx_${Date.now()}`,
    };
    setData((prev) => {
      const nextTx = [newTx, ...prev.transactions];
      // Also update category spent in budgets
      const nextBudgets = prev.budgets.map((b) => {
        if (b.category === tx.category && tx.type === 'expense') {
          return { ...b, spentAmount: b.spentAmount + tx.amount };
        }
        return b;
      });
      return { ...prev, transactions: nextTx, budgets: nextBudgets };
    });
  };

  const editTransaction = (id: string, updated: Partial<Transaction>) => {
    setData((prev) => ({
      ...prev,
      transactions: prev.transactions.map((t) => (t.id === id ? { ...t, ...updated } : t)),
    }));
  };

  const deleteTransaction = (id: string) => {
    setData((prev) => ({
      ...prev,
      transactions: prev.transactions.filter((t) => t.id !== id),
    }));
  };

  const updateBudget = (category: ExpenseCategory, amount: number) => {
    setData((prev) => {
      const exists = prev.budgets.some((b) => b.category === category);
      if (exists) {
        return {
          ...prev,
          budgets: prev.budgets.map((b) =>
            b.category === category ? { ...b, allocatedAmount: amount } : b
          ),
        };
      } else {
        return {
          ...prev,
          budgets: [
            ...prev,
            { category, allocatedAmount: amount, spentAmount: 0, iconName: 'Tag' },
          ],
        };
      }
    });
  };

  const addGoal = (goal: Omit<Goal, 'id' | 'status'>) => {
    const progress = goal.targetAmount > 0 ? (goal.currentAmount / goal.targetAmount) * 100 : 0;
    const status: Goal['status'] =
      progress >= 100 ? 'Achieved' : progress >= 30 ? 'On Track' : 'At Risk';
    const newGoal: Goal = {
      ...goal,
      id: `g_${Date.now()}`,
      status,
    };
    setData((prev) => ({ ...prev, goals: [...prev.goals, newGoal] }));
  };

  const updateGoal = (id: string, updated: Partial<Goal>) => {
    setData((prev) => ({
      ...prev,
      goals: prev.goals.map((g) => {
        if (g.id === id) {
          const merged = { ...g, ...updated };
          const progress =
            merged.targetAmount > 0 ? (merged.currentAmount / merged.targetAmount) * 100 : 0;
          merged.status =
            progress >= 100 ? 'Achieved' : progress >= 30 ? 'On Track' : 'At Risk';
          return merged;
        }
        return g;
      }),
    }));
  };

  const deleteGoal = (id: string) => {
    setData((prev) => ({
      ...prev,
      goals: prev.goals.filter((g) => g.id !== id),
    }));
  };

  const addHolding = (holding: Omit<InvestmentHolding, 'id' | 'returnsPercentage'>) => {
    const returnsPercentage =
      holding.investedAmount > 0
        ? ((holding.currentValue - holding.investedAmount) / holding.investedAmount) * 100
        : 0;

    const newHolding: InvestmentHolding = {
      ...holding,
      id: `h_${Date.now()}`,
      returnsPercentage: Number(returnsPercentage.toFixed(2)),
    };
    setData((prev) => ({ ...prev, holdings: [...prev.holdings, newHolding] }));
  };

  const deleteHolding = (id: string) => {
    setData((prev) => ({
      ...prev,
      holdings: prev.holdings.filter((h) => h.id !== id),
    }));
  };

  const markNotificationRead = (id: string) => {
    setData((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    }));
  };

  const clearAllNotifications = () => {
    setData((prev) => ({
      ...prev,
      notifications: [],
    }));
  };

  return (
    <FinancialContext.Provider
      value={{
        transactions: data.transactions,
        budgets: data.budgets,
        goals: data.goals,
        holdings: data.holdings,
        notifications: data.notifications,
        healthScore,
        riskProfile,
        portfolioSummary,
        netWorth,
        totalMonthlyExpenses,
        totalMonthlyIncome,
        totalMonthlySavings,
        addTransaction,
        editTransaction,
        deleteTransaction,
        updateBudget,
        addGoal,
        updateGoal,
        deleteGoal,
        addHolding,
        deleteHolding,
        markNotificationRead,
        clearAllNotifications,
      }}
    >
      {children}
    </FinancialContext.Provider>
  );
};

export const useFinancial = (): FinancialContextType => {
  const context = useContext(FinancialContext);
  if (!context) {
    throw new Error('useFinancial must be used within FinancialProvider');
  }
  return context;
};
