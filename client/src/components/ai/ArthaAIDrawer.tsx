import React, { useState, useRef, useEffect } from 'react';
import { useAI } from '../../context/AIContext';
import { useAuth } from '../../context/AuthContext';
import { useFinancial } from '../../context/FinancialContext';
import { useLanguage } from '../../context/LanguageContext';
import {
  Sparkles,
  X,
  Send,
  Bot,
  User,
  ArrowRight,
  RefreshCw,
  HelpCircle,
  ShieldCheck,
  TrendingUp,
  CreditCard,
  Target,
} from 'lucide-react';

export const ArthaAIDrawer: React.FC<{ onNavigate?: (route: string) => void }> = ({ onNavigate }) => {
  const {
    messages,
    isThinking,
    isOpenDrawer,
    closeAIDrawer,
    toggleAIDrawer,
    sendMessage,
    clearHistory,
  } = useAI();
  const { currentUser } = useAuth();
  const { healthScore, netWorth, totalMonthlyExpenses } = useFinancial();
  const { t } = useLanguage();

  const [inputVal, setInputVal] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpenDrawer) {
      scrollToBottom();
    }
  }, [messages, isThinking, isOpenDrawer]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim() || isThinking) return;
    const query = inputVal;
    setInputVal('');
    sendMessage(query);
  };

  const handleChipClick = (promptText: string) => {
    sendMessage(promptText);
  };

  const quickPromptChips = [
    { label: t('ai.chips.laptop', 'Can I afford a ₹50,000 laptop?'), icon: CreditCard },
    { label: t('ai.chips.healthScore', 'Why is my Health Score 72?'), icon: ShieldCheck },
    { label: t('ai.chips.sip', 'Explain SIP compounding'), icon: TrendingUp },
    { label: t('ai.chips.spending', 'Analyze my monthly spending'), icon: Target },
  ];

  return (
    <>
      {/* Floating Action Button */}
      <button
        onClick={toggleAIDrawer}
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 px-4 py-3.5 rounded-full bg-gradient-to-r from-royal to-brand-700 text-white shadow-elevated hover:shadow-2xl hover:scale-105 transition-all duration-300 group border border-emerald-400/30"
        aria-label="Open Artha AI Assistant"
      >
        <div className="relative flex items-center justify-center">
          <Sparkles className="w-5 h-5 animate-pulse text-amber-accent" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-amber-accent rounded-full animate-ping" />
        </div>
        <span className="font-bold text-sm tracking-wide">Artha AI</span>
      </button>

      {/* Backdrop */}
      {isOpenDrawer && (
        <div
          onClick={closeAIDrawer}
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 transition-opacity"
        />
      )}

      {/* Side Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-[480px] bg-white z-50 shadow-2xl flex flex-col transform transition-transform duration-300 ease-in-out ${
          isOpenDrawer ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="p-4 bg-gradient-to-r from-royal to-royal-dark text-white flex items-center justify-between border-b border-emerald-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center border border-white/20">
              <Sparkles className="w-5 h-5 text-amber-accent" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-bold text-base">Artha AI Assistant</h2>
                <span className="text-[10px] font-semibold bg-emerald-500/30 text-emerald-200 px-2 py-0.5 rounded-full border border-emerald-400/30">
                  Context Aware
                </span>
              </div>
              <p className="text-xs text-emerald-100/80">
                Indian WealthTech Intelligence Copilot
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={clearHistory}
              title="Reset Chat"
              className="p-2 text-emerald-200 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            <button
              onClick={closeAIDrawer}
              className="p-2 text-emerald-200 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* User Context Ribbon */}
        <div className="bg-sand-200 px-4 py-2 border-b border-slate-200 flex items-center justify-between text-[11px] text-slate-700">
          <span>
            Context: <strong>{currentUser?.name.split(' ')[0]}</strong> ({currentUser?.persona})
          </span>
          <span>
            Health Score: <strong>{healthScore.overallScore}/100</strong>
          </span>
          <span>
            Risk: <strong>{currentUser?.riskCategory}</strong>
          </span>
        </div>

        {/* Message Thread */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-sand-50">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-3 ${
                msg.sender === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {msg.sender === 'assistant' && (
                <div className="w-8 h-8 rounded-full bg-royal text-white flex-shrink-0 flex items-center justify-center mt-1">
                  <Bot className="w-4 h-4 text-amber-accent" />
                </div>
              )}

              <div
                className={`max-w-[85%] rounded-2xl p-4 text-xs leading-relaxed shadow-sm ${
                  msg.sender === 'user'
                    ? 'bg-royal text-white rounded-br-none'
                    : 'bg-white text-slate-800 border border-slate-200/80 rounded-bl-none'
                }`}
              >
                <div className="whitespace-pre-line font-normal space-y-1">
                  {msg.text.split('\n\n').map((paragraph, idx) => {
                    return (
                      <p key={idx} className="mb-1.5">
                        {paragraph}
                      </p>
                    );
                  })}
                </div>

                {msg.actionPrompt && (
                  <button
                    onClick={() => {
                      if (onNavigate) onNavigate(msg.actionPrompt!.route);
                      closeAIDrawer();
                    }}
                    className="mt-3 flex items-center gap-1.5 px-3 py-1.5 bg-royal text-white rounded-lg font-semibold text-[11px] hover:bg-royal-dark transition-all"
                  >
                    <span>{msg.actionPrompt.label}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}

                {msg.suggestedFollowUps && msg.suggestedFollowUps.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-slate-100 space-y-1.5">
                    <span className="text-[10px] font-bold text-slate-500 uppercase">
                      Suggested Follow-ups:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {msg.suggestedFollowUps.map((followUp, fIdx) => (
                        <button
                          key={fIdx}
                          onClick={() => handleChipClick(followUp)}
                          className="text-[11px] text-royal bg-emerald-50 hover:bg-emerald-100 border border-emerald-200/60 rounded-full px-2.5 py-1 text-left transition-colors"
                        >
                          {followUp}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {msg.sender === 'user' && (
                <div className="w-8 h-8 rounded-full bg-slate-200 text-slate-700 flex-shrink-0 flex items-center justify-center mt-1">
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
              <div className="bg-white border border-slate-200 px-4 py-2.5 rounded-2xl rounded-bl-none text-xs text-slate-600 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-royal animate-bounce" />
                <span className="w-2 h-2 rounded-full bg-royal animate-bounce delay-100" />
                <span className="w-2 h-2 rounded-full bg-royal animate-bounce delay-200" />
                <span className="ml-1 font-medium">Artha AI is analyzing your finances...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Prompt Chips */}
        <div className="p-2.5 bg-white border-t border-slate-100">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {quickPromptChips.map((chip, idx) => {
              const Icon = chip.icon;
              return (
                <button
                  key={idx}
                  onClick={() => handleChipClick(chip.label)}
                  className="whitespace-nowrap flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-medium bg-sand-200 hover:bg-brand-50 hover:text-royal text-slate-700 border border-slate-200/80 transition-colors flex-shrink-0"
                >
                  <Icon className="w-3 h-3 text-royal" />
                  <span>{chip.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSend} className="p-3 bg-white border-t border-slate-200">
          <div className="flex items-center gap-2 bg-sand-100 rounded-xl p-1.5 border border-slate-300/80 focus-within:border-royal focus-within:ring-2 focus-within:ring-royal/10 transition-all">
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder={t('ai.placeholder', 'Ask Artha AI (e.g. Can I afford a ₹50,000 laptop?)...')}
              className="flex-1 bg-transparent px-3 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none"
            />
            <button
              type="submit"
              disabled={!inputVal.trim() || isThinking}
              className="p-2 rounded-lg bg-royal text-white hover:bg-royal-dark disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center justify-center gap-1.5 mt-2 text-[10px] text-slate-400 text-center">
            <ShieldCheck className="w-3 h-3 text-emerald-600" />
            <span>{t('ai.disclaimer', 'Artha AI provides educational insights and is not a SEBI registered investment advisor.')}</span>
          </div>
        </form>
      </div>
    </>
  );
};
