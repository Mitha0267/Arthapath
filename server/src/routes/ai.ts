import { Router, Request, Response } from 'express';

const router = Router();

router.post('/query', (req: Request, res: Response) => {
  const { query = '', context = {} } = req.body;
  const q = query.toLowerCase().trim();

  let responseText = '';
  let suggestedFollowUps = [
    'Can I afford a ₹50,000 laptop?',
    'Why is my health score 72?',
    'Explain SIP compounding',
  ];

  if (q.includes('laptop') || q.includes('afford')) {
    responseText = `**DATA**: Based on your monthly surplus, purchasing a ₹50,000 gadget represents ~2 months of savings.\n\n**INSIGHT**: Rather than dipping into emergency funds or taking costly EMIs, earmarking ₹5,000/month in your 'My Goals' tab reaches your target in 10 months debt-free.\n\n**ACTION**: Create a dedicated goal in ArthaWise.`;
    suggestedFollowUps = ['How to build emergency buffer?', 'What if I pay via EMI?'];
  } else if (q.includes('sip') || q.includes('compound')) {
    responseText = `**DATA**: Regular SIPs leverage Rupee-Cost Averaging across market cycles.\n\n**INSIGHT**: ₹3,000/month invested for 10 years at 12% CAGR generates ~₹6.9 Lakhs on ₹3.6 Lakhs invested.\n\n**ACTION**: Review your mutual fund holdings in the Portfolio tab.`;
    suggestedFollowUps = ['Which mutual funds for beginners?', 'Explain Expense Ratio'];
  } else {
    responseText = `**DATA**: Analyzing your personal wealth metrics.\n\n**INSIGHT**: Maintain at least 3 months of living expenses in liquid funds while automating monthly SIPs for long-term goals.\n\n**ACTION**: Check the What-If Simulator to explore potential compounding outcomes.`;
  }

  res.json({
    text: responseText,
    suggestedFollowUps,
    disclaimer: 'Artha AI provides educational insights and does not replace certified SEBI financial advice.',
  });
});

export default router;
