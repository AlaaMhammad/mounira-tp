import { Order } from '../App';
import { 
  ArrowRight, 
  UtensilsCrossed, 
  Cake, 
  Cookie, 
  MapPin, 
  Calendar, 
  Clock, 
  DollarSign, 
  User,
  Phone,
  CheckCircle2,
  AlertCircle,
  Loader2,
  PackageCheck
} from 'lucide-react';

interface OrderTrackingProps {
  order: Order;
  onBack: () => void;
}

export function OrderTracking({ order, onBack }: OrderTrackingProps) {
  // تحديد اسم الخدمة
  const getServiceName = (type: string) => {
    switch(type) {
      case 'main-dishes': return 'أطباق رئيسية';
      case 'desserts': return 'حلويات';
      case 'appetizers': return 'مقبلات';
      default: return 'طعام';
    }
  };

  // تحديد أيقونة الخدمة
  const getServiceIcon = (type: string) => {
    switch(type) {
      case 'main-dishes': return <UtensilsCrossed className="w-8 h-8 text-orange-600" strokeWidth={2.5} />;
      case 'desserts': return <Cake className="w-8 h-8 text-pink-600" strokeWidth={2.5} />;
      case 'appetizers': return <Cookie className="w-8 h-8 text-orange-600" strokeWidth={2.5} />;
      default: return <UtensilsCrossed className="w-8 h-8" />;
    }
  };

  // تحديد لون الخدمة
  const getServiceColor = (type: string) => {
    switch(type) {
      case 'main-dishes': return { bg: 'bg-orange-100', text: 'text-orange-600', gradient: 'from-orange-600 to-orange-700' };
      case 'desserts': return { bg: 'bg-pink-100', text: 'text-pink-600', gradient: 'from-pink-500 to-pink-600' };
      case 'appetizers': return { bg: 'bg-orange-100', text: 'text-orange-600', gradient: 'from-orange-500 to-yellow-600' };
      default: return { bg: 'bg-gray-100', text: 'text-gray-600', gradient: 'from-gray-600 to-gray-700' };
    }
  };

  const serviceColor = getServiceColor(order.serviceType);

  // حساب المجموع مع الضريبة
  const totalWithTax = (order.price * 1.15).toFixed(2);
  const tax = (order.price * 0.15).toFixed(2);

  // تحديد حالة المراحل
  const steps = [
    { 
      id: 1, 
      title: 'تم استلام الطلب', 
      description: 'تم استلام طلبك بنجاح',
      completed: true,
      icon: CheckCircle2
    },
    { 
      id: 2, 
      title: 'جاري التحضير', 
      description: 'يتم تحضير طلبك الآن',
      completed: order.status !== 'pending',
      icon: AlertCircle
    },
    { 
      id: 3, 
      title: 'في الطريق', 
      description: 'مندوب التوصيل في الطريق إليك',
      completed: order.status === 'in-progress' || order.status === 'completed',
      icon: Loader2
    },
    { 
      id: 4, 
      title: 'تم التوصيل', 
      description: 'تم توصيل الطلب بنجاح',
      completed: order.status === 'completed',
      icon: PackageCheck
    }
  ];

  // معلومات المندوب التجريبية
  const deliveryInfo = {
    name: 'خالد أحمد السعيد',
    phone: '+966 50 123 4567',
    rating: 4.9,
    photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Khalid'
  };

  return (
    <div className="pb-24" dir="rtl">
      {/* Header */}
      <div className={`bg-gradient-to-r ${serviceColor.gradient} text-white pt-6 pb-6 px-4 rounded-b-3xl shadow-xl relative overflow-hidden`}>
        <div className="absolute top-0 left-0 w-40 h-40 bg-white/10 rounded-full -translate-x-20 -translate-y-20 blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/10 rounded-full translate-x-16 translate-y-16 blur-2xl"></div>
        
        <div className="relative z-10">
          <button 
            onClick={onBack}
            className="mb-4 flex items-center gap-2 text-white/90 hover:text-white transition-colors bg-white/20 hover:bg-white/30 backdrop-blur-sm px-4 py-2 rounded-xl"
          >
            <ArrowRight className="w-5 h-5" />
            <span>رجوع</span>
          </button>
          
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center shadow-lg">
              {getServiceIcon(order.serviceType)}
            </div>
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-white mb-1">تتبع الطلب</h1>
              <p className="text-white/90 text-sm">{getServiceName(order.serviceType)}</p>
            </div>
          </div>

          <div className="bg-white/20 backdrop-blur-md rounded-2xl p-4 border border-white/30">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm mb-1">رقم الطلب</p>
                <p className="text-white font-bold text-lg">#{order.id}</p>
              </div>
              <div className={`px-4 py-2 rounded-xl font-medium text-sm ${
                order.status === 'completed' ? 'bg-green-500/90 text-white' :
                order.status === 'in-progress' ? 'bg-orange-500/90 text-white' :
                order.status === 'cancelled' ? 'bg-red-500/90 text-white' :
                'bg-yellow-500/90 text-white'
              }`}>
                {order.status === 'completed' ? '✅ تم التوصيل' :
                 order.status === 'in-progress' ? '🚗 في الطريق' :
                 order.status === 'cancelled' ? '❌ ملغي' :
                 '⏳ قيد التحضير'}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 mt-6 space-y-4">
        {/* Timeline */}
        <div className="bg-white rounded-3xl p-6 shadow-xl border border-gray-100">
          <h3 className="text-gray-800 font-bold mb-6 flex items-center gap-2">
            <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
              <PackageCheck className="w-5 h-5 text-orange-600" />
            </div>
            حالة الطلب
          </h3>
          
          <div className="space-y-6">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isLast = index === steps.length - 1;
              
              return (
                <div key={step.id} className="relative">
                  {!isLast && (
                    <div className={`absolute right-[19px] top-12 w-0.5 h-full -mb-6 ${
                      step.completed ? 'bg-gradient-to-b from-green-500 to-green-300' : 'bg-gray-200'
                    }`}></div>
                  )}
                  
                  <div className="flex items-start gap-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 relative z-10 transition-all ${
                      step.completed 
                        ? 'bg-gradient-to-br from-green-500 to-green-600 shadow-lg shadow-green-500/30' 
                        : 'bg-gray-100 border-2 border-gray-300'
                    }`}>
                      <Icon className={`w-5 h-5 ${
                        step.completed ? 'text-white' : 'text-gray-400'
                      } ${step.id === 3 && !step.completed ? 'animate-spin' : ''}`} strokeWidth={2.5} />
                    </div>
                    
                    <div className="flex-1 pb-2">
                      <h4 className={`font-medium mb-1 ${
                        step.completed ? 'text-gray-800' : 'text-gray-500'
                      }`}>
                        {step.title}
                      </h4>
                      <p className="text-sm text-gray-500">{step.description}</p>
                      {step.completed && (
                        <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" />
                          تم بنجاح
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Delivery Info */}
        {(order.status === 'in-progress' || order.status === 'completed') && (
          <div className="bg-gradient-to-br from-orange-600 via-pink-600 to-rose-600 rounded-3xl p-6 shadow-2xl border-2 border-white/20 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-32 h-32 bg-white/10 rounded-full -translate-x-16 -translate-y-16 blur-2xl"></div>
            <div className="absolute bottom-0 right-0 w-24 h-24 bg-white/10 rounded-full translate-x-12 translate-y-12 blur-xl"></div>
            
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center">
                  <User className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-white font-bold">معلومات مندوب التوصيل</h3>
              </div>
              
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
                <div className="flex items-center gap-4 mb-4">
                  <img 
                    src={deliveryInfo.photo} 
                    alt={deliveryInfo.name}
                    className="w-16 h-16 rounded-xl border-2 border-white/50 shadow-lg"
                  />
                  <div className="flex-1">
                    <h4 className="text-white font-bold mb-1">{deliveryInfo.name}</h4>
                    <div className="flex items-center gap-1">
                      <span className="text-yellow-300">⭐</span>
                      <span className="text-white/90 text-sm">{deliveryInfo.rating}</span>
                      <span className="text-white/70 text-sm mr-1">(200+ توصيلة)</span>
                    </div>
                  </div>
                </div>
                
                <a 
                  href={`tel:${deliveryInfo.phone}`}
                  className="flex items-center justify-center gap-2 bg-white hover:bg-white/90 text-orange-600 font-medium px-4 py-3 rounded-xl transition-all shadow-lg w-full"
                >
                  <Phone className="w-5 h-5" />
                  <span>اتصال بالمندوب</span>
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Order Details */}
        <div className="bg-white rounded-3xl p-6 shadow-xl border border-gray-100">
          <h3 className="text-gray-800 font-bold mb-5 flex items-center gap-2">
            <div className="w-10 h-10 bg-pink-100 rounded-xl flex items-center justify-center">
              <Calendar className="w-5 h-5 text-pink-600" />
            </div>
            تفاصيل الطلب
          </h3>
          
          <div className="space-y-4">
            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
              <Calendar className="w-5 h-5 text-gray-600 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm text-gray-500 mb-1">التاريخ</p>
                <p className="text-gray-800 font-medium">{order.date}</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
              <Clock className="w-5 h-5 text-gray-600 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm text-gray-500 mb-1">وقت التوصيل</p>
                <p className="text-gray-800 font-medium">{order.time}</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
              <MapPin className="w-5 h-5 text-gray-600 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm text-gray-500 mb-1">عنوان التوصيل</p>
                <p className="text-gray-800 font-medium">{order.address}</p>
              </div>
            </div>
            
            {order.details && (
              <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
                <AlertCircle className="w-5 h-5 text-gray-600 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm text-gray-500 mb-1">ملاحظات خاصة</p>
                  <p className="text-gray-800 font-medium">{order.details}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Price Summary */}
        <div className="bg-gradient-to-br from-orange-500 via-orange-600 to-red-600 rounded-3xl p-6 shadow-2xl border-2 border-white/20 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-40 h-40 bg-white/10 rounded-full -translate-x-20 -translate-y-20 blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/10 rounded-full translate-x-16 translate-y-16 blur-2xl"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center shadow-lg">
                <DollarSign className="w-6 h-6 text-white" strokeWidth={2.5} />
              </div>
              <h3 className="text-white font-bold text-lg">ملخص الفاتورة</h3>
            </div>
            
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 space-y-3 border border-white/20">
              <div className="flex items-center justify-between text-white/90">
                <span>السعر الأساسي</span>
                <span className="font-bold text-lg">{order.price} ر.س</span>
              </div>
              <div className="flex items-center justify-between text-white/90">
                <span>ضريبة القيمة المضافة (15%)</span>
                <span className="font-bold text-lg">{tax} ر.س</span>
              </div>
              <div className="border-t-2 border-white/30 pt-3">
                <div className="flex items-center justify-between">
                  <span className="text-white font-bold">المجموع الإجمالي</span>
                  <div className="text-left">
                    <p className="text-white font-bold text-3xl">{totalWithTax}</p>
                    <p className="text-xs text-white/80">ريال سعودي</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-4 flex items-center gap-2 text-white/90 text-sm">
              <div className="w-5 h-5 bg-green-400 rounded-full flex items-center justify-center">
                <CheckCircle2 className="w-3 h-3 text-white" strokeWidth={3} />
              </div>
              <span>الدفع نقداً عند استلام الطلب</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}