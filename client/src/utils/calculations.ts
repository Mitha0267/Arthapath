import {
  UserProfile,
  FinancialHealthScore,
  HealthScoreBreakdown,
  RiskAnalysis,
  RiskCategory,
  Goal,
  InvestmentHolding,
  Transaction,
  PortfolioSummary,
  AssetClass,
} from '../types';

/**
 * Calculates Explainable Risk Profile based on user inputs
 */
export function calculateRiskProfile(
  profile: Partial<UserProfile> & {
    reactionToDrop?: 'sell' | 'wait' | 'buy_more' | 'not_sure';
    knowledgeScore?: number;
  }
): RiskAnalysis {
  let score = 50; // Base score
  const factors = [];

  // Age Factor (Younger = Higher risk capacity)
  const age = profile.age || 24;
  let ageScore = 20;
  if (age < 25) ageScore = 25;
  else if (age < 35) ageScore = 20;
  else if (age < 50) ageScore = 15;
  else ageScore = 10;
  factors.push({
    name: 'Age & Life Stage',
    score: ageScore,
    weight: 25,
    description: `At age ${age}, you have a long investment horizon to compound wealth.`,
  });

  // Income & Savings Factor (Surplus = Higher capacity)
  const income = profile.monthlyIncome || 30000;
  const expenses = profile.monthlyExpenses || 18000;
  const surplusRatio = income > 0 ? (income - expenses) / income : 0;
  let surplusScore = 15;
  if (surplusRatio > 0.4) surplusScore = 25;
  else if (surplusRatio > 0.2) surplusScore = 18;
  else if (surplusRatio > 0.05) surplusScore = 10;
  else surplusScore = 5;
  factors.push({
    name: 'Monthly Cashflow Surplus',
    score: surplusScore,
    weight: 25,
    description: `You save ${(surplusRatio * 100).toFixed(0)}% of your monthly income after expenses.`,
  });

  // Emotional Tolerance / Market Reaction
  let toleranceScore = 15;
  const reaction = profile.reactionToDrop || 'wait';
  if (reaction === 'buy_more') toleranceScore = 25;
  else if (reaction === 'wait') toleranceScore = 18;
  else if (reaction === 'not_sure') toleranceScore = 10;
  else toleranceScore = 5; // sell
  factors.push({
    name: 'Market Volatility Comfort',
    score: toleranceScore,
    weight: 25,
    description:
      reaction === 'buy_more'
        ? 'You view market dips as buying opportunities (High Tolerance).'
        : reaction === 'wait'
        ? 'You remain patient during temporary market dips (Balanced Tolerance).'
        : 'You prefer capital protection during volatility (Low Tolerance).',
  });

  // Investment Horizon & Dependents
  const horizon = profile.timeHorizonYears || 5;
  const dependents = profile.dependents || 0;
  let horizonScore = 15;
  if (horizon >= 7 && dependents <= 1) horizonScore = 25;
  else if (horizon >= 3 && dependents <= 2) horizonScore = 18;
  else horizonScore = 10;
  factors.push({
    name: 'Time Horizon & Commitments',
    score: horizonScore,
    weight: 25,
    description: `Target horizon of ${horizon}+ years with ${dependents} dependent(s).`,
  });

  const totalScore = Math.round(ageScore + surplusScore + toleranceScore + horizonScore);

  let category: RiskCategory = 'Moderate';
  let tagline = 'Balanced growth with controlled volatility';
  let explanation =
    'You are comfortable with moderate market fluctuations to achieve higher long-term inflation-beating returns, while keeping a safety buffer.';
  let suggestedAllocation = { equity: 50, debt: 35, gold: 10, cash: 5 };
  let tolerance: 'Low' | 'Moderate' | 'High' = 'Moderate';
  let capacity: 'Low' | 'Moderate' | 'High' = 'Moderate';

  if (totalScore < 40) {
    category = 'Conservative';
    tagline = 'Capital preservation with steady modest gains';
    explanation =
      'Your priority is protecting your capital against market downturns. You prefer predictable returns from fixed income instruments.';
    suggestedAllocation = { equity: 20, debt: 65, gold: 10, cash: 5 };
    tolerance = 'Low';
    capacity = 'Low';
  } else if (totalScore < 60) {
    category = 'Moderate';
    tagline = 'Stability-first growth with moderate equity participation';
    explanation =
      'You seek steady capital appreciation without excessive roller-coaster swings. Ideal for medium-term goals.';
    suggestedAllocation = { equity: 40, debt: 45, gold: 10, cash: 5 };
    tolerance = 'Moderate';
    capacity = 'Moderate';
  } else if (totalScore < 75) {
    category = 'Balanced';
    tagline = 'Harmonious mix of equity wealth creation and debt security';
    explanation =
      'You understand market cycles and are comfortable holding equity for 5+ years while debt instruments stabilize your portfolio.';
    suggestedAllocation = { equity: 60, debt: 25, gold: 10, cash: 5 };
    tolerance = 'Moderate';
    capacity = 'High';
  } else if (totalScore < 90) {
    category = 'Growth';
    tagline = 'High equity allocation focused on long-term compounding';
    explanation =
      'You are aiming for aggressive wealth creation and can stay invested through short-term market corrections without panic.';
    suggestedAllocation = { equity: 75, debt: 15, gold: 5, cash: 5 };
    tolerance = 'High';
    capacity = 'High';
  } else {
    category = 'Aggressive';
    tagline = 'Maximum compounding via pure equities and growth assets';
    explanation =
      'You have high financial resilience and long horizons, seeking maximum capital gains through equities and high-growth mutual funds.';
    suggestedAllocation = { equity: 85, debt: 10, gold: 5, cash: 0 };
    tolerance = 'High';
    capacity = 'High';
  }

  return {
    score: totalScore,
    category,
    tagline,
    explanation,
    tolerance,
    capacity,
    timeHorizon: `${horizon} - ${horizon + 3} Years`,
    suggestedAllocation,
    factors,
    nextSteps: [
      `Align your monthly SIPs towards ${suggestedAllocation.equity}% Equity and ${suggestedAllocation.debt}% Debt/FDs.`,
      `Maintain ${Math.max(3, Math.min(6, dependents + 3))} months of living expenses in liquid emergency savings.`,
      `Review your asset allocation every 12 months or when major life goals change.`,
    ],
  };
}

/**
 * Calculates Financial Health Score (0-100) with detailed 6-pillar breakdown
 */
export function calculateFinancialHealthScore(
  profile: UserProfile,
  goals: Goal[],
  holdings: InvestmentHolding[],
  transactions: Transaction[]
): FinancialHealthScore {
  const income = profile.monthlyIncome || 30000;
  const expenses = profile.monthlyExpenses || 18000;
  const savings = profile.currentSavings || 50000;
  const sip = profile.monthlySIP || 3000;

  // 1. Savings Rate Score (Max 20 pts)
  const savingsRate = income > 0 ? (income - expenses) / income : 0;
  let savingsScore = Math.min(20, Math.round(savingsRate * 50));
  if (savingsScore < 0) savingsScore = 0;

  // 2. Emergency Fund Runway Score (Max 20 pts)
  const runwayMonths = expenses > 0 ? savings / expenses : 0;
  let emergencyScore = 0;
  if (runwayMonths >= 6) emergencyScore = 20;
  else if (runwayMonths >= 3) emergencyScore = 15;
  else if (runwayMonths >= 1) emergencyScore = 10;
  else emergencyScore = Math.round(runwayMonths * 10);

  // 3. Investment Consistency / SIP Ratio (Max 20 pts)
  const sipRatio = income > 0 ? sip / income : 0;
  let sipScore = Math.min(20, Math.round(sipRatio * 100));

  // 4. Spending Discipline (Max 15 pts)
  const expenseRatio = income > 0 ? expenses / income : 1;
  let spendingScore = 15;
  if (expenseRatio > 0.85) spendingScore = 4;
  else if (expenseRatio > 0.7) spendingScore = 8;
  else if (expenseRatio > 0.5) spendingScore = 12;
  else spendingScore = 15;

  // 5. Goal Alignment & Tracking (Max 15 pts)
  const onTrackGoals = goals.filter((g) => g.status === 'On Track' || g.status === 'Achieved').length;
  const totalGoals = Math.max(1, goals.length);
  const goalRatio = onTrackGoals / totalGoals;
  const goalScore = Math.round(goalRatio * 15);

  // 6. Portfolio Diversification (Max 10 pts)
  const uniqueAssetClasses = new Set(holdings.map((h) => h.assetClass)).size;
  let divScore = 4;
  if (uniqueAssetClasses >= 4) divScore = 10;
  else if (uniqueAssetClasses >= 3) divScore = 8;
  else if (uniqueAssetClasses >= 2) divScore = 6;

  const overallScore = Math.min(
    100,
    Math.max(10, savingsScore + emergencyScore + sipScore + spendingScore + goalScore + divScore)
  );

  let tier: 'Needs Attention' | 'Fair' | 'Good' | 'Excellent' = 'Fair';
  let summary = 'Your finances are on a steady foundation with great room for optimization.';

  if (overallScore >= 80) {
    tier = 'Excellent';
    summary = 'Outstanding financial discipline! Your savings, investments, and safety buffers are in great shape.';
  } else if (overallScore >= 65) {
    tier = 'Good';
    summary = 'Strong financial health! Minor enhancements in emergency runway and diversification will make you resilient.';
  } else if (overallScore >= 45) {
    tier = 'Fair';
    summary = 'Fair progress. Focusing on reducing discretionary expenses and boosting regular SIPs will elevate your wealth.';
  } else {
    tier = 'Needs Attention';
    summary = 'Your financial safety net is currently vulnerable. Prioritize building an emergency fund and tracking expenses.';
  }

  const breakdown: HealthScoreBreakdown = {
    savingsRate: {
      score: savingsScore,
      max: 20,
      label: 'Savings Rate',
      current: Math.round(savingsRate * 100),
      benchmark: 'Target ≥ 25% of Income',
    },
    emergencyFund: {
      score: emergencyScore,
      max: 20,
      label: 'Emergency Buffer',
      runwayMonths: Number(runwayMonths.toFixed(1)),
      benchmark: 'Target 3–6 Months Expenses',
    },
    investmentConsistency: {
      score: sipScore,
      max: 20,
      label: 'Investment Discipline',
      monthlySIPRatio: Math.round(sipRatio * 100),
      benchmark: 'Target ≥ 15% via SIP',
    },
    spendingDiscipline: {
      score: spendingScore,
      max: 15,
      label: 'Spending Control',
      expenseRatio: Math.round(expenseRatio * 100),
      benchmark: 'Keep Expenses < 60% of Income',
    },
    goalAlignment: {
      score: goalScore,
      max: 15,
      label: 'Goal Progress',
      onTrackRatio: Math.round(goalRatio * 100),
      benchmark: 'Target 80%+ Goals On-Track',
    },
    diversification: {
      score: divScore,
      max: 10,
      label: 'Asset Spread',
      assetCount: uniqueAssetClasses,
      benchmark: 'Spread across ≥ 3 Asset Classes',
    },
  };

  const actionableInsights = [];
  if (runwayMonths < 3) {
    actionableInsights.push({
      title: 'Build 1 Additional Month of Emergency Savings',
      description: `Your emergency buffer covers ${runwayMonths.toFixed(1)} months of expenses. Reaching 3 months will protect you from unexpected shocks.`,
      potentialScoreImpact: 8,
      actionLabel: 'Boost Emergency Fund',
      routeTo: '/savings',
    });
  }

  if (savingsRate < 0.25) {
    actionableInsights.push({
      title: 'Optimize Discretionary Spending by 10%',
      description: `Trimming non-essential dining and shopping can unlock ₹${Math.round(expenses * 0.1)} monthly for investments.`,
      potentialScoreImpact: 6,
      actionLabel: 'Review Spending',
      routeTo: '/budget',
    });
  }

  if (uniqueAssetClasses < 3) {
    actionableInsights.push({
      title: 'Diversify Across Asset Classes',
      description: 'Your investments are concentrated. Adding Sovereign Gold or Fixed Income balance will cushion market volatility.',
      potentialScoreImpact: 5,
      actionLabel: 'Explore Assets',
      routeTo: '/explorer',
    });
  }

  return {
    overallScore,
    tier,
    summary,
    breakdown,
    actionableInsights,
  };
}

/**
 * SIP Compound Growth Calculator (FV = P * [((1 + i)^n - 1) / i] * (1 + i))
 */
export function calculateSIPFutureValue(
  monthlyInvestment: number,
  annualReturnRate: number,
  tenureYears: number
): { invested: number; returns: number; totalValue: number } {
  const months = tenureYears * 12;
  const monthlyRate = annualReturnRate / 12 / 100;

  if (monthlyRate === 0) {
    const total = monthlyInvestment * months;
    return { invested: total, returns: 0, totalValue: total };
  }

  const futureValue =
    monthlyInvestment * (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate));
  const investedAmount = monthlyInvestment * months;
  const returns = futureValue - investedAmount;

  return {
    invested: Math.round(investedAmount),
    returns: Math.round(returns),
    totalValue: Math.round(futureValue),
  };
}

/**
 * Calculates required monthly SIP to reach target goal amount
 */
export function calculateRequiredSIP(
  targetAmount: number,
  currentAmount: number,
  targetDate: string,
  expectedReturnRate: number = 12
): number {
  const now = new Date();
  const target = new Date(targetDate);
  const diffMonths = Math.max(
    1,
    (target.getFullYear() - now.getFullYear()) * 12 + (target.getMonth() - now.getMonth())
  );

  const monthlyRate = expectedReturnRate / 12 / 100;
  // FV of current amount
  const currentAmountFV = currentAmount * Math.pow(1 + monthlyRate, diffMonths);
  const remainingTarget = Math.max(0, targetAmount - currentAmountFV);

  if (remainingTarget === 0) return 0;
  if (monthlyRate === 0) return Math.round(remainingTarget / diffMonths);

  const requiredSIP =
    (remainingTarget * monthlyRate) / ((Math.pow(1 + monthlyRate, diffMonths) - 1) * (1 + monthlyRate));
  return Math.max(100, Math.round(requiredSIP));
}

/**
 * Summarizes user's consolidated investment portfolio
 */
export function summarizePortfolio(holdings: InvestmentHolding[]): PortfolioSummary {
  let totalInvested = 0;
  let totalCurrent = 0;

  const allocationMap = new Map<AssetClass, number>();
  const platformMap = new Map<string, number>();

  const colorMap: Record<AssetClass, string> = {
    'Equity': '#10B981',
    'Mutual Funds': '#0F4C3A',
    'Debt & FDs': '#3B82F6',
    'Gold': '#F59E0B',
    'PPF & NPS': '#8B5CF6',
    'Cash & Bank': '#64748B',
    'Other': '#EC4899',
  };

  holdings.forEach((h) => {
    totalInvested += h.investedAmount;
    totalCurrent += h.currentValue;

    allocationMap.set(h.assetClass, (allocationMap.get(h.assetClass) || 0) + h.currentValue);
    platformMap.set(h.platform, (platformMap.get(h.platform) || 0) + h.currentValue);
  });

  const totalGain = totalCurrent - totalInvested;
  const gainPercentage = totalInvested > 0 ? (totalGain / totalInvested) * 100 : 0;

  const allocation = Array.from(allocationMap.entries()).map(([assetClass, amount]) => ({
    assetClass,
    amount,
    percentage: totalCurrent > 0 ? Number(((amount / totalCurrent) * 100).toFixed(1)) : 0,
    color: colorMap[assetClass] || '#10B981',
  }));

  const platformBreakdown = Array.from(platformMap.entries()).map(([platform, amount]) => ({
    platform,
    amount,
    percentage: totalCurrent > 0 ? Number(((amount / totalCurrent) * 100).toFixed(1)) : 0,
  }));

  const insights: PortfolioSummary['insights'] = [];

  // Concentration Check
  const highestAlloc = allocation.reduce(
    (max, item) => (item.percentage > max.percentage ? item : max),
    { assetClass: 'Equity' as AssetClass, amount: 0, percentage: 0, color: '' }
  );

  if (highestAlloc.percentage > 70) {
    insights.push({
      type: 'warning',
      title: `High Concentration in ${highestAlloc.assetClass} (${highestAlloc.percentage}%)`,
      explanation: `Over 70% of your net investments reside in ${highestAlloc.assetClass}. If this sector drops, your entire portfolio feels the impact.`,
      actionText: 'Consider balancing with Gold or Fixed Income.',
    });
  } else {
    insights.push({
      type: 'positive',
      title: 'Healthy Asset Diversification',
      explanation: 'Your portfolio is spread across multiple uncorrelated asset classes, reducing single-market risks.',
    });
  }

  return {
    totalInvested,
    totalCurrent,
    totalGain,
    gainPercentage,
    allocation,
    platformBreakdown,
    insights,
  };
}
