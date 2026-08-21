import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { FinancialProvider } from './context/FinancialContext';
import { LanguageProvider } from './context/LanguageContext';
import { AccessibilityProvider } from './context/AccessibilityContext';
import { AIProvider } from './context/AIContext';

import { Header } from './components/layout/Header';
import { Sidebar } from './components/layout/Sidebar';
import { MobileNav } from './components/layout/MobileNav';
import { ArthaAIDrawer } from './components/ai/ArthaAIDrawer';

import { SplashPage } from './pages/SplashPage';
import { LoginPage } from './pages/LoginPage';
import { SignUpPage } from './pages/SignUpPage';
import { OTPVerifyPage } from './pages/OTPVerifyPage';
import { OnboardingPage } from './pages/OnboardingPage';
import { RiskProfilePage } from './pages/RiskProfilePage';
import { HealthScorePage } from './pages/HealthScorePage';
import { DashboardPage } from './pages/DashboardPage';
import { BudgetPage } from './pages/BudgetPage';
import { SpendAnalysisPage } from './pages/SpendAnalysisPage';
import { SavingsPlannerPage } from './pages/SavingsPlannerPage';
import { GoalsPage } from './pages/GoalsPage';
import { WhatIfSimulatorPage } from './pages/WhatIfSimulatorPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { InvestmentExplorerPage } from './pages/InvestmentExplorerPage';
import { MarketInsightsPage } from './pages/MarketInsightsPage';
import { MoneyAcademyPage } from './pages/MoneyAcademyPage';
import { AIAssistantPage } from './pages/AIAssistantPage';
import { ProfilePage } from './pages/ProfilePage';

const AppContent: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const [currentRoute, setCurrentRoute] = useState<string>('/dashboard');

  const navigate = (route: string) => {
    setCurrentRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Auth pages (no main sidebar/header)
  if (currentRoute === '/splash') {
    return <SplashPage onNavigate={navigate} />;
  }
  if (currentRoute === '/login') {
    return <LoginPage onNavigate={navigate} />;
  }
  if (currentRoute === '/signup') {
    return <SignUpPage onNavigate={navigate} />;
  }
  if (currentRoute === '/otp-verify') {
    return <OTPVerifyPage onNavigate={navigate} />;
  }
  if (currentRoute === '/onboarding') {
    return <OnboardingPage onNavigate={navigate} />;
  }

  return (
    <div className="min-h-screen bg-sand-100 flex flex-col selection:bg-brand-100 selection:text-brand-900">
      {/* Top Header */}
      <Header onNavigate={navigate} activeRoute={currentRoute} />

      <div className="flex flex-1">
        {/* Left Desktop Sidebar */}
        <Sidebar activeRoute={currentRoute} onNavigate={navigate} />

        {/* Main Content View */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 pb-24 lg:pb-8 overflow-y-auto max-w-7xl w-full mx-auto">
          {currentRoute === '/dashboard' && <DashboardPage onNavigate={navigate} />}
          {currentRoute === '/risk-profile' && <RiskProfilePage onNavigate={navigate} />}
          {currentRoute === '/health-score' && <HealthScorePage onNavigate={navigate} />}
          {currentRoute === '/budget' && <BudgetPage onNavigate={navigate} />}
          {currentRoute === '/spend-analysis' && <SpendAnalysisPage onNavigate={navigate} />}
          {currentRoute === '/savings' && <SavingsPlannerPage onNavigate={navigate} />}
          {currentRoute === '/goals' && <GoalsPage onNavigate={navigate} />}
          {(currentRoute === '/simulator' || currentRoute === '/what-if') && (
            <WhatIfSimulatorPage onNavigate={navigate} />
          )}
          {currentRoute === '/portfolio' && <PortfolioPage onNavigate={navigate} />}
          {currentRoute === '/explorer' && <InvestmentExplorerPage onNavigate={navigate} />}
          {currentRoute === '/market' && <MarketInsightsPage onNavigate={navigate} />}
          {currentRoute === '/academy' && <MoneyAcademyPage onNavigate={navigate} />}
          {currentRoute === '/ai' && <AIAssistantPage onNavigate={navigate} />}
          {currentRoute === '/profile' && <ProfilePage onNavigate={navigate} />}
        </main>
      </div>

      {/* Mobile Navigation Bar */}
      <MobileNav activeRoute={currentRoute} onNavigate={navigate} />

      {/* Floating / Drawer Artha AI Copilot */}
      <ArthaAIDrawer onNavigate={navigate} />
    </div>
  );
};

export function App() {
  return (
    <LanguageProvider>
      <AccessibilityProvider>
        <AuthProvider>
          <FinancialProvider>
            <AIProvider>
              <AppContent />
            </AIProvider>
          </FinancialProvider>
        </AuthProvider>
      </AccessibilityProvider>
    </LanguageProvider>
  );
}

export default App;
