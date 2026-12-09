import { useState } from 'react';
import { Order } from '../App';
import { UtensilsCrossed, Cake, Cookie, MapPin, MessageSquare, RotateCcw, Eye, TrendingUp, Clock, Package, DollarSign, Calendar } from 'lucide-react';

interface OrderHistoryProps {
  orders: Order[];
  onReorder: (order: Order) => void;
  onTrackOrder?: (order: Order) => void;
}

export function OrderHistory({ orders, onReorder, onTrackOrder }: OrderHistoryProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | 'in-progress' | 'completed'>('all');

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-700';
      case 'in-progress':
        return 'bg-orange-100 text-orange-700';
      case 'pending':
        return 'bg-yellow-100 text-yellow-700';
      case 'cancelled':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusText = (status: Order['status']) => {
    switch (status) {
      case 'completed':
        return 'مكتمل';
      case 'in-progress':
        return 'جاري التنفيذ';
      case 'pending':
        return 'قيد الانتظار';
      case 'cancelled':
        return 'ملغي';
      default:
        return status;
    }
  };

  const getServiceName = (type: Order['serviceType']) => {
    switch (type) {
      case 'main-dishes':
        return 'أطباق رئيسية';
      case 'desserts':
        return 'حلويات';
      case 'appetizers':
        return 'مقبلات';
    }
  };

  const getServiceIcon = (type: Order['serviceType']) => {
    switch (type) {
      case 'main-dishes':
        return { Icon: UtensilsCrossed, bg: 'bg-orange-100', color: 'text-orange-600' };
      case 'desserts':
        return { Icon: Cake, bg: 'bg-pink-100', color: 'text-pink-600' };
      case 'appetizers':
        return { Icon: Cookie, bg: 'bg-orange-100', color: 'text-orange-600' };
    }
  };

  const sortedOrders = [...orders].sort((a, b) => {
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });

  // Filter orders based on active filter
  const filteredOrders = sortedOrders.filter(order => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'in-progress') return order.status === 'in-progress' || order.status === 'pending';
    if (activeFilter === 'completed') return order.status === 'completed';
    return true;
  });

  return (
    <div className="p-4 pb-24 bg-gradient-to-br from-rose-50 via-orange-50 to-pink-50 min-h-screen" dir="rtl">
      {/* Header with gradient card */}
      <div className="relative bg-gradient-to-br from-orange-600 via-orange-700 to-pink-700 rounded-3xl p-6 mb-6 shadow-2xl overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-20 translate-x-20"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-16 -translate-x-16"></div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
              <Package className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-white text-2xl">طلباتي</h2>
              <p className="text-orange-100 text-sm">تتبع جميع طلباتك من الطعام المنزلي</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2 scrollbar-hide">
        <button 
          onClick={() => setActiveFilter('all')}
          className={`px-6 py-3 rounded-2xl text-sm whitespace-nowrap transition-all font-medium transform hover:scale-105 active:scale-95 ${
            activeFilter === 'all' 
              ? 'bg-gradient-to-r from-orange-600 to-pink-600 text-white shadow-lg' 
              : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-orange-300 shadow-sm'
          }`}
        >
          <div className="flex items-center gap-2">
            <Package className="w-4 h-4" />
            <span>الكل</span>
            <span className="bg-white/20 backdrop-blur-sm px-2 py-0.5 rounded-full text-xs">
              {orders.length}
            </span>
          </div>
        </button>
        <button 
          onClick={() => setActiveFilter('in-progress')}
          className={`px-6 py-3 rounded-2xl text-sm whitespace-nowrap transition-all font-medium transform hover:scale-105 active:scale-95 ${
            activeFilter === 'in-progress' 
              ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg' 
              : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-orange-300 shadow-sm'
          }`}
        >
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4" />
            <span>جاري التنفيذ</span>
            <span className="bg-white/20 backdrop-blur-sm px-2 py-0.5 rounded-full text-xs">
              {orders.filter(o => o.status === 'in-progress' || o.status === 'pending').length}
            </span>
          </div>
        </button>
        <button 
          onClick={() => setActiveFilter('completed')}
          className={`px-6 py-3 rounded-2xl text-sm whitespace-nowrap transition-all font-medium transform hover:scale-105 active:scale-95 ${
            activeFilter === 'completed' 
              ? 'bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg' 
              : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-green-300 shadow-sm'
          }`}
        >
          <div className="flex items-center gap-2">
            <Eye className="w-4 h-4" />
            <span>مكتملة</span>
            <span className="bg-white/20 backdrop-blur-sm px-2 py-0.5 rounded-full text-xs">
              {orders.filter(o => o.status === 'completed').length}
            </span>
          </div>
        </button>
      </div>

      {/* Orders List */}
      {filteredOrders.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 shadow-xl border border-gray-100">
          <div className="text-center">
            <div className="w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
              <Package className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-gray-800 mb-2">لا توجد طلبات</h3>
            <p className="text-gray-600 text-sm mb-6">ابدأ بطلب طعام منزلي شهي الآن</p>
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-600 to-pink-600 text-white px-6 py-3 rounded-2xl text-sm font-medium">
              <span>اطلب الآن</span>
              <span>→</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map(order => {
            const serviceInfo = getServiceIcon(order.serviceType);
            const ServiceIconComponent = serviceInfo.Icon;
            
            return (
              <div 
                key={order.id} 
                className="group bg-white rounded-3xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-2xl hover:scale-[1.02] transition-all"
              >
                {/* Order Header with gradient */}
                <div className={`${
                  order.serviceType === 'main-dishes' ? 'bg-gradient-to-r from-orange-600 to-orange-700' :
                  order.serviceType === 'desserts' ? 'bg-gradient-to-r from-pink-500 to-pink-600' :
                  'bg-gradient-to-r from-orange-500 to-yellow-600'
                } p-5 relative overflow-hidden`}>
                  <div className="absolute top-0 left-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 -translate-x-16"></div>
                  
                  <div className="relative z-10 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                        <ServiceIconComponent className="w-7 h-7 text-white" strokeWidth={2.5} />
                      </div>
                      <div>
                        <h3 className="text-white font-medium mb-1">{getServiceName(order.serviceType)}</h3>
                        <div className="flex items-center gap-2 text-white/90 text-sm">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{order.date}</span>
                          <span>•</span>
                          <Clock className="w-3.5 h-3.5" />
                          <span>{order.time}</span>
                        </div>
                      </div>
                    </div>
                    <span className={`px-4 py-2 rounded-xl text-xs font-medium backdrop-blur-sm ${
                      order.status === 'completed' ? 'bg-green-500/20 text-white border border-white/30' :
                      order.status === 'in-progress' ? 'bg-yellow-500/20 text-white border border-white/30' :
                      order.status === 'pending' ? 'bg-blue-500/20 text-white border border-white/30' :
                      'bg-red-500/20 text-white border border-white/30'
                    }`}>
                      {getStatusText(order.status)}
                    </span>
                  </div>
                </div>
                
                {/* Order Details */}
                <div className="p-5">
                  <div className="space-y-3 mb-4">
                    <div className="flex items-start gap-3 bg-gray-50 rounded-2xl p-4">
                      <MapPin className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <p className="text-xs text-gray-500 mb-1">عنوان التوصيل</p>
                        <p className="text-sm text-gray-800">{order.address}</p>
                      </div>
                    </div>
                    {order.details && (
                      <div className="flex items-start gap-3 bg-gray-50 rounded-2xl p-4">
                        <MessageSquare className="w-5 h-5 text-pink-600 flex-shrink-0 mt-0.5" />
                        <div className="flex-1">
                          <p className="text-xs text-gray-500 mb-1">ملاحظات خاصة</p>
                          <p className="text-sm text-gray-800">{order.details}</p>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
                        <DollarSign className="w-5 h-5 text-orange-600" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">المبلغ الإجمالي</p>
                        <p className="text-orange-600 font-bold">{order.price} ريال</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {order.status === 'completed' && (
                        <button 
                          onClick={() => onReorder(order)}
                          className="bg-orange-50 hover:bg-orange-100 text-orange-600 px-5 py-2.5 rounded-xl transition-all flex items-center gap-2 text-sm font-medium hover:scale-105 active:scale-95"
                        >
                          <RotateCcw className="w-4 h-4" />
                          <span>إعادة الطلب</span>
                        </button>
                      )}
                      {(order.status === 'pending' || order.status === 'in-progress') && (
                        <button 
                          onClick={() => onTrackOrder && onTrackOrder(order)}
                          className="bg-gradient-to-r from-orange-600 to-pink-600 hover:from-orange-700 hover:to-pink-700 text-white px-5 py-2.5 rounded-xl transition-all flex items-center gap-2 text-sm font-medium hover:scale-105 active:scale-95 shadow-md"
                        >
                          <Eye className="w-4 h-4" />
                          <span>تتبع الطلب</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Summary Card */}
      {orders.length > 0 && (
        <div className="mt-6 relative bg-gradient-to-br from-orange-500 via-orange-600 to-red-600 rounded-3xl p-6 text-white shadow-2xl overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-20 translate-x-20"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-16 -translate-x-16"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-white font-medium text-lg">ملخص إحصائي</h3>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/20">
                <div className="flex items-center gap-2 mb-2">
                  <Package className="w-5 h-5 text-white" />
                  <p className="text-sm text-white/90">إجمالي الطلبات</p>
                </div>
                <p className="text-3xl font-bold text-white">{orders.length}</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/20">
                <div className="flex items-center gap-2 mb-2">
                  <DollarSign className="w-5 h-5 text-white" />
                  <p className="text-sm text-white/90">إجمالي الإنفاق</p>
                </div>
                <p className="text-3xl font-bold text-white">
                  {orders.filter(o => o.status === 'completed').reduce((sum, o) => sum + o.price, 0)}
                </p>
                <p className="text-xs text-white/80 mt-1">ريال سعودي</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}