import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile, UserPersona, RiskCategory } from '../types';
import { DEMO_USERS, FullDemoUser } from '../data/demoProfiles';

interface AuthContextType {
  currentUser: UserProfile | null;
  isAuthenticated: boolean;
  currentPersonaId: string;
  login: (email: string) => Promise<boolean>;
  demoLogin: (personaId?: string) => void;
  signup: (data: Partial<UserProfile>) => Promise<boolean>;
  verifyOTP: (otp: string) => Promise<boolean>;
  updateProfile: (data: Partial<UserProfile>) => void;
  logout: () => void;
  resetDemoData: () => void;
  availableDemoPersonas: { id: string; name: string; age: number; persona: UserPersona; income: number; avatar: string }[];
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentPersonaId, setCurrentPersonaId] = useState<string>(() => {
    return localStorage.getItem('arthawise_persona_id') || 'ananya';
  });

  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() => {
    const savedUser = localStorage.getItem('arthawise_current_user');
    if (savedUser) {
      try {
        return JSON.parse(savedUser);
      } catch {
        return DEMO_USERS.ananya.profile;
      }
    }
    return DEMO_USERS.ananya.profile;
  });

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('arthawise_current_user', JSON.stringify(currentUser));
      localStorage.setItem('arthawise_persona_id', currentPersonaId);
    } else {
      localStorage.removeItem('arthawise_current_user');
    }
  }, [currentUser, currentPersonaId]);

  const demoLogin = (personaId: string = 'ananya') => {
    const demoData: FullDemoUser = DEMO_USERS[personaId] || DEMO_USERS.ananya;
    setCurrentPersonaId(personaId);
    setCurrentUser(demoData.profile);
    // Reset or load corresponding data in localStorage
    localStorage.setItem('arthawise_transactions', JSON.stringify(demoData.transactions));
    localStorage.setItem('arthawise_goals', JSON.stringify(demoData.goals));
    localStorage.setItem('arthawise_holdings', JSON.stringify(demoData.holdings));
    localStorage.setItem('arthawise_budgets', JSON.stringify(demoData.budgets));
    localStorage.setItem('arthawise_notifications', JSON.stringify(demoData.notifications));
    window.dispatchEvent(new Event('arthawise_data_changed'));
  };

  const login = async (email: string): Promise<boolean> => {
    // Simple simulated login
    demoLogin('ananya');
    return true;
  };

  const signup = async (data: Partial<UserProfile>): Promise<boolean> => {
    const newUser: UserProfile = {
      id: `user_${Date.now()}`,
      name: data.name || 'New Investor',
      email: data.email || 'investor@arthawise.in',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
      age: data.age || 22,
      persona: data.persona || 'student',
      monthlyIncome: data.monthlyIncome || 30000,
      monthlyExpenses: data.monthlyExpenses || 18000,
      currentSavings: data.currentSavings || 50000,
      currentInvestments: data.currentInvestments || 20000,
      monthlySIP: data.monthlySIP || 3000,
      emergencyFundAmount: data.emergencyFundAmount || 30000,
      dependents: data.dependents || 0,
      experienceLevel: data.experienceLevel || 'beginner',
      timeHorizonYears: data.timeHorizonYears || 5,
      riskScore: 60,
      riskCategory: 'Moderate',
      onboardingCompleted: true,
      preferredLanguage: 'en',
      createdAt: new Date().toISOString(),
    };
    setCurrentUser(newUser);
    setCurrentPersonaId('custom');
    return true;
  };

  const verifyOTP = async (otp: string): Promise<boolean> => {
    return otp.length === 4 || otp.length === 6;
  };

  const updateProfile = (data: Partial<UserProfile>) => {
    if (!currentUser) return;
    const updated = { ...currentUser, ...data };
    setCurrentUser(updated);
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('arthawise_current_user');
  };

  const resetDemoData = () => {
    demoLogin('ananya');
  };

  const availableDemoPersonas = [
    {
      id: 'ananya',
      name: 'Ananya Sharma',
      age: 21,
      persona: 'student' as UserPersona,
      income: 25000,
      avatar: DEMO_USERS.ananya.profile.avatar,
    },
    {
      id: 'rajesh',
      name: 'Rajesh Nair',
      age: 32,
      persona: 'professional' as UserPersona,
      income: 145000,
      avatar: DEMO_USERS.rajesh.profile.avatar,
    },
    {
      id: 'priya',
      name: 'Priya Deshmukh',
      age: 27,
      persona: 'self_employed' as UserPersona,
      income: 85000,
      avatar: DEMO_USERS.priya.profile.avatar,
    },
  ];

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        isAuthenticated: !!currentUser,
        currentPersonaId,
        login,
        demoLogin,
        signup,
        verifyOTP,
        updateProfile,
        logout,
        resetDemoData,
        availableDemoPersonas,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
