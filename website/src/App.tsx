import { useState, useEffect } from 'react';
import { LandingPage } from './components/LandingPage';
import { BlogPage } from './components/BlogPage';
import { ContactForm } from './components/ContactForm';
import { LoginScreen } from './components/LoginScreen';
import { HomeScreen } from './components/HomeScreen';
import { ServiceSelection } from './components/ServiceSelection';
import { OrderForm } from './components/OrderForm';
import { OrderHistory } from './components/OrderHistory';
import { Profile } from './components/Profile';
import { ForgotPassword } from './components/ForgotPassword';
import { SignUp } from './components/SignUp';
import { AccountInfo } from './components/AccountInfo';
import { Settings } from './components/Settings';
import { Help } from './components/Help';
import { Privacy } from './components/Privacy';
import { Terms } from './components/Terms';
import { DeleteAccountModal } from './components/DeleteAccountModal';
import { OrderTracking } from './components/OrderTracking';
import { Home, PlusCircle, ClipboardList, User } from 'lucide-react';

export type ServiceType = 'main-dishes' | 'desserts' | 'appetizers';

export interface Order {
  id: string;
  serviceType: ServiceType;
  date: string;
  time: string;
  address: string;
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled';
  price: number;
  details?: string;
}

export interface User {
  name: string;
  email: string;
  photoURL: string;
}

const defaultOrders: Order[] = [
  {
    id: '1',
    serviceType: 'main-dishes',
    date: '2024-11-25',
    time: '12:00',
    address: 'شارع الملك فهد، الرياض',
    status: 'completed',
    price: 85,
    details: 'كبسة لحم + سلطة خضراء'
  },
  {
    id: '2',
    serviceType: 'desserts',
    date: '2024-11-20',
    time: '15:00',
    address: 'شارع العليا، الرياض',
    status: 'completed',
    price: 45,
    details: 'كنافة بالقشطة + شاي بالنعناع'
  },
  {
    id: '3',
    serviceType: 'appetizers',
    date: '2024-11-27',
    time: '13:30',
    address: 'حي النرجس، الرياض',
    status: 'in-progress',
    price: 35,
    details: 'سمبوسة لحم + فلافل'
  },
  {
    id: '4',
    serviceType: 'main-dishes',
    date: '2024-11-22',
    time: '11:00',
    address: 'شارع التخصصي، الرياض',
    status: 'completed',
    price: 95,
    details: 'مندي دجاج + شوربة عدس'
  },
  {
    id: '5',
    serviceType: 'desserts',
    date: '2024-11-26',
    time: '16:30',
    address: 'حي الملقا، الرياض',
    status: 'in-progress',
    price: 50,
    details: 'بسبوسة + قهوة عربية'
  },
  {
    id: '6',
    serviceType: 'main-dishes',
    date: '2024-11-18',
    time: '13:00',
    address: 'شارع الأمير سلطان، الرياض',
    status: 'completed',
    price: 110,
    details: 'مظبي غنم + أرز بخاري + سلطة'
  },
  {
    id: '7',
    serviceType: 'appetizers',
    date: '2024-11-15',
    time: '17:00',
    address: 'حي الياسمين، الرياض',
    status: 'completed',
    price: 30,
    details: 'حمص بالطحينة + متبل'
  },
  {
    id: '8',
    serviceType: 'desserts',
    date: '2024-11-28',
    time: '14:00',
    address: 'شارع الملك عبدالله، الرياض',
    status: 'pending',
    price: 40,
    details: 'أم علي + عصير برتقال طازج'
  }
];

// بيانات الحساب التجريبي
const DEMO_EMAIL = 'demo@mouniratp.shop';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLanding, setShowLanding] = useState(true);
  const [showBlog, setShowBlog] = useState(false);
  const [showContact, setShowContact] = useState(false);
  const [currentScreen, setCurrentScreen] = useState<'home' | 'service' | 'order' | 'history' | 'profile' | 'forgot-password' | 'signup' | 'account-info' | 'settings' | 'help' | 'privacy' | 'terms' | 'order-tracking'>('home');
  const [previousScreen, setPreviousScreen] = useState<string>('home');
  const [selectedService, setSelectedService] = useState<ServiceType | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [trackingOrder, setTrackingOrder] = useState<Order | null>(null);

  // تحميل البيانات من localStorage عند بدء التطبيق
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const savedOrders = localStorage.getItem('orders');
    
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsLoggedIn(true);
      setShowLanding(false);
    }
    
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    } else {
      // إذا لم توجد طلبات محفوظة، استخدم الطلبات الافتراضية
      setOrders(defaultOrders);
      localStorage.setItem('orders', JSON.stringify(defaultOrders));
    }
  }, []);

  const handleLogin = (userData: User) => {
    setUser(userData);
    setIsLoggedIn(true);
    setShowLanding(false);
    // حفظ بيانات المستخدم في localStorage
    localStorage.setItem('user', JSON.stringify(userData));
    
    // إذا كان الحساب التجريبي، تحميل الطلبات الافتراضية
    if (userData.email === DEMO_EMAIL) {
      setOrders(defaultOrders);
      localStorage.setItem('orders', JSON.stringify(defaultOrders));
    }
  };

  const handleSignUp = (userData: User) => {
    setUser(userData);
    setIsLoggedIn(true);
    // حفظ بيانات المستخدم في localStorage
    localStorage.setItem('user', JSON.stringify(userData));
    // تفريغ جميع الطلبات للحساب الجديد
    setOrders([]);
    localStorage.removeItem('orders');
    // التحويل للصفحة الرئيسية
    setCurrentScreen('home');
  };

  const handleUpdateUser = (userData: User) => {
    setUser(userData);
    // تحديث بيانات المستخدم في localStorage
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleServiceSelect = (service: ServiceType) => {
    setSelectedService(service);
    setCurrentScreen('order');
  };

  const handleReorder = (order: Order) => {
    setSelectedService(order.serviceType);
    setCurrentScreen('order');
  };

  const handleOrderSubmit = (orderData: Omit<Order, 'id' | 'status'>) => {
    const newOrder: Order = {
      ...orderData,
      id: Date.now().toString(),
      status: 'pending'
    };
    const updatedOrders = [newOrder, ...orders];
    setOrders(updatedOrders);
    // حفظ الطلبات في localStorage
    localStorage.setItem('orders', JSON.stringify(updatedOrders));
    setCurrentScreen('home');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentScreen('home');
    setUser(null);
    // حذف بيانات المستخدم من localStorage
    localStorage.removeItem('user');
  };

  const handleDeleteAccount = () => {
    setShowDeleteModal(true);
  };

  const confirmDeleteAccount = () => {
    // حذف جميع البيانات من localStorage
    localStorage.removeItem('user');
    localStorage.removeItem('orders');
    // تسجيل الخروج والعودة للصفحة الرئيسية
    setIsLoggedIn(false);
    setCurrentScreen('home');
    setUser(null);
    setOrders([]);
    setShowDeleteModal(false);
  };

  const handleTrackOrder = (order: Order) => {
    setTrackingOrder(order);
    setCurrentScreen('order-tracking');
  };

  // عرض المدونة
  if (showBlog) {
    return (
      <BlogPage 
        onBack={() => {
          setShowBlog(false);
          setShowLanding(true);
        }} 
      />
    );
  }

  // عرض نموذج التواصل
  if (showContact) {
    return (
      <ContactForm 
        onBack={() => {
          setShowContact(false);
          setShowLanding(true);
        }} 
      />
    );
  }

  // عرض Landing Page
  if (showLanding && !isLoggedIn) {
    return (
      <LandingPage
        onGetStarted={() => {
          setShowLanding(false);
        }}
        onBlog={() => {
          setShowLanding(false);
          setShowBlog(true);
        }}
        onContact={() => {
          setShowLanding(false);
          setShowContact(true);
        }}
      />
    );
  }

  if (!isLoggedIn) {
    if (currentScreen === 'forgot-password') {
      return <ForgotPassword onBack={() => setCurrentScreen('home')} />;
    }
    
    if (currentScreen === 'signup') {
      return (
        <SignUp 
          onSignUp={handleSignUp} 
          onBack={() => setCurrentScreen('home')}
          onPrivacy={() => {
            setPreviousScreen('signup');
            setCurrentScreen('privacy');
          }}
          onTerms={() => {
            setPreviousScreen('signup');
            setCurrentScreen('terms');
          }}
        />
      );
    }
    
    if (currentScreen === 'privacy') {
      return <Privacy onBack={() => setCurrentScreen(previousScreen as any)} />;
    }
    
    if (currentScreen === 'terms') {
      return <Terms onBack={() => setCurrentScreen(previousScreen as any)} />;
    }
    
    return (
      <LoginScreen 
        onLogin={handleLogin}
        onForgotPassword={() => setCurrentScreen('forgot-password')}
        onSignUp={() => setCurrentScreen('signup')}
        onPrivacy={() => {
          setPreviousScreen('home');
          setCurrentScreen('privacy');
        }}
        onTerms={() => {
          setPreviousScreen('home');
          setCurrentScreen('terms');
        }}
        onBackToHome={() => {
          setShowLanding(true);
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50" dir="rtl">
      {/* Navigation Bar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {user && (
              <img 
                src={user.photoURL} 
                alt={user.name}
                className="w-10 h-10 rounded-full border-2 border-orange-200"
              />
            )}
            <div>
              <span className="text-gray-800 font-medium block">{user?.name}</span>
              <span className="text-xs text-gray-500">عضو نشط</span>
            </div>
          </div>
          <div className="flex gap-4">
            {currentScreen !== 'home' && (
              <button
                onClick={() => setCurrentScreen('home')}
                className="text-orange-600 hover:text-orange-700 font-medium transition-colors"
              >
                الرئيسية
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-md mx-auto">
        {currentScreen === 'home' && (
          <HomeScreen 
            onSelectService={() => setCurrentScreen('service')}
            onViewHistory={() => setCurrentScreen('history')}
            onViewProfile={() => setCurrentScreen('profile')}
            orders={orders}
            onTrackOrder={handleTrackOrder}
          />
        )}
        
        {currentScreen === 'service' && (
          <ServiceSelection onSelectService={handleServiceSelect} />
        )}
        
        {currentScreen === 'order' && selectedService && (
          <OrderForm 
            serviceType={selectedService}
            onSubmit={handleOrderSubmit}
            onCancel={() => setCurrentScreen('home')}
          />
        )}
        
        {currentScreen === 'history' && (
          <OrderHistory orders={orders} onReorder={handleReorder} onTrackOrder={handleTrackOrder} />
        )}
        
        {currentScreen === 'profile' && user && (
          <Profile 
            user={user} 
            onLogout={handleLogout}
            onDeleteAccount={handleDeleteAccount}
            onAccountInfo={() => setCurrentScreen('account-info')}
            onSettings={() => setCurrentScreen('settings')}
            onHelp={() => setCurrentScreen('help')}
            onPrivacy={() => setCurrentScreen('privacy')}
            onTerms={() => setCurrentScreen('terms')}
          />
        )}
        
        {currentScreen === 'account-info' && user && (
          <AccountInfo user={user} onBack={() => setCurrentScreen('profile')} onUpdateUser={handleUpdateUser} />
        )}
        
        {currentScreen === 'settings' && (
          <Settings onBack={() => setCurrentScreen('profile')} onLogout={handleLogout} />
        )}
        
        {currentScreen === 'help' && (
          <Help onBack={() => setCurrentScreen('profile')} />
        )}
        
        {currentScreen === 'privacy' && (
          <Privacy onBack={() => setCurrentScreen('profile')} />
        )}
        
        {currentScreen === 'terms' && (
          <Terms onBack={() => setCurrentScreen('profile')} />
        )}
        
        {currentScreen === 'order-tracking' && trackingOrder && (
          <OrderTracking onBack={() => setCurrentScreen('home')} order={trackingOrder} />
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 max-w-md mx-auto shadow-lg z-50">
        <div className="flex justify-around items-center py-2 px-3">
          <button
            onClick={() => setCurrentScreen('home')}
            className={`flex flex-col items-center gap-1.5 px-5 py-2.5 rounded-2xl transition-all relative ${
              currentScreen === 'home' 
                ? 'text-white' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {currentScreen === 'home' && (
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl shadow-lg"></div>
            )}
            <Home className={`text-2xl relative z-10 ${currentScreen === 'home' ? 'scale-110' : ''} transition-transform`} />
            <span className="text-xs font-medium relative z-10">الرئيسية</span>
          </button>
          <button
            onClick={() => setCurrentScreen('service')}
            className={`flex flex-col items-center gap-1.5 px-5 py-2.5 rounded-2xl transition-all relative ${
              currentScreen === 'service' || currentScreen === 'order' 
                ? 'text-white' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {(currentScreen === 'service' || currentScreen === 'order') && (
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl shadow-lg"></div>
            )}
            <PlusCircle className={`text-2xl relative z-10 ${(currentScreen === 'service' || currentScreen === 'order') ? 'scale-110' : ''} transition-transform`}/>
            <span className="text-xs font-medium relative z-10">طلب جديد</span>
          </button>
          <button
            onClick={() => setCurrentScreen('history')}
            className={`flex flex-col items-center gap-1.5 px-5 py-2.5 rounded-2xl transition-all relative ${
              currentScreen === 'history' 
                ? 'text-white' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {currentScreen === 'history' && (
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-purple-700 rounded-2xl shadow-lg"></div>
            )}
            <ClipboardList className={`text-2xl relative z-10 ${currentScreen === 'history' ? 'scale-110' : ''} transition-transform`}/>
            <span className="text-xs font-medium relative z-10">طلباتي</span>
          </button>
          <button
            onClick={() => setCurrentScreen('profile')}
            className={`flex flex-col items-center gap-1.5 px-5 py-2.5 rounded-2xl transition-all relative ${
              currentScreen === 'profile' 
                ? 'text-white' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {currentScreen === 'profile' && (
              <div className="absolute inset-0 bg-gradient-to-r from-green-600 to-green-700 rounded-2xl shadow-lg"></div>
            )}
            <User className={`text-2xl relative z-10 ${currentScreen === 'profile' ? 'scale-110' : ''} transition-transform`}/>
            <span className="text-xs font-medium relative z-10">الملف الشخصي</span>
          </button>
        </div>
      </div>

      {/* Delete Account Modal */}
      <DeleteAccountModal
        isOpen={showDeleteModal}
        onCancel={() => setShowDeleteModal(false)}
        onConfirm={confirmDeleteAccount}
      />
    </div>
  );
}