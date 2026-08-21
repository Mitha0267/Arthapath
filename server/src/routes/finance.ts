import { Router, Request, Response } from 'express';

const router = Router();

// Financial Health Score Calculation Endpoint
router.post('/health-score', (req: Request, res: Response) => {
  const { monthlyIncome = 30000, monthlyExpenses = 18000, currentSavings = 50000, monthlySIP = 3000 } = req.body;

  const savingsRate = monthlyIncome > 0 ? (monthlyIncome - monthlyExpenses) / monthlyIncome : 0;
  const runwayMonths = monthlyExpenses > 0 ? currentSavings / monthlyExpenses : 0;
  const sipRatio = monthlyIncome > 0 ? monthlySIP / monthlyIncome : 0;

  const savingsScore = Math.min(20, Math.round(savingsRate * 50));
  const emergencyScore = runwayMonths >= 6 ? 20 : runwayMonths >= 3 ? 15 : Math.round(runwayMonths * 5);
  const sipScore = Math.min(20, Math.round(sipRatio * 100));
  const disciplineScore = monthlyExpenses / monthlyIncome <= 0.6 ? 15 : 10;
  const goalScore = 12;
  const diversificationScore = 8;

  const overallScore = Math.min(100, savingsScore + emergencyScore + sipScore + disciplineScore + goalScore + diversificationScore);

  res.json({
    overallScore,
    tier: overallScore >= 80 ? 'Excellent' : overallScore >= 65 ? 'Good' : 'Fair',
    breakdown: {
      savingsRate: { score: savingsScore, max: 20 },
      emergencyFund: { score: emergencyScore, max: 20, runwayMonths },
      investmentConsistency: { score: sipScore, max: 20 },
      spendingDiscipline: { score: disciplineScore, max: 15 },
      goalAlignment: { score: goalScore, max: 15 },
      diversification: { score: diversificationScore, max: 10 },
    },
  });
});

// SIP Compound Growth Endpoint
router.post('/sip-calculator', (req: Request, res: Response) => {
  const { monthlyInvestment = 5000, annualReturnRate = 12, tenureYears = 10 } = req.body;
  const months = tenureYears * 12;
  const monthlyRate = annualReturnRate / 12 / 100;

  const futureValue =
    monthlyInvestment * (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate));
  const totalInvested = monthlyInvestment * months;

  res.json({
    totalInvested: Math.round(totalInvested),
    wealthGained: Math.round(futureValue - totalInvested),
    totalCorpus: Math.round(futureValue),
  });
});

export default router;
