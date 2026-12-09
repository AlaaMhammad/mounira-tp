import { Order } from '../App';
import { ChefHat, Cake, Soup, TrendingUp, CheckCircle2, Clock } from 'lucide-react';

interface HomeScreenProps {
  onSelectService: () => void;
  onViewHistory: () => void;
  onViewProfile: () => void;
  orders: Order[];
  onTrackOrder?: (order: Order) => void;
}

export function HomeScreen({ onSelectService, onViewHistory, orders, onTrackOrder }: HomeScreenProps) {
  const pendingOrders = orders.filter(o => o.status === 'pending' || o.status === 'in-progress');

  return (
    <div className="p-4 pb-24 bg-gradient-to-br from-orange-50 via-red-50 to-yellow-50 min-h-screen" dir="rtl">
      {/* Header */}
      <div className="mb-6 mt-2">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl flex items-center justify-center shadow-lg">
            <ChefHat className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-gray-800">أهلاً وسهلاً 👋</h1>
            <p className="text-gray-600 text-sm">اطلب ألذ الأكلات المنزلية</p>
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="mb-6">
        <h3 className="text-gray-800 mb-3 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-orange-600" />
          قائمة الطعام
        </h3>
        <div className="grid grid-cols-3 gap-3">
          <button
            onClick={onSelectService}
            className="group relative overflow-hidden bg-gradient-to-br from-red-500 to-red-600 text-white rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all active:scale-95 hover:scale-105"
          >
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <ChefHat className="w-8 h-8 mx-auto mb-2 relative z-10" strokeWidth={2.5} />
            <span className="text-sm block relative z-10">أطباق رئيسية</span>
          </button>
          
          <button
            onClick={onSelectService}
            className="group relative overflow-hidden bg-gradient-to-br from-pink-500 to-pink-600 text-white rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all active:scale-95 hover:scale-105"
          >
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <Cake className="w-8 h-8 mx-auto mb-2 relative z-10" strokeWidth={2.5} />
            <span className="text-sm block relative z-10">حلويات</span>
          </button>
          
          <button
            onClick={onSelectService}
            className="group relative overflow-hidden bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all active:scale-95 hover:scale-105"
          >
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <Soup className="w-8 h-8 mx-auto mb-2 relative z-10" strokeWidth={2.5} />
            <span className="text-sm block relative z-10">مقبلات</span>
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="mb-6">
        <h3 className="text-gray-800 mb-3 flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-green-600" />
          إحصائياتك
        </h3>
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white rounded-2xl p-4 text-center shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
            <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center mx-auto mb-2">
              <span className="text-xl">📊</span>
            </div>
            <p className="text-2xl text-orange-600 mb-1">{orders.length}</p>
            <p className="text-xs text-gray-600">إجمالي الطلبات</p>
          </div>
          <div className="bg-white rounded-2xl p-4 text-center shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
            <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-2">
              <CheckCircle2 className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-2xl text-green-600 mb-1">{orders.filter(o => o.status === 'completed').length}</p>
            <p className="text-xs text-gray-600">طلبات مكتملة</p>
          </div>
          <div className="bg-white rounded-2xl p-4 text-center shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
            <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center mx-auto mb-2">
              <span className="text-xl">💰</span>
            </div>
            <p className="text-2xl text-red-600 mb-1">
              {orders.filter(o => o.status === 'completed').reduce((sum, o) => sum + o.price, 0)}
            </p>
            <p className="text-xs text-gray-600">ريال تم إنفاقه</p>
          </div>
        </div>
      </div>

      {/* CTA Banner */}
      <div className="bg-gradient-to-r from-orange-600 to-red-600 rounded-2xl p-6 text-white shadow-xl mb-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
            <span className="text-2xl">🎉</span>
          </div>
          <div className="flex-1">
            <h4 className="text-white mb-1">عرض خاص اليوم</h4>
            <p className="text-orange-100 text-sm">خصم 15% على جميع الأطباق الرئيسية</p>
          </div>
          <button onClick={onSelectService} className="bg-white/20 hover:bg-white/30 backdrop-blur-sm px-4 py-2 rounded-xl text-sm transition-colors whitespace-nowrap">
            اطلب الآن
          </button>
        </div>
      </div>

      {/* Active Orders */}
      {pendingOrders.length > 0 && (
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-gray-800 flex items-center gap-2">
              <Clock className="w-5 h-5 text-orange-500" />
              الطلبات الحالية
            </h3>
            <span className="bg-orange-100 text-orange-700 text-xs px-3 py-1 rounded-full">
              {pendingOrders.length}
            </span>
          </div>
          <div className="space-y-3">
            {pendingOrders.map(order => (
              <div key={order.id} className="bg-white rounded-2xl p-4 shadow-md border border-gray-100 hover:shadow-lg transition-all">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      order.serviceType === 'main-dishes' ? 'bg-red-100' :
                      order.serviceType === 'desserts' ? 'bg-pink-100' : 'bg-orange-100'
                    }`}>
                      {order.serviceType === 'main-dishes' ? <ChefHat className="w-6 h-6 text-red-600" /> :
                       order.serviceType === 'desserts' ? <Cake className="w-6 h-6 text-pink-600" /> :
                       <Soup className="w-6 h-6 text-orange-600" />}
                    </div>
                    <div>
                      <p className="text-gray-800">
                        {order.serviceType === 'main-dishes' ? 'أطباق رئيسية' : 
                         order.serviceType === 'desserts' ? 'حلويات' : 'مقبلات'}
                      </p>
                      <p className="text-sm text-gray-500 flex items-center gap-1">
                        <span>📅</span>
                        {order.date} - {order.time}
                      </p>
                    </div>
                  </div>
                  <span className={`text-xs px-3 py-1.5 rounded-full font-medium ${
                    order.status === 'in-progress' ? 'bg-orange-100 text-orange-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {order.status === 'in-progress' ? '🍳 جاري التحضير' : '⏳ قيد الانتظار'}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-3 flex items-start gap-2">
                  <span>📍</span>
                  <span>{order.address}</span>
                </p>
                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <p className="text-orange-600 font-medium">{order.price} ريال</p>
                  <button className="text-sm text-orange-600 hover:text-orange-700 px-3 py-1 rounded-lg hover:bg-orange-50 transition-colors" onClick={() => onTrackOrder && onTrackOrder(order)}>
                    تتبع الطلب ←
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}