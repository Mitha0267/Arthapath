import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { ShieldCheck, ArrowRight } from 'lucide-react';

interface OTPVerifyPageProps {
  onNavigate: (route: string) => void;
}

export const OTPVerifyPage: React.FC<OTPVerifyPageProps> = ({ onNavigate }) => {
  const { verifyOTP } = useAuth();
  const [otp, setOtp] = useState(['4', '9', '2', '0']);
  const [loading, setLoading] = useState(false);

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await verifyOTP(otp.join(''));
    setLoading(false);
    onNavigate('/onboarding');
  };

  return (
    <div className="min-h-screen bg-sand-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-card border border-slate-200 p-8 space-y-6 text-center">
        <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto">
          <ShieldCheck className="w-6 h-6" />
        </div>

        <div className="space-y-1">
          <h2 className="text-2xl font-black text-slate-900">Verify OTP</h2>
          <p className="text-xs text-slate-500">
            We've sent a 4-digit verification code to your registered email
          </p>
        </div>

        <form onSubmit={handleVerify} className="space-y-6">
          <div className="flex justify-center gap-3">
            {otp.map((digit, idx) => (
              <input
                key={idx}
                type="text"
                maxLength={1}
                value={digit}
                onChange={(e) => {
                  const val = e.target.value;
                  const newOtp = [...otp];
                  newOtp[idx] = val;
                  setOtp(newOtp);
                }}
                className="w-12 h-14 text-center text-xl font-bold rounded-2xl border-2 border-slate-200 focus:border-royal focus:outline-none bg-sand-50"
              />
            ))}
          </div>

          <p className="text-[11px] text-slate-400">
            Hackathon Demo Mode: Pre-filled code <strong>4920</strong>
          </p>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-royal hover:bg-royal-dark text-white font-bold text-sm shadow-card hover:shadow-lg transition-all flex items-center justify-center gap-2"
          >
            <span>{loading ? 'Verifying...' : 'Verify & Proceed to Onboarding'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
