import { User } from '../App';
import { UserCircle, HelpCircle, FileText, Shield, LogOut, Trash2, ChevronLeft, Star, Award, Globe } from 'lucide-react';

interface ProfileProps {
  user: User;
  onLogout: () => void;
  onAccountInfo: () => void;
  onSettings: () => void;
  onHelp: () => void;
  onPrivacy: () => void;
  onTerms: () => void;
  onDeleteAccount: () => void;
}

export function Profile({ user, onLogout, onAccountInfo, onSettings, onHelp, onPrivacy, onTerms, onDeleteAccount }: ProfileProps) {
  return (
    <div className="p-4 pb-24 bg-gradient-to-br from-slate-50 to-blue-50 min-h-screen" dir="rtl">
      {/* Profile Header */}
      <div className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-purple-700 rounded-3xl p-6 mb-6 shadow-2xl overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-12 -translate-x-12"></div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-6">
            <div className="relative">
              <img 
                src={user.photoURL} 
                alt={user.name}
                className="w-24 h-24 rounded-full border-4 border-white/30 shadow-xl"
              />
              <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-green-500 rounded-full border-4 border-blue-700 flex items-center justify-center">
                <span className="text-xs">✓</span>
              </div>
            </div>
            <div className="flex-1">
              <h2 className="text-white mb-1 text-2xl">{user.name}</h2>
              <p className="text-blue-100 text-sm mb-2">{user.email}</p>
              <div className="flex items-center gap-2">
                <div className="bg-yellow-400/20 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1.5">
                  <Star className="w-4 h-4 text-yellow-300 fill-yellow-300" />
                  <span className="text-xs text-yellow-100 font-medium">عضو مميز</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-2">
                <Award className="w-5 h-5 text-white" />
              </div>
              <p className="text-white text-sm">نقاط الولاء</p>
              <p className="text-2xl text-white font-bold mt-1">250</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-2">
                <span className="text-xl">🎯</span>
              </div>
              <p className="text-white text-sm">طلبات مكتملة</p>
              <p className="text-2xl text-white font-bold mt-1">12</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-2">
                <span className="text-xl">⏱️</span>
              </div>
              <p className="text-white text-sm">منذ الانضمام</p>
              <p className="text-2xl text-white font-bold mt-1">6</p>
              <p className="text-xs text-blue-100">أشهر</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mb-6">
        <h3 className="text-gray-800 mb-3 pr-1 flex items-center gap-2">
          <span>⚡</span>
          إجراءات سريعة
        </h3>
        <div className="grid grid-cols-2 gap-3">
          <button 
            onClick={onAccountInfo}
            className="bg-white rounded-2xl p-4 shadow-md border border-gray-100 hover:shadow-xl hover:scale-105 transition-all active:scale-95"
          >
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-3">
              <UserCircle className="w-6 h-6 text-blue-600" />
            </div>
            <p className="text-gray-800 text-sm font-medium text-center">معلومات الحساب</p>
          </button>
          
          <button 
            onClick={onHelp}
            className="bg-white rounded-2xl p-4 shadow-md border border-gray-100 hover:shadow-xl hover:scale-105 transition-all active:scale-95"
          >
            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mx-auto mb-3">
              <HelpCircle className="w-6 h-6 text-orange-600" />
            </div>
            <p className="text-gray-800 text-sm font-medium text-center">المساعدة والدعم</p>
          </button>
        </div>
      </div>

      {/* Settings Menu */}
      <div className="mb-6">
        <h3 className="text-gray-800 mb-3 pr-1 flex items-center gap-2">
          <span>⚙️</span>
          الإعدادات والخصوصية
        </h3>
        <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
          <button 
            onClick={onTerms}
            className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors border-b border-gray-100"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                <FileText className="w-5 h-5 text-purple-600" />
              </div>
              <span className="text-gray-800 font-medium">الشروط والأحكام</span>
            </div>
            <ChevronLeft className="w-5 h-5 text-gray-400" />
          </button>
          
          <button 
            onClick={onPrivacy}
            className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                <Shield className="w-5 h-5 text-green-600" />
              </div>
              <span className="text-gray-800 font-medium">سياسة الخصوصية</span>
            </div>
            <ChevronLeft className="w-5 h-5 text-gray-400" />
          </button>
        </div>
      </div>

      {/* App Info */}
      <div className="bg-gradient-to-r from-orange-50 to-blue-50 rounded-2xl p-5 mb-6 border border-orange-100/50">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-gray-500" />
              <span className="text-gray-600">الإصدار</span>
            </div>
            <span className="text-gray-800 font-medium">1.0.0</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <span className="text-lg">🌐</span>
              <span className="text-gray-600">اللغة</span>
            </div>
            <span className="text-gray-800 font-medium">العربية</span>
          </div>
        </div>
      </div>

      {/* Logout Button */}
      <button
        onClick={onLogout}
        className="w-full bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white rounded-2xl py-4 flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-xl font-medium mb-3 transform hover:scale-[1.02] active:scale-[0.98]"
      >
        <LogOut className="w-5 h-5" />
        <span>تسجيل الخروج</span>
      </button>

      {/* Delete Account Button */}
      <button
        onClick={onDeleteAccount}
        className="w-full bg-white hover:bg-red-50 text-gray-600 hover:text-red-600 rounded-2xl py-4 flex items-center justify-center gap-2 transition-all border-2 border-gray-200 hover:border-red-300 font-medium transform hover:scale-[1.02] active:scale-[0.98]"
      >
        <Trash2 className="w-5 h-5" />
        <span>حذف الحساب نهائياً</span>
      </button>

      {/* Footer */}
      <div className="mt-6 text-center">
        <p className="text-xs text-gray-500">
          © 2024 Rayan Dev. جميع الحقوق محفوظة
        </p>
        <p className="text-xs text-gray-400 mt-1">
          rayandev.shop
        </p>
      </div>
    </div>
  );
}