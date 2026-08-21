import { MarketIndexData, MarketNewsItem } from '../types';

export const SIMULATED_MARKET_INDICES: MarketIndexData[] = [
  {
    symbol: 'NIFTY 50',
    name: 'NSE Nifty 50 Index',
    currentValue: 24823.15,
    change: 142.6,
    changePercent: 0.58,
    isPositive: true,
    history: [
      { time: '09:15', value: 24680 },
      { time: '10:30', value: 24720 },
      { time: '11:45', value: 24710 },
      { time: '13:00', value: 24790 },
      { time: '14:15', value: 24810 },
      { time: '15:30', value: 24823.15 },
    ],
  },
  {
    symbol: 'SENSEX',
    name: 'BSE Sensex Index',
    currentValue: 81332.72,
    change: 478.35,
    changePercent: 0.59,
    isPositive: true,
    history: [
      { time: '09:15', value: 80850 },
      { time: '10:30', value: 81020 },
      { time: '11:45', value: 80980 },
      { time: '13:00', value: 81210 },
      { time: '14:15', value: 81290 },
      { time: '15:30', value: 81332.72 },
    ],
  },
  {
    symbol: 'NIFTY BANK',
    name: 'Nifty Banking Sector',
    currentValue: 51240.8,
    change: -98.2,
    changePercent: -0.19,
    isPositive: false,
    history: [
      { time: '09:15', value: 51340 },
      { time: '10:30', value: 51290 },
      { time: '11:45', value: 51180 },
      { time: '13:00', value: 51210 },
      { time: '14:15', value: 51260 },
      { time: '15:30', value: 51240.8 },
    ],
  },
  {
    symbol: 'GOLD MCX',
    name: 'Gold (10 Grams / 24K)',
    currentValue: 71850.0,
    change: 320.0,
    changePercent: 0.45,
    isPositive: true,
    history: [
      { time: '09:15', value: 71530 },
      { time: '10:30', value: 71600 },
      { time: '11:45', value: 71680 },
      { time: '13:00', value: 71750 },
      { time: '14:15', value: 71820 },
      { time: '15:30', value: 71850 },
    ],
  },
  {
    symbol: '10Y G-SEC',
    name: '10-Year Govt Bond Yield',
    currentValue: 6.88,
    change: -0.03,
    changePercent: -0.43,
    isPositive: true,
    history: [
      { time: '09:15', value: 6.91 },
      { time: '10:30', value: 6.90 },
      { time: '11:45', value: 6.89 },
      { time: '13:00', value: 6.88 },
      { time: '14:15', value: 6.88 },
      { time: '15:30', value: 6.88 },
    ],
  },
];

export const SIGNAL_VS_NOISE_NEWS: MarketNewsItem[] = [
  {
    id: 'news_1',
    title: 'RBI Keeps Repo Rate Steady at 6.5%; Focus Remains on Disinflation Trajectory',
    source: 'Financial Express / RBI Press Release',
    publishedAt: 'Today, 11:30 AM',
    classification: 'Signal',
    classificationReason:
      'Macroeconomic policy decisions directly impact bank FD interest rates, home loan EMIs, and corporate borrowing costs. This is fundamental structural data.',
    keyTakeaway:
      'Fixed deposit interest rates will remain stable near current levels for the next 3–6 months.',
    recommendedAction:
      'Lock in good fixed deposit rates or continue disciplined debt/equity SIPs without altering long-term asset allocation.',
  },
  {
    id: 'news_2',
    title: 'Penny Stock Surges 280% in 10 Days After Viral Social Media Video Claiming Next Multibagger!',
    source: 'Finfluencer Social Buzz / Unverified Channel',
    publishedAt: 'Today, 09:15 AM',
    classification: 'Hype Warning',
    classificationReason:
      'Classic "Pump and Dump" hype cycle. Micro-cap illiquid stocks are artificially promoted to retail investors through social media before early promoters dump their shares.',
    keyTakeaway:
      'Past rapid 10-day price surges without audited quarterly revenue growth carry catastrophic downside risk.',
    recommendedAction:
      'Avoid completely. Never invest hard-earned money based on viral social media tips, Telegram groups, or speculative videos.',
  },
  {
    id: 'news_3',
    title: 'Global Tech Volatility Triggers 0.8% Intra-day Correction in Indian IT Stocks',
    source: 'Economic Times',
    publishedAt: 'Yesterday, 03:45 PM',
    classification: 'Noise',
    classificationReason:
      'Daily sub-1% price fluctuations caused by global sentiment swings are ordinary market breathing. They do not alter the 5-year compounding potential of top IT firms.',
    keyTakeaway:
      'Short-term daily price wiggles create emotional anxiety but have zero mathematical impact on a 10-year SIP portfolio.',
    recommendedAction:
      'Ignore short-term daily headlines. Maintain your scheduled auto-debit SIP without checking your portfolio every hour.',
  },
  {
    id: 'news_4',
    title: 'Indian Mutual Fund Industry SIP Inflows Hit Record ₹23,000+ Crore in Single Month',
    source: 'AMFI Monthly Data Report',
    publishedAt: '2 days ago',
    classification: 'Signal',
    classificationReason:
      'Domestic institutional liquidity provides a massive permanent cushion against foreign investor sell-offs, establishing structural retail participation.',
    keyTakeaway:
      'India’s retail investment culture is maturing into disciplined long-term wealth compounding.',
    recommendedAction:
      'Stay disciplined in your existing SIPs and benefit from India’s long-term economic growth story.',
  },
];
