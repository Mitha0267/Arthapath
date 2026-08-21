import React, { useState, useRef, useEffect } from 'react';
import { useAI } from '../context/AIContext';
import { useAuth } from '../context/AuthContext';
import { useFinancial } from '../context/FinancialContext';
import { useLanguage } from '../context/LanguageContext';
import {
  Sparkles,
  Send,
  Bot,
  User,
  RefreshCw,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { formatINR } from '../utils/formatters';

interface AIAssistantPageProps {
  onNavigate: (route: string) => void;
}

export const AIAssistantPage: React.FC<AIAssistantPageProps> = ({ onNavigate }) => {
  const { messages, isThinking, sendMessage, clearHistory } = useAI();
  const { currentUser } = useAuth();
  const { healthScore, netWorth, totalMonthlyExpenses } = useFinancial();
  const { t } = useLanguage();

  const [inputVal, setInputVal] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isThinking]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim() || isThinking) return;
    const q = inputVal;
    setInputVal('');
    sendMessage(q);
  };

  const promptCategories = [
    {
      category: '🛍️ Affordability & Purchase Feasibility',
      prompts: [
        'Can I afford a ₹50,000 laptop?',
        'How will buying a ₹15,000 gadget affect my emergency runway?',
        'Is No-Cost EMI better than paying upfront from savings?',
      ],
    },
    {
      category: '📈 Portfolio & Risk Intelligence',
      prompts: [
        'Why is my financial health score 72?',
        'Explain my current portfolio asset allocation and risk level',
        'Am I taking too much risk for my age and horizon?',
      ],
    },
    {
      category: '🎯 Goal Planning & Compounding',
      prompts: [
        'What happens if I increase my monthly SIP by ₹2,000?',
        'How much should I save each month for higher education?',
        'Explain the difference between SIP and Lump-sum investing',
      ],
    },
  ];

  return (
    <div className="space-y-6 max-w-5xl mx-auto h-[calc(100vh-100px)] flex flex-col justify-between">
      {/* Top Banner */}
      <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-soft flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-royal to-brand-700 flex items-center justify-center text-white shadow-card">
            <Sparkles className="w-6 h-6 text-amber-accent" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-black text-slate-900">Artha AI Financial Copilot</h1>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                Contextual Intelligence
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Personal wealth advisor aware of your actual savings, expenses, goals, and risk profile.
            </p>
          </div>
        </div>

        <button
          onClick={clearHistory}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 hover:bg-sand-100 text-xs font-semibold text-slate-600 transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Clear Chat</span>
        </button>
      </div>

      {/* Live Context Dashboard Ribbon */}
      <div className="bg-sand-200/90 px-5 py-2.5 rounded-2xl border border-slate-200/80 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-700">
        <span>
          User: <strong>{currentUser?.name}</strong> ({currentUser?.persona})
        </span>
        <span>
          Net Worth: <strong>{formatINR(netWorth)}</strong>
        </span>
        <span>
          Health Score: <strong>{healthScore.overallScore}/100</strong>
        </span>
        <span>
          Risk Profile: <strong>{currentUser?.riskCategory}</strong>
        </span>
        <span>
          Monthly Expenses: <strong>{formatINR(totalMonthlyExpenses)}</strong>
        </span>
      </div>

      {/* Main Conversation Box */}
      <div className="flex-1 bg-white rounded-3xl border border-slate-200 shadow-soft p-5 overflow-y-auto space-y-4 my-3">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {msg.sender === 'assistant' && (
              <div className="w-8 h-8 rounded-full bg-royal text-white flex items-center justify-center flex-shrink-0 mt-1">
                <Bot className="w-4 h-4 text-amber-accent" />
              </div>
            )}

            <div
              className={`max-w-[80%] rounded-2xl p-4 text-xs leading-relaxed shadow-sm ${
                msg.sender === 'user'
                  ? 'bg-royal text-white rounded-br-none'
                  : 'bg-sand-50 text-slate-800 border border-slate-200/80 rounded-bl-none'
              }`}
            >
              <div className="whitespace-pre-line space-y-1">
                {msg.text.split('\n\n').map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              {msg.actionPrompt && (
                <button
                  onClick={() => onNavigate(msg.actionPrompt!.route)}
                  className="mt-3 flex items-center gap-1.5 px-3 py-1.5 bg-royal text-white rounded-lg font-bold text-[11px] hover:bg-royal-dark transition-all"
                >
                  <span>{msg.actionPrompt.label}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}

              {msg.suggestedFollowUps && msg.suggestedFollowUps.length > 0 && (
                <div className="mt-3 pt-3 border-t border-slate-200/60 space-y-1.5">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">
                    Suggested Next Questions:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {msg.suggestedFollowUps.map((fu, fIdx) => (
                      <button
                        key={fIdx}
                        onClick={() => sendMessage(fu)}
                        className="text-[11px] text-royal bg-emerald-50 hover:bg-emerald-100 border border-emerald-200/60 rounded-full px-2.5 py-1 text-left transition-colors font-medium"
                      >
                        {fu}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {msg.sender === 'user' && (
              <div className="w-8 h-8 rounded-full bg-slate-200 text-slate-700 flex items-center justify-center flex-shrink-0 mt-1">
                <User className="w-4 h-4" />
              </div>
            )}
          </div>
        ))}

        {isThinking && (
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-royal text-white flex items-center justify-center">
              <Bot className="w-4 h-4 text-amber-accent" />
            </div>
            <div className="bg-sand-50 border border-slate-200 px-4 py-2.5 rounded-2xl rounded-bl-none text-xs text-slate-600 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-royal animate-bounce" />
              <span className="w-2 h-2 rounded-full bg-royal animate-bounce delay-100" />
              <span className="w-2 h-2 rounded-full bg-royal animate-bounce delay-200" />
              <span className="ml-1 font-medium">Artha AI is analyzing your financial metrics...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Prompt Cards Carousel */}
      <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-soft overflow-x-auto no-scrollbar flex items-center gap-2">
        {promptCategories.flatMap((cat) =>
          cat.prompts.map((prompt, idx) => (
            <button
              key={`${cat.category}-${idx}`}
              onClick={() => sendMessage(prompt)}
              className="whitespace-nowrap px-3 py-1.5 rounded-full bg-sand-100 hover:bg-emerald-50 hover:text-royal hover:border-royal text-slate-700 border border-slate-200 text-xs font-semibold transition-all flex-shrink-0"
            >
              {prompt}
            </button>
          ))
        )}
      </div>

      {/* Input Box */}
      <form onSubmit={handleSend} className="pt-2">
        <div className="flex items-center gap-2 bg-white rounded-2xl p-2 border border-slate-300 focus-within:border-royal focus-within:ring-2 focus-within:ring-royal/10 shadow-soft">
          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder={t('ai.placeholder', 'Ask Artha AI anything (e.g. Can I afford a ₹50,000 laptop?)...')}
            className="flex-1 bg-transparent px-3 py-2 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="submit"
            disabled={!inputVal.trim() || isThinking}
            className="px-5 py-2.5 rounded-xl bg-royal text-white font-bold text-xs hover:bg-royal-dark disabled:opacity-40 transition-colors flex items-center gap-1.5 shadow-sm"
          >
            <span>Ask Copilot</span>
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex items-center justify-center gap-1.5 mt-2 text-[11px] text-slate-400">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          <span>{t('ai.disclaimer', 'Artha AI provides educational insights and does not provide formal SEBI registered investment advice.')}</span>
        </div>
      </form>
    </div>
  );
};
