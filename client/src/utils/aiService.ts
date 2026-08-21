import { UserProfile, FinancialHealthScore, PortfolioSummary, Goal, Transaction, LanguageCode } from '../types';
import { formatINR } from './formatters';

export interface AIResponsePayload {
  text: string;
  suggestedFollowUps: string[];
  actionPrompt?: {
    label: string;
    route: string;
  };
}

export function generateContextualAIResponse(
  userQuery: string,
  context: {
    user: UserProfile;
    healthScore: FinancialHealthScore;
    portfolio: PortfolioSummary;
    goals: Goal[];
    transactions: Transaction[];
    language: LanguageCode;
  }
): AIResponsePayload {
  const query = userQuery.toLowerCase().trim();
  const { user, healthScore, portfolio, goals, transactions, language } = context;

  const totalExpense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
  const monthlySurplus = Math.max(0, user.monthlyIncome - totalExpense);
  const runwayMonths = totalExpense > 0 ? (user.currentSavings / totalExpense).toFixed(1) : '3.0';

  // 1. Laptop / Affordability Question
  if (query.includes('laptop') || query.includes('afford') || query.includes('buy')) {
    const itemCost = 50000;
    const canAffordCash = user.currentSavings > itemCost * 1.5;
    const monthsToSave = Math.ceil(itemCost / Math.max(2000, monthlySurplus * 0.5));

    if (language === 'kn') {
      return {
        text: `**ಡೇಟಾ**: ನಿಮ್ಮ ಮಾಸಿಕ ಉಳಿತಾಯ ${formatINR(monthlySurplus)} ಮತ್ತು ಪ್ರಸ್ತುತ ಉಳಿತಾಯ ${formatINR(user.currentSavings)}.\n\n**ವಿಶ್ಲೇಷಣೆ**: ನಿಮ್ಮ ತುರ್ತು ನಿಧಿಯನ್ನು ಮುಟ್ಟದೆ ₹50,000 ಲ್ಯಾಪ್‌ಟಾಪ್ ಖರೀದಿಸಲು, ನಿಮ್ಮ ಮಾಸಿಕ ಉಳಿತಾಯದಿಂದ ₹5,000 ಮೀಸಲಿಟ್ಟರೆ ${monthsToSave} ತಿಂಗಳಲ್ಲಿ ಖರೀದಿಸಬಹುದು.\n\n**ಶಿಫಾರಸು**: ತುರ್ತು ನಿಧಿಯನ್ನು ಮುರಿಯಬೇಡಿ ಅಥವಾ ದುಬಾರಿ ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್ ಇಎಂಐ ತೆಗೆದುಕೊಳ್ಳಬೇಡಿ. ಲ್ಯಾಪ್‌ಟಾಪ್‌ಗಾಗಿ 'My Goals' ನಲ್ಲಿ ಹೊಸ ಗುರಿ ರಚಿಸಿ.`,
        suggestedFollowUps: ['ಲ್ಯಾಪ್‌ಟಾಪ್ ಗುರಿ ರಚಿಸುವುದು ಹೇಗೆ?', 'ನನ್ನ ತುರ್ತು ನಿಧಿ ಎಷ್ಟಿರಬೇಕು?', 'ಇಎಂಐ vs ಉಳಿಸಿ ಖರೀದಿಸುವುದು'],
        actionPrompt: { label: 'ಲ್ಯಾಪ್‌ಟಾಪ್ ಗುರಿ ರಚಿಸಿ', route: '/goals' },
      };
    }

    if (language === 'hi') {
      return {
        text: `**डेटा**: आपकी मासिक बचत ${formatINR(monthlySurplus)} और कुल बचत ${formatINR(user.currentSavings)} है।\n\n**विश्लेषण**: अपनी इमरजेंसी सेविंग्स को सुरक्षित रखते हुए, यदि आप प्रति माह ₹5,000 अलग रखते हैं, तो आप ${monthsToSave} महीनों में ₹50,000 का लैपटॉप खरीद सकते हैं।\n\n**सलाह**: इमरजेंसी फंड से पैसे न निकालें। 'My Goals' में लैपटॉप के लिए एक नया लक्ष्य जोड़ें।`,
        suggestedFollowUps: ['लैपटॉप लक्ष्य कैसे बनाएं?', 'इमरजेंसी फंड कितना होना चाहिए?', 'ईएमआई बनाम बचत'],
        actionPrompt: { label: 'नया लक्ष्य जोड़ें', route: '/goals' },
      };
    }

    return {
      text: `**DATA**: Your monthly surplus is **${formatINR(monthlySurplus)}** and liquid savings are **${formatINR(user.currentSavings)}** (covering ~${runwayMonths} months of living expenses).\n\n**EXPLANATION**: A ₹50,000 gadget represents ${( (50000 / user.monthlyIncome) * 100 ).toFixed(0)}% of your monthly income.\n\n**INSIGHT**: ${
        canAffordCash
          ? `While you have sufficient cash balance, paying ₹50,000 upfront would temporarily reduce your emergency buffer.`
          : `Buying upfront right now would strain your emergency liquidity.`
      } By earmarking **₹${Math.min(monthlySurplus, 5000)}/month**, you can purchase it debt-free in **${monthsToSave} months**.\n\n**ACTION**: Create a dedicated gadget goal in your **My Goals** tab rather than taking high-cost credit card EMIs.`,
      suggestedFollowUps: [
        'Create a Laptop Goal with ₹5,000/mo SIP',
        'What if I buy on No-Cost EMI?',
        'How does this affect my Health Score?',
      ],
      actionPrompt: {
        label: 'Create Laptop Goal',
        route: '/goals',
      },
    };
  }

  // 2. Financial Health Score Question
  if (query.includes('health score') || query.includes('score low') || query.includes('score')) {
    return {
      text: `**DATA**: Your current Financial Health Score is **${healthScore.overallScore}/100** (${healthScore.tier}).\n\n**BREAKDOWN**:\n- Savings Rate: ${healthScore.breakdown.savingsRate.score}/20 (${healthScore.breakdown.savingsRate.current}%)\n- Emergency Buffer: ${healthScore.breakdown.emergencyFund.score}/20 (${healthScore.breakdown.emergencyFund.runwayMonths} months)\n- Investment Discipline: ${healthScore.breakdown.investmentConsistency.score}/20\n- Spending Discipline: ${healthScore.breakdown.spendingDiscipline.score}/15\n\n**INSIGHT**: Your emergency fund buffer is the primary factor limiting your score. Reaching 3 to 6 months of expenses will significantly enhance your financial resilience.\n\n**ACTION**: Allocate an additional ₹1,500/month to your liquid emergency savings to gain **+8 points**!`,
      suggestedFollowUps: [
        'How to build my emergency fund faster?',
        'Where should I park emergency cash?',
        'Analyze my spending habits',
      ],
      actionPrompt: {
        label: 'View Health Score Deep Dive',
        route: '/health-score',
      },
    };
  }

  // 3. SIP & Compounding Explanation
  if (query.includes('sip') || query.includes('cagr') || query.includes('compound')) {
    return {
      text: `**DATA**: You currently invest **${formatINR(user.monthlySIP)}/month** in SIPs.\n\n**EXPLANATION**: A Systematic Investment Plan (SIP) automatically invests a fixed sum into mutual funds every month. It uses **Rupee Cost Averaging**—buying more fund units when prices drop and fewer units when prices rise.\n\n**INSIGHT**: If you invest **${formatINR(user.monthlySIP)}/month** for **10 years** at a realistic 12% CAGR, you will invest **${formatINR(user.monthlySIP * 120)}** and accumulate approximately **${formatINR(user.monthlySIP * 230, true)}**! The compounding snowball effect multiplies significantly in years 6–10.\n\n**ACTION**: Try our **What-If Simulator** to see how stepping up your SIP by just ₹1,000/year supercharges your retirement corpus.`,
      suggestedFollowUps: [
        'What if I increase SIP by ₹2,000?',
        'Which mutual funds are best for beginners?',
        'Explain Expense Ratio and NAV',
      ],
      actionPrompt: {
        label: 'Open What-If Simulator',
        route: '/simulator',
      },
    };
  }

  // 4. Portfolio & Diversification Question
  if (query.includes('portfolio') || query.includes('diversif') || query.includes('risk')) {
    const topAsset = portfolio.allocation[0] || { assetClass: 'Mutual Funds', percentage: 50 };
    return {
      text: `**DATA**: Total Consolidated Portfolio is **${formatINR(portfolio.totalCurrent)}** with an overall gain of **+${portfolio.gainPercentage.toFixed(1)}%**.\n\n**ASSET ALLOCATION**:\n${portfolio.allocation
        .map((a) => `• ${a.assetClass}: ${a.percentage}% (${formatINR(a.amount)})`)
        .join('\n')}\n\n**INSIGHT**: Your risk profile is **${user.riskCategory}**. Your largest holding is in **${topAsset.assetClass} (${topAsset.percentage}%)**. ${
        topAsset.percentage > 60
          ? `You have a slight over-concentration in equities compared to your target allocation.`
          : `Your asset mix is well-balanced across growth and stability instruments.`
      }\n\n**ACTION**: Maintain a 5%–10% allocation in Sovereign Gold or Fixed Income to cushion market drawdowns.`,
      suggestedFollowUps: [
        'How to rebalance my portfolio?',
        'Explain Sovereign Gold Bonds (SGB)',
        'Check Signal vs Noise on market news',
      ],
      actionPrompt: {
        label: 'View Consolidated Portfolio',
        route: '/portfolio',
      },
    };
  }

  // 5. Spending & Expense Analysis
  if (query.includes('spend') || query.includes('expense') || query.includes('budget')) {
    return {
      text: `**DATA**: Your total monthly expenses stand at **${formatINR(totalExpense)}** against an income of **${formatINR(user.monthlyIncome)}** (Expense Ratio: ${((totalExpense / user.monthlyIncome) * 100).toFixed(0)}%).\n\n**KEY OBSERVATION**: Food & Dining and Shopping represent the largest variable expenses.\n\n**INSIGHT**: Reducing discretionary weekend dining by just 15% (saving ~₹1,200/month) creates an additional **₹14,400 per year** that could fund your emergency buffer.\n\n**ACTION**: Set category limits in the **Budget** tab to get automated alerts before you overspend.`,
      suggestedFollowUps: [
        'Set up a dining budget limit',
        'Show my weekend vs weekday spending',
        'How much should I save for emergency?',
      ],
      actionPrompt: {
        label: 'Manage Budget & Limits',
        route: '/budget',
      },
    };
  }

  // Default General Financial Copilot Guidance
  return {
    text: `**DATA**: Hello ${user.name.split(' ')[0]}! Based on your profile (${user.persona}, ${user.riskCategory} risk profile, Health Score: ${healthScore.overallScore}/100).\n\n**FINANCIAL WISDOM**: Sound wealth creation follows 4 golden milestones:\n1. **Protect**: Build a 3-month emergency fund in liquid instruments.\n2. **Insure**: Maintain adequate term and health insurance.\n3. **Grow**: Invest disciplined monthly SIPs in broad-market index funds.\n4. **Optimize**: Minimize high expense ratios and avoid speculative hype.\n\nHow can I help you optimize your personal finances today?`,
    suggestedFollowUps: [
      'Can I afford a ₹50,000 laptop?',
      'Why is my Health Score 72?',
      'Explain SIP compounding',
      'Analyze my portfolio risk',
    ],
  };
}
