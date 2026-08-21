import React, { createContext, useContext, useState, useEffect } from 'react';
import { AIMessage } from '../types';
import { useAuth } from './AuthContext';
import { useFinancial } from './FinancialContext';
import { useLanguage } from './LanguageContext';
import { generateContextualAIResponse } from '../utils/aiService';

interface AIContextType {
  messages: AIMessage[];
  isThinking: boolean;
  isOpenDrawer: boolean;
  openAIDrawer: () => void;
  closeAIDrawer: () => void;
  toggleAIDrawer: () => void;
  sendMessage: (query: string) => Promise<void>;
  askQuestionWithContext: (query: string) => void;
  clearHistory: () => void;
}

const AIContext = createContext<AIContextType | undefined>(undefined);

export const AIProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentUser } = useAuth();
  const { healthScore, portfolioSummary, goals, transactions } = useFinancial();
  const { language } = useLanguage();

  const [isOpenDrawer, setIsOpenDrawer] = useState<boolean>(false);
  const [isThinking, setIsThinking] = useState<boolean>(false);

  const initialWelcomeMessage: AIMessage = {
    id: 'welcome_msg',
    sender: 'assistant',
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    text: `Namaste ${
      currentUser?.name.split(' ')[0] || 'Investor'
    }! I am **Artha AI**, your personal wealth intelligence assistant.\n\nI have analyzed your financial metrics: your Health Score is **${
      healthScore.overallScore
    }/100** and your monthly surplus is **₹${Math.max(
      0,
      (currentUser?.monthlyIncome || 30000) - (currentUser?.monthlyExpenses || 18000)
    ).toLocaleString('en-IN')}**.\n\nHow can I assist your financial journey today?`,
    suggestedFollowUps: [
      'Can I afford a ₹50,000 laptop?',
      'Why is my health score low?',
      'Explain SIP and Compounding',
      'Analyze my spending habits',
    ],
  };

  const [messages, setMessages] = useState<AIMessage[]>([initialWelcomeMessage]);

  // Update initial message when user changes
  useEffect(() => {
    if (messages.length <= 1 && currentUser) {
      setMessages([
        {
          ...initialWelcomeMessage,
          text: `Namaste ${currentUser.name.split(' ')[0]}! I am **Artha AI**, your personal wealth intelligence assistant.\n\nI have analyzed your financial metrics: your Health Score is **${
            healthScore.overallScore
          }/100** and your monthly surplus is **₹${Math.max(
            0,
            currentUser.monthlyIncome - currentUser.monthlyExpenses
          ).toLocaleString('en-IN')}**.\n\nHow can I assist your financial journey today?`,
        },
      ]);
    }
  }, [currentUser?.id]);

  const sendMessage = async (userQuery: string) => {
    if (!userQuery.trim() || isThinking || !currentUser) return;

    const userMsg: AIMessage = {
      id: `usr_${Date.now()}`,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: userQuery,
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsThinking(true);

    // Simulate AI reasoning delay
    setTimeout(() => {
      const responsePayload = generateContextualAIResponse(userQuery, {
        user: currentUser,
        healthScore,
        portfolio: portfolioSummary,
        goals,
        transactions,
        language,
      });

      const aiMsg: AIMessage = {
        id: `ai_${Date.now()}`,
        sender: 'assistant',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        text: responsePayload.text,
        suggestedFollowUps: responsePayload.suggestedFollowUps,
        actionPrompt: responsePayload.actionPrompt,
      };

      setMessages((prev) => [...prev, aiMsg]);
      setIsThinking(false);
    }, 600);
  };

  const askQuestionWithContext = (query: string) => {
    setIsOpenDrawer(true);
    sendMessage(query);
  };

  const clearHistory = () => {
    setMessages([initialWelcomeMessage]);
  };

  return (
    <AIContext.Provider
      value={{
        messages,
        isThinking,
        isOpenDrawer,
        openAIDrawer: () => setIsOpenDrawer(true),
        closeAIDrawer: () => setIsOpenDrawer(false),
        toggleAIDrawer: () => setIsOpenDrawer((prev) => !prev),
        sendMessage,
        askQuestionWithContext,
        clearHistory,
      }}
    >
      {children}
    </AIContext.Provider>
  );
};

export const useAI = (): AIContextType => {
  const context = useContext(AIContext);
  if (!context) {
    throw new Error('useAI must be used within AIProvider');
  }
  return context;
};
