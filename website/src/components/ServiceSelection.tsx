import { ServiceType } from '../App';
import { ChefHat, Cake, Soup, CheckCircle2, ArrowLeft, Sparkles, Award } from 'lucide-react';

interface ServiceSelectionProps {
  onSelectService: (service: ServiceType) => void;
}

export function ServiceSelection({ onSelectService }: ServiceSelectionProps) {
  const services = [
    {
      id: 'main-dishes' as ServiceType,
      name: 'أطباق رئيسية',
      icon: ChefHat,
      description: 'أشهى الأطباق المنزلية التقليدية',
      price: 'من 50 ريال',
      gradient: 'from-red-500 to-red-600',
      iconBg: 'bg-red-100',
      iconColor: 'text-red-600',
      features: ['كبسة لحم', 'مندي دجاج', 'مظبي غنم', 'أرز بخاري']
    },
    {
      id: 'desserts' as ServiceType,
      name: 'حلويات شرقية',
      icon: Cake,
      description: 'أحلى الحلويات المنزلية الطازجة',
      price: 'من 30 ريال',
      gradient: 'from-pink-500 to-pink-600',
      iconBg: 'bg-pink-100',
      iconColor: 'text-pink-600',
      features: ['كنافة بالقشطة', 'بسبوسة', 'أم علي', 'معمول']
    },
    {
      id: 'appetizers' as ServiceType,
      name: 'مقبلات وسلطات',
      icon: Soup,
      description: 'مقبلات طازجة ولذيذة',
      price: 'من 20 ريال',
      gradient: 'from-orange-500 to-orange-600',
      iconBg: 'bg-orange-100',
      iconColor: 'text-orange-600',
      features: ['سمبوسة لحم', 'فلافل', 'حمص بالطحينة', 'متبل']
    }
  ];

  return (
    <div className="p-4 pb-24 bg-gradient-to-br from-orange-50 via-red-50 to-yellow-50 min-h-screen" dir="rtl">
      {/* Header with gradient card */}
      <div className="relative bg-gradient-to-br from-orange-600 via-red-600 to-red-700 rounded-3xl p-6 mb-6 shadow-2xl overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-20 translate-x-20"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-16 -translate-x-16"></div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-white text-2xl">قائمة الطعام المنزلي</h2>
              <p className="text-orange-100 text-sm">اختر ما تشتهيه من طعام منزلي تقليدي</p>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-5">
        {services.map(service => {
          const IconComponent = service.icon;
          return (
            <div
              key={service.id}
              onClick={() => onSelectService(service.id)}
              className="group bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all cursor-pointer transform hover:scale-[1.02] active:scale-[0.98] border border-gray-100"
            >
              <div className={`bg-gradient-to-br ${service.gradient} p-6 relative overflow-hidden`}>
                <div className="absolute top-0 left-0 w-40 h-40 bg-white/10 rounded-full -translate-x-20 -translate-y-20"></div>
                <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/10 rounded-full translate-x-16 translate-y-16"></div>
                
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-3xl flex items-center justify-center transform group-hover:scale-110 transition-transform">
                      <IconComponent className="w-8 h-8 text-white" strokeWidth={2.5} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-white mb-2 text-xl">{service.name}</h3>
                      <p className="text-sm text-white/90 leading-relaxed">{service.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="bg-white/15 backdrop-blur-sm px-4 py-2.5 rounded-2xl border border-white/20">
                      <p className="text-white/90 text-xs mb-0.5">ابتداءً من</p>
                      <p className="text-white font-bold text-lg">{service.price}</p>
                    </div>
                    <button className="bg-white hover:bg-white/95 px-6 py-3 rounded-2xl text-sm transition-all text-gray-800 font-medium shadow-lg flex items-center gap-2 transform group-hover:scale-105">
                      <span>اطلب الآن</span>
                      <ArrowLeft className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Award className={`w-5 h-5 ${service.iconColor}`} />
                  <p className="text-sm text-gray-700 font-medium">الأطباق المتوفرة</p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {service.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2.5 bg-gray-50 rounded-xl p-3 hover:bg-gray-100 transition-colors">
                      <div className={`w-6 h-6 ${service.iconBg} rounded-lg flex items-center justify-center flex-shrink-0`}>
                        <CheckCircle2 className={`w-3.5 h-3.5 ${service.iconColor}`} strokeWidth={2.5} />
                      </div>
                      <span className="text-sm text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 relative bg-gradient-to-br from-green-500 via-green-600 to-teal-600 rounded-3xl p-6 shadow-2xl overflow-hidden">
        <div className="absolute top-0 left-0 w-32 h-32 bg-white/10 rounded-full -translate-x-16 -translate-y-16"></div>
        <div className="absolute bottom-0 right-0 w-24 h-24 bg-white/10 rounded-full translate-x-12 translate-y-12"></div>
        
        <div className="relative z-10 flex items-start gap-4">
          <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center flex-shrink-0">
            <span className="text-3xl">🍽️</span>
          </div>
          <div>
            <h4 className="text-white font-medium mb-2">جميع الأطباق طازجة ومحضرة منزلياً</h4>
            <p className="text-sm text-white/90 leading-relaxed">
              نستخدم أجود المكونات الطازجة ونحضر الطعام بنفس الطريقة المنزلية التقليدية لنضمن لك أفضل مذاق
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}