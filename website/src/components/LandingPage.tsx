import { Star, Download, Apple, Smartphone, ChefHat, Clock, Shield, Heart, ArrowLeft, Menu, X } from 'lucide-react';
import { useState } from 'react';

interface LandingPageProps {
  onGetStarted: () => void;
  onBlog: () => void;
  onContact: () => void;
}

export function LandingPage({ onGetStarted, onBlog, onContact }: LandingPageProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const testimonials = [
    {
      name: 'سارة أحمد',
      rating: 5,
      comment: 'أفضل تطبيق للطعام المنزلي! الأكل طازج ولذيذ جداً، والتوصيل دائماً في الوقت المحدد.',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
      date: 'منذ أسبوعين'
    },
    {
      name: 'محمد العتيبي',
      rating: 5,
      comment: 'جودة عالية وأسعار معقولة. التطبيق سهل الاستخدام والخدمة ممتازة.',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mohamed',
      date: 'منذ شهر'
    },
    {
      name: 'فاطمة السعيد',
      rating: 5,
      comment: 'تجربة رائعة! الطعام يذكرني بطبخ أمي. شكراً Mounira TP على هذه الخدمة المميزة.',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Fatima',
      date: 'منذ 3 أيام'
    },
    {
      name: 'عبدالله خالد',
      rating: 5,
      comment: 'خدمة احترافية وطعام شهي. أطلب منهم كل أسبوع ودائماً راضي عن الجودة.',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Abdullah',
      date: 'منذ أسبوع'
    },
    {
      name: 'نورة محمد',
      rating: 5,
      comment: 'التطبيق سهل جداً والطلب يصل ساخن وطازج. الحلويات خاصة لذيذة جداً!',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Noura',
      date: 'منذ يومين'
    },
    {
      name: 'خالد السهلي',
      rating: 5,
      comment: 'أفضل خيار للطعام المنزلي الصحي. نظيف ومطبوخ بعناية. أنصح الجميع بتجربته.',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Khaled',
      date: 'منذ 5 أيام'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-rose-50 to-pink-50" dir="rtl">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-lg shadow-sm sticky top-0 z-50 border-b border-orange-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-pink-600 rounded-xl flex items-center justify-center">
                <ChefHat className="w-6 h-6 text-white" strokeWidth={2.5} />
              </div>
              <div>
                <h1 className="font-bold text-gray-800">Mounira TP</h1>
                <p className="text-xs text-gray-600">طعام منزلي أصيل</p>
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-gray-700 hover:text-orange-600 transition-colors">المميزات</a>
              <a href="#testimonials" className="text-gray-700 hover:text-orange-600 transition-colors">آراء العملاء</a>
              <a href="#download" className="text-gray-700 hover:text-orange-600 transition-colors">التحميل</a>
              <button onClick={onBlog} className="text-gray-700 hover:text-orange-600 transition-colors">المدونة</button>
              <button onClick={onContact} className="text-gray-700 hover:text-orange-600 transition-colors">تواصل معنا</button>
              <button
                onClick={onGetStarted}
                className="bg-gradient-to-r from-orange-600 to-pink-600 hover:from-orange-700 hover:to-pink-700 text-white px-6 py-2 rounded-xl transition-all shadow-md"
              >
                ابدأ الآن
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-gray-700"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 py-4">
            <div className="flex flex-col gap-4 px-4">
              <a href="#features" className="text-gray-700 hover:text-orange-600 transition-colors">المميزات</a>
              <a href="#testimonials" className="text-gray-700 hover:text-orange-600 transition-colors">آراء العملاء</a>
              <a href="#download" className="text-gray-700 hover:text-orange-600 transition-colors">التحميل</a>
              <button onClick={onBlog} className="text-gray-700 hover:text-orange-600 transition-colors text-right">المدونة</button>
              <button onClick={onContact} className="text-gray-700 hover:text-orange-600 transition-colors text-right">تواصل معنا</button>
              <button
                onClick={onGetStarted}
                className="bg-gradient-to-r from-orange-600 to-pink-600 text-white px-6 py-2 rounded-xl"
              >
                ابدأ الآن
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 px-4 py-2 rounded-full mb-6">
                <Star className="w-4 h-4 fill-current" />
                <span className="text-sm font-medium">أكثر من 10,000 عميل سعيد</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                طعام منزلي <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-pink-600">أصيل وصحي</span>
              </h1>
              <p className="text-xl text-gray-700 mb-8 leading-relaxed">
                استمتع بألذ الأطباق المنزلية المحضرة بحب وعناية، مع توصيل سريع إلى باب منزلك
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={onGetStarted}
                  className="bg-gradient-to-r from-orange-600 to-pink-600 hover:from-orange-700 hover:to-pink-700 text-white px-8 py-4 rounded-2xl text-lg font-medium shadow-xl hover:shadow-2xl transition-all transform hover:scale-105"
                >
                  اطلب الآن
                </button>
                <a
                  href="#download"
                  className="bg-white hover:bg-gray-50 text-gray-800 px-8 py-4 rounded-2xl text-lg font-medium border-2 border-gray-200 transition-all"
                >
                  حمّل التطبيق
                </a>
              </div>
              <div className="flex items-center gap-8 mt-8">
                <div>
                  <p className="text-3xl font-bold text-gray-900">10K+</p>
                  <p className="text-sm text-gray-600">عميل سعيد</p>
                </div>
                <div className="w-px h-12 bg-gray-300"></div>
                <div>
                  <p className="text-3xl font-bold text-gray-900">4.9</p>
                  <p className="text-sm text-gray-600">تقييم التطبيق</p>
                </div>
                <div className="w-px h-12 bg-gray-300"></div>
                <div>
                  <p className="text-3xl font-bold text-gray-900">30 دقيقة</p>
                  <p className="text-sm text-gray-600">متوسط التوصيل</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="relative z-10 bg-white rounded-3xl shadow-2xl p-8 transform rotate-3 hover:rotate-0 transition-transform duration-300">
                <div className="absolute -top-6 -right-6 w-24 h-24 bg-orange-500 rounded-full opacity-20 blur-2xl"></div>
                <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-pink-500 rounded-full opacity-20 blur-2xl"></div>
                <img
                  src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop"
                  alt="طعام منزلي شهي"
                  className="rounded-2xl w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">لماذا Mounira TP؟</h2>
            <p className="text-xl text-gray-600">نقدم لك أفضل تجربة طعام منزلي</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-3xl p-8 hover:shadow-xl transition-all transform hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mb-6">
                <ChefHat className="w-8 h-8 text-white" strokeWidth={2.5} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">طعام منزلي أصيل</h3>
              <p className="text-gray-700 leading-relaxed">
                جميع أطباقنا محضرة بأيدي طهاة محترفين باستخدام مكونات طازجة وعالية الجودة
              </p>
            </div>

            <div className="bg-gradient-to-br from-pink-50 to-pink-100 rounded-3xl p-8 hover:shadow-xl transition-all transform hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-pink-600 rounded-2xl flex items-center justify-center mb-6">
                <Clock className="w-8 h-8 text-white" strokeWidth={2.5} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">توصيل سريع</h3>
              <p className="text-gray-700 leading-relaxed">
                نضمن لك وصول طلبك ساخناً وطازجاً في أسرع وقت ممكن بفضل شبكة التوصيل المميزة
              </p>
            </div>

            <div className="bg-gradient-to-br from-rose-50 to-rose-100 rounded-3xl p-8 hover:shadow-xl transition-all transform hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-br from-rose-500 to-rose-600 rounded-2xl flex items-center justify-center mb-6">
                <Shield className="w-8 h-8 text-white" strokeWidth={2.5} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">جودة مضمونة</h3>
              <p className="text-gray-700 leading-relaxed">
                نلتزم بأعلى معايير النظافة والجودة، وجميع أطباقنا حلال ومطابقة للمواصفات
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-4 bg-gradient-to-br from-orange-50 to-pink-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">آراء عملائنا</h2>
            <p className="text-xl text-gray-600">ماذا يقول عملاؤنا عن تجربتهم معنا</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
              >
                <div className="flex items-center gap-3 mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full border-2 border-orange-200"
                  />
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                    <p className="text-xs text-gray-500">{testimonial.date}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-orange-500 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-gray-700 leading-relaxed">{testimonial.comment}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section id="download" className="py-20 px-4 bg-gradient-to-r from-orange-600 via-pink-600 to-rose-600 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full -translate-x-48 -translate-y-48 blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full translate-x-48 translate-y-48 blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">حمّل التطبيق الآن</h2>
            <p className="text-xl text-white/90">متوفر على جميع المنصات</p>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            <button className="bg-white hover:bg-gray-100 text-gray-900 px-8 py-4 rounded-2xl flex items-center gap-4 shadow-xl transition-all transform hover:scale-105">
              <Apple className="w-10 h-10" strokeWidth={2} />
              <div className="text-right">
                <p className="text-xs text-gray-600">متوفر على</p>
                <p className="text-lg font-bold">App Store</p>
              </div>
            </button>
            <button className="bg-white hover:bg-gray-100 text-gray-900 px-8 py-4 rounded-2xl flex items-center gap-4 shadow-xl transition-all transform hover:scale-105">
              <Smartphone className="w-10 h-10" strokeWidth={2} />
              <div className="text-right">
                <p className="text-xs text-gray-600">متوفر على</p>
                <p className="text-lg font-bold">Google Play</p>
              </div>
            </button>
          </div>

          <div className="text-center mt-8">
            <p className="text-white/90 text-sm">أو جرب النسخة التجريبية الآن</p>
            <button
              onClick={onGetStarted}
              className="mt-4 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white px-8 py-3 rounded-xl font-medium border-2 border-white/30 transition-all"
            >
              النسخة التجريبية
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-pink-600 rounded-xl flex items-center justify-center">
                  <ChefHat className="w-6 h-6 text-white" strokeWidth={2.5} />
                </div>
                <div>
                  <h3 className="font-bold">Mounira TP</h3>
                  <p className="text-xs text-gray-400">طعام منزلي أصيل</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm">
                نقدم لك أفضل تجربة طعام منزلي بجودة عالية وأسعار مناسبة
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-4">روابط سريعة</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#features" className="hover:text-orange-400 transition-colors">المميزات</a></li>
                <li><a href="#testimonials" className="hover:text-orange-400 transition-colors">آراء العملاء</a></li>
                <li><a href="#download" className="hover:text-orange-400 transition-colors">التحميل</a></li>
                <li><button onClick={onBlog} className="hover:text-orange-400 transition-colors">المدونة</button></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">تواصل معنا</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>البريد: support@mouniratp.shop</li>
                <li>الجوال: +966 555 123 456</li>
                <li>العنوان: الرياض، المملكة العربية السعودية</li>
                <li><button onClick={onContact} className="hover:text-orange-400 transition-colors">نموذج التواصل</button></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">تابعنا</h4>
              <div className="flex gap-3">
                <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-orange-600 rounded-lg flex items-center justify-center transition-colors">
                  <span>📘</span>
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-orange-600 rounded-lg flex items-center justify-center transition-colors">
                  <span>📷</span>
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-orange-600 rounded-lg flex items-center justify-center transition-colors">
                  <span>🐦</span>
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
            <p>© 2024 Mounira TP. جميع الحقوق محفوظة</p>
            <p className="mt-2">
              تم التطوير بواسطة{' '}
              <a 
                href="https://hoskadev.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-orange-400 hover:text-orange-300 font-medium transition-colors"
              >
                Hoska Dev
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
