import { FinancialTerm } from '../types';

export const FINANCIAL_GLOSSARY: FinancialTerm[] = [
  {
    id: 'sip',
    term: 'SIP (Systematic Investment Plan)',
    nativeTerm: 'ನಿಯಮಿತ ಹೂಡಿಕೆ ಯೋಜನೆ / एसआईपी',
    category: 'Investing',
    shortDefinition: 'A disciplined method of investing a fixed amount into mutual funds at regular intervals (monthly/weekly).',
    detailedExplanation:
      'A Systematic Investment Plan (SIP) allows an investor to contribute a small pre-determined amount on a fixed date every month. It builds wealth through the principles of rupee-cost averaging and compounding without needing to time the stock market.',
    realLifeExample:
      'Instead of saving ₹60,000 at the end of the year to buy stocks, you auto-debit ₹5,000 every month on your salary date into a Nifty 50 Index Fund.',
    whyItMatters:
      'It removes emotional bias and FOMO. When markets are down, your ₹5,000 buys more units; when markets are up, your existing units gain value.',
    commonMistakes:
      'Stopping your SIP when the market crashes (which is actually the best time to accumulate cheap units) or starting too many overlapping SIPs in similar funds.',
    relatedTerms: ['CAGR', 'NAV', 'Rupee Cost Averaging', 'Mutual Fund'],
  },
  {
    id: 'cagr',
    term: 'CAGR (Compound Annual Growth Rate)',
    nativeTerm: 'ಸಂಯುಕ್ತ ವಾರ್ಷಿಕ ಬೆಳವಣಿಗೆ ದರ / सीएजीआर',
    category: 'Investing',
    shortDefinition: 'The mean annual growth rate of an investment over a specified period longer than one year.',
    detailedExplanation:
      'CAGR smoothens out the volatility of year-on-year returns to show what constant annual percentage growth would have taken your investment from its beginning balance to its ending balance.',
    realLifeExample:
      'If your ₹1,00,000 grows to ₹1,50,000 over 3 years, the absolute return is 50%, but the annual compounded CAGR is ~14.47% per year.',
    whyItMatters:
      'It allows fair apple-to-apple comparison between mutual funds, gold, fixed deposits, and real estate over identical timeframes.',
    commonMistakes:
      'Confusing absolute returns with annual CAGR. A 100% gain over 10 years sounds huge, but equals a modest ~7.2% CAGR.',
    relatedTerms: ['SIP', 'Compounding', 'NAV', 'Inflation'],
  },
  {
    id: 'nav',
    term: 'NAV (Net Asset Value)',
    nativeTerm: 'ನಿವ್ವಳ ಆಸ್ತಿ ಮೌಲ್ಯ / एनएवी',
    category: 'Investing',
    shortDefinition: 'The per-unit market price of a mutual fund scheme based on the value of its underlying holdings.',
    detailedExplanation:
      'NAV is calculated at the close of every trading day by dividing the total market value of the fund’s securities (minus liabilities and expenses) by the total number of outstanding units.',
    realLifeExample:
      'If a mutual fund holds ₹100 Crore in stocks and has 1 Crore units issued to investors, each unit NAV is ₹100. If you invest ₹5,000, you receive 50 units.',
    whyItMatters:
      'It tells you the exact buy and redeem price for your mutual fund transactions.',
    commonMistakes:
      'Believing a fund with ₹20 NAV is "cheaper" or better than a fund with ₹200 NAV. Both funds will generate identical returns if their underlying portfolio grows by 15%.',
    relatedTerms: ['Mutual Fund', 'Expense Ratio', 'SIP'],
  },
  {
    id: 'expense-ratio',
    term: 'Expense Ratio (TER)',
    nativeTerm: 'ವೆಚ್ಚದ ಅನುಪಾತ / व्यय अनुपात',
    category: 'Investing',
    shortDefinition: 'The annual percentage fee charged by an Asset Management Company (AMC) to manage your mutual fund.',
    detailedExplanation:
      'Total Expense Ratio (TER) covers fund manager compensation, operations, auditing, and marketing. It is automatically deducted daily from the fund’s NAV before reporting returns.',
    realLifeExample:
      'An Active Mutual Fund with a 1.8% expense ratio costs you ₹1,800 every year for every ₹1,00,000 invested, while a Direct Index Fund might only charge 0.1% (₹100).',
    whyItMatters:
      'Over 20 years, a 1.5% difference in expense ratio can eat away up to 25–30% of your total compounded wealth.',
    commonMistakes:
      'Buying "Regular" plans through brokers instead of "Direct" plans. Direct plans have no distributor commissions and save 0.5%–1.2% every single year.',
    relatedTerms: ['NAV', 'Mutual Fund', 'Index Fund'],
  },
  {
    id: 'asset-allocation',
    term: 'Asset Allocation',
    nativeTerm: 'ಆಸ್ತಿ ಹಂಚಿಕೆ / परिसंपत्ति आवंटन',
    category: 'Personal Finance',
    shortDefinition: 'The strategy of dividing your investments among different asset categories like Equities, Debt, Gold, and Cash.',
    detailedExplanation:
      'Asset allocation balances risk and reward by apportioning a portfolio’s assets according to an individual’s goals, risk tolerance, and investment horizon. It is the single biggest determinant of long-term investment success.',
    realLifeExample:
      'A 25-year-old might allocate 70% to Equities for wealth growth, 20% to Fixed Income/PPF for safety, and 10% to Gold as an inflation hedge.',
    whyItMatters:
      'Different asset classes rarely crash at the exact same time. When stocks fall during a recession, Gold and Debt often remain stable or rise.',
    commonMistakes:
      'Putting 100% of money into hot momentum stocks (too risky) or 100% into savings bank accounts (losing money to inflation).',
    relatedTerms: ['Diversification', 'Risk', 'Rebalancing'],
  },
  {
    id: 'compounding',
    term: 'Power of Compounding',
    nativeTerm: 'ಸಂಯೋಜನೆಯ ಶಕ್ತಿ / चक्रवृद्धि का जादू',
    category: 'Personal Finance',
    shortDefinition: 'Earning interest on your initial principal AND on the accumulated interest from previous periods.',
    detailedExplanation:
      'Einstein called compounding the 8th wonder of the world. In finance, your money makes money, and that money makes even more money, resulting in exponential hockey-stick wealth growth over time.',
    realLifeExample:
      'Investing ₹5,000/month from age 20 to 50 (30 yrs) at 12% return grows to ₹1.76 Crore on an investment of just ₹18 Lakhs. The remaining ₹1.58 Cr is pure compounded gains!',
    whyItMatters:
      'Time in the market matters far more than timing the market. Starting 5 years earlier can double your eventual retirement corpus.',
    commonMistakes:
      'Delaying investments until your 30s thinking "I will invest more when my salary is higher." Early small amounts compound far larger.',
    relatedTerms: ['SIP', 'CAGR', 'Inflation'],
  },
  {
    id: 'inflation',
    term: 'Inflation',
    nativeTerm: 'ಹಣದುಬ್ಬರ / मुद्रास्फीति / महंगाई',
    category: 'Economics',
    shortDefinition: 'The rate at which the general level of prices for goods and services rises, eroding purchasing power.',
    detailedExplanation:
      'In India, historical consumer inflation averages around 5% to 7% per year. If your money earns less than inflation, you are effectively becoming poorer each year.',
    realLifeExample:
      'A plate of Idli that cost ₹20 ten years ago now costs ₹50. ₹1 Lakh kept in a zero-interest locker will buy only ₹50,000 worth of groceries after 10 years at 7% inflation.',
    whyItMatters:
      'To build real wealth, your portfolio post-tax returns MUST beat the annual inflation rate by at least 3–5%.',
    commonMistakes:
      'Keeping emergency or long-term funds in a standard 3% savings bank account, assuming "my money is completely safe."',
    relatedTerms: ['CAGR', 'Compounding', 'Fixed Deposit'],
  },
  {
    id: 'emergency-fund',
    term: 'Emergency Fund',
    nativeTerm: 'ತುರ್ತು ನಿಧಿ / आपातकालीन कोष',
    category: 'Personal Finance',
    shortDefinition: 'A dedicated cash buffer covering 3 to 6 months of mandatory living expenses for unforeseen crises.',
    detailedExplanation:
      'An emergency fund is your financial seatbelt. It ensures you never have to break long-term investments, swipe high-interest credit cards, or take emergency personal loans if you lose your job or face medical emergencies.',
    realLifeExample:
      'If your monthly rent, food, bills, and loan EMIs total ₹30,000, your emergency fund should be ₹90,000 to ₹1,80,000 kept in liquid mutual funds and high-interest sweep-in FDs.',
    whyItMatters:
      'Without an emergency fund, a single unexpected hospital bill can force you to sell your stock portfolio at a 20% loss.',
    commonMistakes:
      'Investing your emergency fund in volatile stocks or lock-in instruments like PPF where you cannot withdraw immediately.',
    relatedTerms: ['Liquidity', 'Fixed Deposit', 'Asset Allocation'],
  },
  {
    id: 'index-fund',
    term: 'Index Fund',
    nativeTerm: 'ಸೂಚ್ಯಂಕ ನಿಧಿ / इंडेक्स फंड',
    category: 'Investing',
    shortDefinition: 'A passive mutual fund that replicates the exact stock basket and weightage of a market index like Nifty 50 or Sensex.',
    detailedExplanation:
      'Instead of paying an expensive fund manager to pick winning stocks, an Index Fund automatically buys the top 50 or 30 largest companies in India with ultra-low management costs (often 0.05%–0.2%).',
    realLifeExample:
      'When you buy 1 unit of a Nifty 50 Index Fund, you automatically own a tiny slice of Reliance, TCS, HDFC Bank, Infosys, and 46 other market leaders.',
    whyItMatters:
      'Over 10–15 year periods, more than 80% of active fund managers fail to beat the simple Nifty 50 index after subtracting their fees.',
    commonMistakes:
      'Paying high distributor fees for complicated thematic or sector funds when a basic broad-market index fund provides better risk-adjusted returns.',
    relatedTerms: ['ETF', 'Expense Ratio', 'NAV'],
  },
  {
    id: 'ppf',
    term: 'Public Provident Fund (PPF)',
    nativeTerm: 'ಸಾರ್ವಜನಿಕ ಭವಿಷ್ಯ ನಿಧಿ / पीपीएफ',
    category: 'Banking',
    shortDefinition: 'A government-backed 15-year long-term savings scheme offering guaranteed tax-free returns under EEE status.',
    detailedExplanation:
      'PPF is one of India’s safest sovereign debt investments. It enjoys "Exempt-Exempt-Exempt" (EEE) tax status: investment is tax-deductible under 80C, interest earned is tax-free, and maturity amount is 100% tax-free.',
    realLifeExample:
      'Investing ₹1.5 Lakh every April in PPF yields a guaranteed government-set interest rate (around 7.1%) completely free of income tax.',
    whyItMatters:
      'It acts as the risk-free, non-market-linked debt bedrock of an Indian citizen’s retirement portfolio.',
    commonMistakes:
      'Depositing after the 5th of the month (which forfeits that entire month’s interest calculation) or treating PPF as a short-term savings account.',
    relatedTerms: ['NPS', 'Fixed Deposit', 'Asset Allocation'],
  },
  {
    id: 'nps',
    term: 'National Pension System (NPS)',
    nativeTerm: 'ರಾಷ್ಟ್ರೀಯ ಪಿಂಚಣಿ ವ್ಯವಸ್ಥೆ / एनपीएस',
    category: 'Personal Finance',
    shortDefinition: 'A voluntary defined-contribution pension scheme regulated by PFRDA for systematic retirement wealth creation.',
    detailedExplanation:
      'NPS lets you invest in a customized mix of Equities (up to 75%), Corporate Bonds, and Govt Securities with rock-bottom fund management charges (under 0.09%) plus an exclusive ₹50,000 additional tax deduction under 80CCD(1B).',
    realLifeExample:
      'Salaried individuals can claim tax deductions up to ₹2 Lakhs (1.5L in 80C + 50k in 80CCD) while building a low-cost pension pot.',
    whyItMatters:
      'It forces long-term retirement discipline with institutional grade low-fee fund management.',
    commonMistakes:
      'Ignoring the 60-year lock-in requirement or choosing 100% government debt when you are in your 20s and need equity growth.',
    relatedTerms: ['PPF', 'Compounding', 'Asset Allocation'],
  },
  {
    id: 'sovereign-gold-bond',
    term: 'Sovereign Gold Bond (SGB)',
    nativeTerm: 'ಸರ್ಕಾರಿ ಚಿನ್ನದ ಬಾಂಡ್ / सॉवरेन गोल्ड बॉन्ड',
    category: 'Investing',
    shortDefinition: 'Government securities denominated in grams of gold issued by RBI, paying 2.5% annual interest + gold price gains.',
    detailedExplanation:
      'SGBs are the smartest way to hold gold in India. Unlike physical jewelry, they have zero making charges, zero storage risk, earn 2.5% annual cash interest, and are 100% capital-gains tax-free on 8-year maturity.',
    realLifeExample:
      'If you buy 10 grams of SGB at ₹6,500/g (₹65,000), you receive ₹1,625 direct cash into your bank every year plus whatever gold price appreciates to at maturity.',
    whyItMatters:
      'It turns an unproductive physical metal into a cash-flow-generating, tax-exempt asset.',
    commonMistakes:
      'Buying physical gold with 15–20% making charges for pure investment purposes instead of paper/digital gold instruments.',
    relatedTerms: ['Asset Allocation', 'Inflation', 'ETF'],
  },
  {
    id: 'volatility',
    term: 'Volatility & Beta',
    nativeTerm: 'ಅಸ್ಥಿರತೆ / अस्थिरता',
    category: 'Economics',
    shortDefinition: 'The rate and magnitude of upward or downward price swings of a financial asset over time.',
    detailedExplanation:
      'Volatility measures how wildly an asset’s price moves. High volatility means higher rapid gains and steeper temporary drops. In equity markets, volatility is the price of admission for superior long-term returns.',
    realLifeExample:
      'A Small Cap fund might surge +40% in a bull year and drop -30% in a bear market, whereas an FD offers zero volatility but lower returns.',
    whyItMatters:
      'Understanding volatility prevents panic-selling when your portfolio temporarily drops during macro market cycles.',
    commonMistakes:
      'Equating temporary market volatility with permanent loss of capital.',
    relatedTerms: ['Risk', 'CAGR', 'Bull Market'],
  },
  {
    id: 'rupee-cost-averaging',
    term: 'Rupee Cost Averaging',
    nativeTerm: 'ರೂಪಾಯಿ ವೆಚ್ಚ ಸರಾಸರಿ / रुपया लागत औसत',
    category: 'Investing',
    shortDefinition: 'Investing fixed amounts regularly so you automatically buy more units when prices are low and fewer when prices are high.',
    detailedExplanation:
      'Rupee cost averaging eliminates the need to forecast market tops or bottoms. By investing constant Rupee amounts, your average purchase cost per unit drops during market downturns.',
    realLifeExample:
      'In Month 1 at ₹100 NAV, ₹2,000 buys 20 units. In Month 2 during a dip at ₹50 NAV, ₹2,000 buys 40 units. Average cost is ₹66.6, lower than the arithmetic average of ₹75.',
    whyItMatters:
      'It turns market crashes into great accumulation opportunities for long-term wealth builders.',
    commonMistakes:
      'Pausing SIPs when markets correct, defeating the exact mathematical benefit of averaging.',
    relatedTerms: ['SIP', 'NAV', 'Compounding'],
  },
  {
    id: 'liquidity',
    term: 'Liquidity',
    nativeTerm: 'ದ್ರವ್ಯತೆ / तरलता',
    category: 'Banking',
    shortDefinition: 'How easily and quickly an asset can be converted into ready cash without losing its market value.',
    detailedExplanation:
      'Cash and liquid mutual funds have high liquidity (accessible within 24 hours), whereas real estate has low liquidity (can take months to sell at market price).',
    realLifeExample:
      'Money in your Savings Bank or Liquid Fund is ultra-liquid. A plot of land or 15-year PPF account has low/zero short-term liquidity.',
    whyItMatters:
      'You must match each financial goal’s timeline with the corresponding liquidity of the investment instrument.',
    commonMistakes:
      'Putting money you need for college fees in 6 months into illiquid real estate or high-volatility small-cap stocks.',
    relatedTerms: ['Emergency Fund', 'Fixed Deposit'],
  },
];
