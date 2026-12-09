import { User } from '../App';
import { useState } from 'react';
import { ChefHat, ArrowRight } from 'lucide-react';

interface LoginScreenProps {
  onLogin: (user: User) => void;
  onForgotPassword: () => void;
  onSignUp: () => void;
  onPrivacy?: () => void;
  onTerms?: () => void;
  onBackToHome?: () => void;
}

export function LoginScreen({ onLogin, onForgotPassword, onSignUp, onPrivacy, onTerms, onBackToHome }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  // بيانات الحساب التجريبي
  const DEMO_EMAIL = 'demo@mouniratp.shop';
  const DEMO_PASSWORD = '123456';

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    // التحقق من الحساب التجريبي فقط
    if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
      const demoUser: User = {
        name: 'فاطمة أحمد',
        email: DEMO_EMAIL,
        photoURL: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop'
      };
      
      // محاكاة تأخير API
      setTimeout(() => {
        onLogin(demoUser);
      }, 500);
    } else {
      setError('بيانات الدخول غير صحيحة. الرجاء استخدام إنشاء حساب جديد.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-900 via-red-900 to-orange-900 flex items-center justify-center p-4 relative overflow-hidden" dir="rtl">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-yellow-500/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-red-500/10 rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-md w-full relative z-10">
        {/* Back to Home Button */}
        {onBackToHome && (
          <button
            onClick={onBackToHome}
            className="mb-4 text-orange-200 hover:text-white flex items-center gap-2 transition-colors bg-white/10 hover:bg-white/20 backdrop-blur-sm px-4 py-2 rounded-xl"
          >
            <ArrowRight className="w-5 h-5" />
            <span>العودة للموقع</span>
          </button>
        )}
        
        {/* Logo & Branding */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-orange-500 to-red-600 rounded-3xl shadow-2xl mb-4 transform hover:scale-105 transition-transform">
            <ChefHat className="w-12 h-12 text-white" strokeWidth={2.5} />
          </div>
          <h1 className="text-white text-3xl mb-2">Mounira TP</h1>
          <p className="text-orange-200">أطيب الأكلات المنزلية التقليدية</p>
        </div>

        {/* Login Card */}
        <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/20">
          <h2 className="text-gray-800 text-center mb-6">تسجيل الدخول</h2>

          <form onSubmit={handleLogin} className="space-y-5">
            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border-r-4 border-red-500 rounded-xl p-4 flex items-start gap-3">
                <span className="text-red-500 text-xl">⚠️</span>
                <p className="text-sm text-red-700 flex-1">{error}</p>
              </div>
            )}

            {/* Email */}
            <div>
              <label className="block text-sm text-gray-700 mb-2 pr-1">البريد الإلكتروني</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@email.com"
                className="w-full bg-gray-50/50 backdrop-blur-sm rounded-2xl py-4 px-5 border-2 border-gray-200 focus:border-orange-500 focus:bg-white focus:outline-none transition-all"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm text-gray-700 mb-2 pr-1">كلمة المرور</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-gray-50/50 backdrop-blur-sm rounded-2xl py-4 px-5 border-2 border-gray-200 focus:border-orange-500 focus:bg-white focus:outline-none transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPassword ? '👁️' : '👁️‍🗨️'}
                </button>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input type="checkbox" className="rounded border-gray-300 text-orange-500 focus:ring-orange-500" />
                <span className="text-gray-600 group-hover:text-gray-800 transition-colors">تذكرني</span>
              </label>
              <button type="button" className="text-orange-600 hover:text-orange-700 transition-colors" onClick={onForgotPassword}>
                نسيت كلمة المرور؟
              </button>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-orange-600 via-red-600 to-red-700 hover:from-orange-700 hover:via-red-700 hover:to-red-800 text-white rounded-2xl py-4 px-6 transition-all shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <span className="flex items-center justify-center gap-2">
                <span>تسجيل الدخول</span>
                <span>←</span>
              </span>
            </button>
          </form>

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <div className="relative flex justify-center">
              <span className="px-4 bg-white text-gray-400 text-sm">أو</span>
            </div>
          </div>

          {/* Sign Up Link */}
          <div className="text-center">
            <p className="text-gray-600 text-sm">
              ليس لديك حساب؟{' '}
              <button className="text-orange-600 hover:text-orange-700 font-medium transition-colors" onClick={onSignUp}>
                إنشاء حساب جديد
              </button>
            </p>
          </div>
        </div>

        {/* Footer Links */}
        <div className="mt-6 text-center space-y-2">
          <div className="flex items-center justify-center gap-4 text-sm">
            <button onClick={onPrivacy} className="text-orange-200 hover:text-white transition-colors">
              سياسة الخصوصية
            </button>
            <span className="text-orange-300">•</span>
            <button onClick={onTerms} className="text-orange-200 hover:text-white transition-colors">
              شروط الاستخدام
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}