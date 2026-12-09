import { useState } from 'react';
import { ServiceType, Order } from '../App';
import { UtensilsCrossed, Cake, Cookie, Calendar, Clock, MapPin, FileText, DollarSign, CheckCircle2, X, Sparkles, CreditCard } from 'lucide-react';

interface OrderFormProps {
  serviceType: ServiceType;
  onSubmit: (order: Omit<Order, 'id' | 'status'>) => void;
  onCancel: () => void;
}

export function OrderForm({ serviceType, onSubmit, onCancel }: OrderFormProps) {
  const [selectedServiceLevel, setSelectedServiceLevel] = useState<'basic' | 'premium' | 'deluxe'>('premium');
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    address: '',
    details: '',
    price: serviceType === 'main-dishes' ? 50 : serviceType === 'desserts' ? 35 : 40
  });

  const serviceName = 
    serviceType === 'main-dishes' ? 'أطباق رئيسية' : 
    serviceType === 'desserts' ? 'حلويات' : 
    'مقبلات';

  const serviceIcon = 
    serviceType === 'main-dishes' ? UtensilsCrossed : 
    serviceType === 'desserts' ? Cake : 
    Cookie;

  const ServiceIcon = serviceIcon;

  const handleServiceLevelChange = (type: 'basic' | 'premium' | 'deluxe') => {
    setSelectedServiceLevel(type);
    let prices;
    if (serviceType === 'main-dishes') {
      prices = { basic: 40, premium: 50, deluxe: 70 };
    } else if (serviceType === 'desserts') {
      prices = { basic: 25, premium: 35, deluxe: 50 };
    } else {
      prices = { basic: 30, premium: 40, deluxe: 60 };
    }
    setFormData({ ...formData, price: prices[type] });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      serviceType,
      ...formData
    });
  };

  return (
    <div className="p-4 pb-24 bg-gradient-to-br from-rose-50 via-orange-50 to-pink-50 min-h-screen" dir="rtl">
      {/* Header with gradient card */}
      <div className={`relative rounded-3xl p-6 mb-6 shadow-2xl overflow-hidden ${
        serviceType === 'main-dishes' ? 'bg-gradient-to-br from-orange-600 via-orange-700 to-red-700' :
        serviceType === 'desserts' ? 'bg-gradient-to-br from-pink-500 via-pink-600 to-rose-600' :
        'bg-gradient-to-br from-orange-500 via-orange-600 to-yellow-600'
      }`}>
        <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-20 translate-x-20"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-16 -translate-x-16"></div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-3xl flex items-center justify-center">
              <ServiceIcon className="w-8 h-8 text-white" strokeWidth={2.5} />
            </div>
            <div className="flex-1">
              <h2 className="text-white text-2xl mb-1">{serviceName}</h2>
              <p className="text-white/90 text-sm">املأ البيانات لإتمام طلبك</p>
            </div>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Service Level Selection - First */}
        <div className="bg-white rounded-3xl p-6 shadow-xl border border-gray-100">
          <div className="flex items-center gap-3 mb-5">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
              serviceType === 'main-dishes' ? 'bg-orange-100' :
              serviceType === 'desserts' ? 'bg-pink-100' : 'bg-orange-100'
            }`}>
              <Sparkles className={`w-6 h-6 ${
                serviceType === 'main-dishes' ? 'text-orange-600' :
                serviceType === 'desserts' ? 'text-pink-600' : 'text-orange-600'
              }`} />
            </div>
            <div>
              <h3 className="text-gray-800 font-medium">اختر حجم الوجبة</h3>
              <p className="text-sm text-gray-600">حدد الحجم المناسب لك</p>
            </div>
          </div>
          <div className="space-y-3">
            <label className="flex items-center justify-between p-5 bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl cursor-pointer hover:from-gray-100 hover:to-gray-200 border-2 border-transparent has-[:checked]:border-orange-500 has-[:checked]:from-orange-50 has-[:checked]:to-orange-100 transition-all transform hover:scale-[1.01] active:scale-[0.99]">
              <div className="flex items-center gap-4">
                <input 
                  type="radio" 
                  name="serviceLevel" 
                  checked={selectedServiceLevel === 'basic'}
                  onChange={() => handleServiceLevelChange('basic')}
                  className="text-orange-600 focus:ring-4 focus:ring-orange-300 w-6 h-6 cursor-pointer accent-orange-600 transition-all hover:scale-110" 
                />
                <div>
                  <p className="font-medium text-gray-800 mb-1">
                    {serviceType === 'main-dishes' ? 'وجبة صغيرة' : serviceType === 'desserts' ? 'قطعة واحدة' : 'طبق صغير'}
                  </p>
                  <p className="text-xs text-gray-600">مثالية للوجبة الفردية</p>
                </div>
              </div>
              <div className="text-left">
                <p className="font-bold text-gray-800">
                  {serviceType === 'main-dishes' ? '40' : serviceType === 'desserts' ? '25' : '30'} ريال
                </p>
                <p className="text-xs text-gray-500">+ 15% ضريبة</p>
              </div>
            </label>
            <label className="flex items-center justify-between p-5 bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl cursor-pointer hover:from-gray-100 hover:to-gray-200 border-2 border-transparent has-[:checked]:border-orange-500 has-[:checked]:from-orange-50 has-[:checked]:to-orange-100 transition-all transform hover:scale-[1.01] active:scale-[0.99]">
              <div className="flex items-center gap-4">
                <input 
                  type="radio" 
                  name="serviceLevel" 
                  checked={selectedServiceLevel === 'premium'}
                  onChange={() => handleServiceLevelChange('premium')}
                  className="text-orange-600 focus:ring-4 focus:ring-orange-300 w-6 h-6 cursor-pointer accent-orange-600 transition-all hover:scale-110" 
                />
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-medium text-gray-800">
                      {serviceType === 'main-dishes' ? 'وجبة وسط' : serviceType === 'desserts' ? 'قطعتان' : 'طبق وسط'}
                    </p>
                    <span className="bg-orange-100 text-orange-700 text-xs px-2 py-0.5 rounded-full font-medium">الأكثر طلباً</span>
                  </div>
                  <p className="text-xs text-gray-600">الخيار الأمثل لوجبة مشبعة</p>
                </div>
              </div>
              <div className="text-left">
                <p className="font-bold text-gray-800">
                  {serviceType === 'main-dishes' ? '50' : serviceType === 'desserts' ? '35' : '40'} ريال
                </p>
                <p className="text-xs text-gray-500">+ 15% ضريبة</p>
              </div>
            </label>
            <label className="flex items-center justify-between p-5 bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl cursor-pointer hover:from-gray-100 hover:to-gray-200 border-2 border-transparent has-[:checked]:border-orange-500 has-[:checked]:from-orange-50 has-[:checked]:to-orange-100 transition-all transform hover:scale-[1.01] active:scale-[0.99]">
              <div className="flex items-center gap-4">
                <input 
                  type="radio" 
                  name="serviceLevel" 
                  checked={selectedServiceLevel === 'deluxe'}
                  onChange={() => handleServiceLevelChange('deluxe')}
                  className="text-orange-600 focus:ring-4 focus:ring-orange-300 w-6 h-6 cursor-pointer accent-orange-600 transition-all hover:scale-110" 
                />
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-medium text-gray-800">
                      {serviceType === 'main-dishes' ? 'وجبة كبيرة' : serviceType === 'desserts' ? 'علبة كاملة' : 'طبق كبير'}
                    </p>
                    <span className="bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs px-2 py-0.5 rounded-full font-medium">⭐ مميزة</span>
                  </div>
                  <p className="text-xs text-gray-600">مثالية للعائلة أو المشاركة</p>
                </div>
              </div>
              <div className="text-left">
                <p className="font-bold text-gray-800">
                  {serviceType === 'main-dishes' ? '70' : serviceType === 'desserts' ? '50' : '60'} ريال
                </p>
                <p className="text-xs text-gray-500">+ 15% ضريبة</p>
              </div>
            </label>
          </div>
        </div>

        {/* Date & Time - Combined */}
        <div className="bg-white rounded-3xl p-6 shadow-xl border border-gray-100">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-12 h-12 bg-pink-100 rounded-2xl flex items-center justify-center">
              <Calendar className="w-6 h-6 text-pink-600" />
            </div>
            <div>
              <h3 className="text-gray-800 font-medium">موعد التوصيل</h3>
              <p className="text-sm text-gray-600">حدد التاريخ والوقت المناسب</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-gray-600 mb-2 block flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                التاريخ
              </label>
              <input
                type="date"
                required
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full bg-gray-50 rounded-xl px-4 py-3.5 border-2 border-gray-200 focus:border-pink-500 focus:bg-white focus:outline-none transition-all"
              />
            </div>
            <div>
              <label className="text-xs text-gray-600 mb-2 block flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                الوقت
              </label>
              <select
                required
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                className="w-full bg-gray-50 rounded-xl px-4 py-3.5 border-2 border-gray-200 focus:border-pink-500 focus:bg-white focus:outline-none transition-all"
              >
                <option value="">اختر</option>
                <option value="08:00">8:00 ص</option>
                <option value="10:00">10:00 ص</option>
                <option value="12:00">12:00 م</option>
                <option value="14:00">2:00 م</option>
                <option value="16:00">4:00 م</option>
                <option value="18:00">6:00 م</option>
              </select>
            </div>
          </div>
        </div>

        {/* Address */}
        <div className="bg-white rounded-3xl p-6 shadow-xl border border-gray-100">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center">
              <MapPin className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h3 className="text-gray-800 font-medium">عنوان التوصيل</h3>
              <p className="text-sm text-gray-600">أين تريد استلام طلبك؟</p>
            </div>
          </div>
          <input
            type="text"
            required
            placeholder="مثال: الرياض، حي النخيل، شارع الملك فهد، بناية 123"
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            className="w-full bg-gray-50 rounded-xl px-4 py-3.5 border-2 border-gray-200 focus:border-green-500 focus:bg-white focus:outline-none transition-all"
          />
        </div>

        {/* Details */}
        <div className="bg-white rounded-3xl p-6 shadow-xl border border-gray-100">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-12 h-12 bg-yellow-100 rounded-2xl flex items-center justify-center">
              <FileText className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <h3 className="text-gray-800 font-medium">ملاحظات خاصة</h3>
              <p className="text-sm text-gray-600">طلبات خاصة أو تعليمات للطاهي (اختياري)</p>
            </div>
          </div>
          <textarea
            rows={4}
            placeholder="مثال: بدون بصل، أو إضافة صلصة حارة، أو أي طلب خاص..."
            value={formData.details}
            onChange={(e) => setFormData({ ...formData, details: e.target.value })}
            className="w-full bg-gray-50 rounded-xl px-4 py-3.5 border-2 border-gray-200 focus:border-yellow-500 focus:bg-white focus:outline-none resize-none transition-all"
          />
        </div>

        {/* Price Summary */}
        <div className="relative bg-gradient-to-br from-orange-600 via-pink-600 to-rose-600 rounded-3xl p-8 shadow-2xl overflow-hidden border-2 border-white/20">
          <div className="absolute top-0 left-0 w-40 h-40 bg-white/10 rounded-full -translate-x-20 -translate-y-20 blur-2xl"></div>
          <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/10 rounded-full translate-x-16 translate-y-16 blur-xl"></div>
          <div className="absolute top-1/2 left-1/2 w-24 h-24 bg-white/5 rounded-full -translate-x-12 -translate-y-12"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center shadow-lg ring-2 ring-white/30">
                <DollarSign className="w-7 h-7 text-white" strokeWidth={2.5} />
              </div>
              <div>
                <h3 className="text-white font-bold text-xl">ملخص الفاتورة</h3>
                <p className="text-white/80 text-sm">تفاصيل التكلفة النهائية</p>
              </div>
            </div>
            
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 mb-4 border border-white/20">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                    <span className="text-white/90">السعر الأساسي</span>
                  </div>
                  <span className="font-bold text-white text-lg">{formData.price} ر.س</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-white/70 rounded-full"></div>
                    <span className="text-white/90">ضريبة القيمة المضافة</span>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-white text-lg">{(formData.price * 0.15).toFixed(2)} ر.س</p>
                    <p className="text-xs text-white/70">15%</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white/15 backdrop-blur-md rounded-2xl p-6 border-2 border-white/30 shadow-xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white/80 text-sm mb-1">المجموع الإجمالي</p>
                  <p className="text-white font-bold text-4xl">{(formData.price * 1.15).toFixed(2)}</p>
                  <p className="text-white/70 text-sm mt-1">ريال سعودي</p>
                </div>
                <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border-4 border-white/30">
                  <span className="text-3xl">💰</span>
                </div>
              </div>
            </div>
            
            <div className="mt-4 flex items-center gap-2 text-white/80 text-xs">
              <div className="w-4 h-4 bg-green-400 rounded-full flex items-center justify-center">
                <span className="text-[8px]">✓</span>
              </div>
              <span>السعر شامل جميع الرسوم والضرائب</span>
            </div>
          </div>
        </div>

        {/* Payment Method */}
        <div className="bg-white rounded-3xl p-6 shadow-xl border border-gray-100">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center">
              <CreditCard className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <h3 className="text-gray-800 font-medium">طريقة الدفع</h3>
              <p className="text-sm text-gray-600">كيف تريد الدفع؟</p>
            </div>
          </div>
          <label className="flex items-center gap-4 p-5 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl cursor-pointer border-2 border-green-200 hover:border-green-300 transition-all">
            <input type="radio" name="payment" defaultChecked className="text-green-600 focus:ring-green-500 w-5 h-5" />
            <div className="flex-1">
              <p className="font-medium text-gray-800 mb-1">💵 نقداً عند الاستلام</p>
              <p className="text-xs text-gray-600">ادفع لمندوب التوصيل عند استلام طلبك</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-green-600" />
            </div>
          </label>
        </div>

        {/* Buttons */}
        <div className="flex gap-3 pt-2">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 bg-white hover:bg-gray-50 text-gray-800 rounded-2xl py-4 transition-all flex items-center justify-center gap-2 font-medium border-2 border-gray-200 hover:border-gray-300 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg"
          >
            <X className="w-5 h-5" />
            <span>إلغاء</span>
          </button>
          <button
            type="submit"
            className="flex-1 bg-gradient-to-r from-orange-600 via-orange-700 to-pink-600 hover:from-orange-700 hover:via-pink-600 hover:to-pink-700 text-white rounded-2xl py-4 shadow-2xl hover:shadow-3xl transition-all flex items-center justify-center gap-2 font-medium transform hover:scale-[1.02] active:scale-[0.98]"
          >
            <CheckCircle2 className="w-5 h-5" />
            <span>تأكيد الطلب</span>
          </button>
        </div>
      </form>
    </div>
  );
}