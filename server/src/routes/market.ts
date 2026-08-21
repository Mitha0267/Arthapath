import { Router, Request, Response } from 'express';

const router = Router();

const simulatedIndices = [
  {
    symbol: 'NIFTY 50',
    name: 'NSE Nifty 50',
    currentValue: 24823.15,
    change: 142.6,
    changePercent: 0.58,
    isPositive: true,
  },
  {
    symbol: 'SENSEX',
    name: 'BSE Sensex',
    currentValue: 81332.72,
    change: 478.35,
    changePercent: 0.59,
    isPositive: true,
  },
  {
    symbol: 'NIFTY BANK',
    name: 'Nifty Bank',
    currentValue: 51240.8,
    change: -98.2,
    changePercent: -0.19,
    isPositive: false,
  },
  {
    symbol: 'GOLD MCX',
    name: 'Gold 24K (10g)',
    currentValue: 71850.0,
    change: 320.0,
    changePercent: 0.45,
    isPositive: true,
  },
  {
    symbol: '10Y G-SEC',
    name: '10-Yr Govt Bond Yield',
    currentValue: 6.88,
    change: -0.03,
    changePercent: -0.43,
    isPositive: true,
  },
];

const signalVsNoiseNews = [
  {
    id: 'news_1',
    title: 'RBI Keeps Repo Rate Steady at 6.5%; Focus on Disinflation',
    source: 'Financial Express / RBI Press Release',
    publishedAt: 'Today, 11:30 AM',
    classification: 'Signal',
    classificationReason:
      'Macroeconomic policy decisions directly impact bank FD rates and borrowing costs.',
    keyTakeaway: 'Fixed deposit rates remain stable.',
    recommendedAction: 'Maintain disciplined asset allocation.',
  },
  {
    id: 'news_2',
    title: 'Penny Stock Surges 280% After Viral Social Media Video',
    source: 'Finfluencer Social Buzz',
    publishedAt: 'Today, 09:15 AM',
    classification: 'Hype Warning',
    classificationReason:
      'Classic pump and dump trap. Micro-cap illiquid stocks carry extreme downside risk.',
    keyTakeaway: 'Past 10-day price surges without earnings growth carry catastrophic risk.',
    recommendedAction: 'Avoid completely.',
  },
];

router.get('/indices', (req: Request, res: Response) => {
  res.json({
    indices: simulatedIndices,
    isSimulated: true,
    disclaimer: 'Simulated market information for educational purposes.',
  });
});

router.get('/signal-vs-noise', (req: Request, res: Response) => {
  res.json({
    news: signalVsNoiseNews,
    totalCount: signalVsNoiseNews.length,
  });
});

export default router;
