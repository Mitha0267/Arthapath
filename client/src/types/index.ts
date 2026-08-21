export type LanguageCode = 'en' | 'kn' | 'hi' | 'ta' | 'te';

export type UserPersona = 'student' | 'professional' | 'self_employed' | 'homemaker';

export type RiskCategory = 'Conservative' | 'Moderate' | 'Balanced' | 'Growth' | 'Aggressive';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  age: number;
  persona: UserPersona;
  monthlyIncome: number;
  monthlyExpenses: number;
  currentSavings: number;
  currentInvestments: number;
  monthlySIP: number;
  emergencyFundAmount: number;
  dependents: number;
  experienceLevel: 'beginner' | 'intermediate' | 'advanced';
  timeHorizonYears: number;
  riskScore: number;
  riskCategory: RiskCategory;
  onboardingCompleted: boolean;
  preferredLanguage: LanguageCode;
  createdAt: string;
}

export interface RiskFactor {
  name: string;
  score: number;
  weight: number;
  description: string;
}

export interface RiskAnalysis {
  score: number; // 0-100
  category: RiskCategory;
  tagline: string;
  explanation: string;
  tolerance: 'Low' | 'Moderate' | 'High';
  capacity: 'Low' | 'Moderate' | 'High';
  timeHorizon: string;
  suggestedAllocation: {
    equity: number;
    debt: number;
    gold: number;
    cash: number;
  };
  factors: RiskFactor[];
  nextSteps: string[];
}

export interface HealthScoreBreakdown {
  savingsRate: { score: number; max: 20; label: string; current: number; benchmark: string };
  emergencyFund: { score: number; max: 20; label: string; runwayMonths: number; benchmark: string };
  investmentConsistency: { score: number; max: 20; label: string; monthlySIPRatio: number; benchmark: string };
  spendingDiscipline: { score: number; max: 15; label: string; expenseRatio: number; benchmark: string };
  goalAlignment: { score: number; max: 15; label: string; onTrackRatio: number; benchmark: string };
  diversification: { score: number; max: 10; label: string; assetCount: number; benchmark: string };
}

export interface FinancialHealthScore {
  overallScore: number; // 0-100
  tier: 'Needs Attention' | 'Fair' | 'Good' | 'Excellent';
  summary: string;
  breakdown: HealthScoreBreakdown;
  actionableInsights: {
    title: string;
    description: string;
    potentialScoreImpact: number;
    actionLabel: string;
    routeTo: string;
  }[];
}

export type ExpenseCategory =
  | 'Food & Dining'
  | 'Rent & Housing'
  | 'Transport'
  | 'Shopping'
  | 'Bills & Utilities'
  | 'Education & Learning'
  | 'Entertainment'
  | 'Healthcare'
  | 'Investments & SIP'
  | 'Personal Care'
  | 'Other';

export interface Transaction {
  id: string;
  date: string;
  title: string;
  category: ExpenseCategory;
  type: 'expense' | 'income';
  amount: number;
  paymentMethod: 'UPI' | 'Card' | 'NetBanking' | 'Cash' | 'Auto-Debit';
  isRecurring?: boolean;
  platform?: string;
  notes?: string;
}

export interface BudgetCategory {
  category: ExpenseCategory;
  allocatedAmount: number;
  spentAmount: number;
  iconName: string;
}

export interface Goal {
  id: string;
  title: string;
  category: 'Education' | 'Gadgets' | 'Travel' | 'Vehicle' | 'House' | 'Emergency' | 'Wedding' | 'Retirement' | 'Custom';
  targetAmount: number;
  currentAmount: number;
  targetDate: string;
  monthlyContribution: number;
  priority: 'High' | 'Medium' | 'Low';
  status: 'On Track' | 'At Risk' | 'Behind Schedule' | 'Achieved';
  notes?: string;
}

export type AssetClass = 'Equity' | 'Mutual Funds' | 'Debt & FDs' | 'Gold' | 'PPF & NPS' | 'Cash & Bank' | 'Other';

export interface InvestmentHolding {
  id: string;
  name: string;
  symbol?: string;
  assetClass: AssetClass;
  platform: string; // e.g., 'Platform A (Zerodha-mock)', 'Platform B (Groww-mock)', 'SBI Bank'
  investedAmount: number;
  currentValue: number;
  units?: number;
  buyPrice?: number;
  currentPrice?: number;
  returnsPercentage: number;
  annualizedReturn?: number;
  riskRating: 'Low' | 'Medium' | 'High';
  sipActive?: boolean;
  monthlySIPAmount?: number;
}

export interface PortfolioSummary {
  totalInvested: number;
  totalCurrent: number;
  totalGain: number;
  gainPercentage: number;
  allocation: {
    assetClass: AssetClass;
    amount: number;
    percentage: number;
    color: string;
  }[];
  platformBreakdown: {
    platform: string;
    amount: number;
    percentage: number;
  }[];
  insights: {
    type: 'warning' | 'tip' | 'info' | 'positive';
    title: string;
    explanation: string;
    actionText?: string;
  }[];
}

export interface FinancialTerm {
  id: string;
  term: string;
  nativeTerm?: string;
  category: 'Investing' | 'Banking' | 'Economics' | 'Taxation' | 'Personal Finance';
  shortDefinition: string;
  detailedExplanation: string;
  realLifeExample: string;
  whyItMatters: string;
  commonMistakes: string;
  relatedTerms: string[];
}

export interface InvestmentInstrument {
  id: string;
  name: string;
  category: string;
  icon: string;
  riskLevel: 'Very Low' | 'Low' | 'Moderate' | 'High' | 'Very High';
  typicalHorizon: string;
  liquidity: 'High' | 'Medium' | 'Low' | 'Locked-in';
  expectedReturnsRange: string;
  whatItIs: string;
  howReturnsWork: string;
  mainRisks: string[];
  bestSuitedFor: string;
  taxImplications: string;
  minInvestment: string;
}

export interface MarketIndexData {
  symbol: string;
  name: string;
  currentValue: number;
  change: number;
  changePercent: number;
  isPositive: boolean;
  history: { time: string; value: number }[];
}

export interface MarketNewsItem {
  id: string;
  title: string;
  source: string;
  publishedAt: string;
  classification: 'Signal' | 'Noise' | 'Hype Warning';
  classificationReason: string;
  keyTakeaway: string;
  recommendedAction: string;
}

export interface AIMessage {
  id: string;
  sender: 'user' | 'assistant';
  timestamp: string;
  text: string;
  suggestedFollowUps?: string[];
  actionPrompt?: {
    label: string;
    route: string;
  };
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  category: 'budget' | 'goal' | 'sip' | 'security' | 'insight';
  timestamp: string;
  read: boolean;
  actionUrl?: string;
}

export interface AccessibilitySettings {
  highContrast: boolean;
  fontScale: number; // 0.85, 1, 1.15, 1.3
  reducedMotion: boolean;
  screenReaderDescriptions: boolean;
}
