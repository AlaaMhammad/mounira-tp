import { useState } from 'react';
import { ArrowRight, Mail, Phone, MapPin, Send, CheckCircle, ExternalLink } from 'lucide-react';

interface ContactFormProps {
  onBack: () => void;
}

export function ContactForm({ onBack }: ContactFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // في التطبيق الحقيقي، سنرسل البيانات للسيرفر
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-rose-50 to-pink-50" dir="rtl">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-600 hover:text-orange-600 transition-colors mb-4"
          >
            <ArrowRight className="w-5 h-5" />
            <span>العودة للرئيسية</span>
          </button>
          <h1 className="text-4xl font-bold text-gray-900">تواصل معنا</h1>
          <p className="text-gray-600 mt-2">نحن هنا للإجابة على جميع استفساراتك</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">معلومات التواصل</h2>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">البريد الإلكتروني</h3>
                    <p className="text-gray-600">support@mouniratp.shop</p>
                    <p className="text-gray-600">info@mouniratp.shop</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-pink-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">الهاتف</h3>
                    <p className="text-gray-600">+966 555 123 456</p>
                    <p className="text-gray-600">متاح 24/7</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-rose-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-rose-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">العنوان</h3>
                    <p className="text-gray-600">الرياض، المملكة العربية السعودية</p>
                    <p className="text-gray-600">حي النخيل، شارع الملك فهد</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">تابعنا</h2>
              <div className="grid grid-cols-2 gap-4">
                <a
                  href="#"
                  className="flex items-center gap-3 p-4 bg-blue-50 hover:bg-blue-100 rounded-xl transition-colors"
                >
                  <span className="text-2xl">📘</span>
                  <span className="font-medium text-gray-900">Facebook</span>
                </a>
                <a
                  href="#"
                  className="flex items-center gap-3 p-4 bg-pink-50 hover:bg-pink-100 rounded-xl transition-colors"
                >
                  <span className="text-2xl">📷</span>
                  <span className="font-medium text-gray-900">Instagram</span>
                </a>
                <a
                  href="#"
                  className="flex items-center gap-3 p-4 bg-sky-50 hover:bg-sky-100 rounded-xl transition-colors"
                >
                  <span className="text-2xl">🐦</span>
                  <span className="font-medium text-gray-900">Twitter</span>
                </a>
                <a
                  href="#"
                  className="flex items-center gap-3 p-4 bg-green-50 hover:bg-green-100 rounded-xl transition-colors"
                >
                  <span className="text-2xl">💬</span>
                  <span className="font-medium text-gray-900">WhatsApp</span>
                </a>
              </div>
            </div>

            {/* About Hoska Dev */}
            <div className="bg-gradient-to-br from-orange-600 to-pink-600 rounded-2xl shadow-lg p-8 text-white">
              <h2 className="text-2xl font-bold mb-4">تم التطوير بواسطة Hoska Dev</h2>
              <p className="mb-6 leading-relaxed">
                شركة متخصصة في تطوير التطبيقات والمواقع الحديثة. نقدم حلولاً تقنية مبتكرة ومتكاملة للشركات والأفراد.
              </p>
              <div className="space-y-3">
                <a
                  href="https://hoskadev.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between bg-white/20 hover:bg-white/30 backdrop-blur-sm px-4 py-3 rounded-xl transition-all"
                >
                  <span>زيارة الموقع</span>
                  <ExternalLink className="w-5 h-5" />
                </a>
                <a
                  href="https://hoskadev.com/services"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between bg-white/20 hover:bg-white/30 backdrop-blur-sm px-4 py-3 rounded-xl transition-all"
                >
                  <span>خدماتنا</span>
                  <ExternalLink className="w-5 h-5" />
                </a>
                <a
                  href="https://hoskadev.com/portfolio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between bg-white/20 hover:bg-white/30 backdrop-blur-sm px-4 py-3 rounded-xl transition-all"
                >
                  <span>أعمالنا السابقة</span>
                  <ExternalLink className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-12 h-12 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-3">تم إرسال رسالتك بنجاح!</h2>
                <p className="text-gray-600">سنتواصل معك في أقرب وقت ممكن</p>
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">أرسل لنا رسالة</h2>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      الاسم الكامل *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-orange-500 focus:outline-none transition-colors"
                      placeholder="أحمد محمد"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      البريد الإلكتروني *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-orange-500 focus:outline-none transition-colors"
                      placeholder="example@email.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      رقم الجوال
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-orange-500 focus:outline-none transition-colors"
                      placeholder="+966 555 123 456"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      الموضوع *
                    </label>
                    <select
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-orange-500 focus:outline-none transition-colors"
                    >
                      <option value="">اختر الموضوع</option>
                      <option value="support">دعم فني</option>
                      <option value="order">استفسار عن طلب</option>
                      <option value="feedback">ملاحظات واقتراحات</option>
                      <option value="partnership">شراكات تجارية</option>
                      <option value="other">أخرى</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      الرسالة *
                    </label>
                    <textarea
                      required
                      rows={6}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-orange-500 focus:outline-none resize-none transition-colors"
                      placeholder="اكتب رسالتك هنا..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-orange-600 to-pink-600 hover:from-orange-700 hover:to-pink-700 text-white px-6 py-4 rounded-xl font-medium flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
                  >
                    <Send className="w-5 h-5" />
                    <span>إرسال الرسالة</span>
                  </button>
                </form>

                <p className="text-sm text-gray-500 text-center mt-6">
                  بإرسال هذا النموذج، أنت توافق على{' '}
                  <a href="#" className="text-orange-600 hover:text-orange-700">
                    سياسة الخصوصية
                  </a>
                </p>
              </>
            )}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-12 bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">الأسئلة الشائعة</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-bold text-gray-900 mb-2">ما هي مواعيد العمل؟</h3>
              <p className="text-gray-600">نحن متاحون 24/7 لتلقي الطلبات والاستفسارات</p>
            </div>
            <div>
              <h3 className="font-bold text-gray-900 mb-2">كم يستغرق الرد على الاستفسارات؟</h3>
              <p className="text-gray-600">عادةً نرد خلال 24 ساعة من تلقي رسالتك</p>
            </div>
            <div>
              <h3 className="font-bold text-gray-900 mb-2">هل يمكنني زيارة المكتب؟</h3>
              <p className="text-gray-600">نعم، يمكنك زيارتنا بعد حجز موعد مسبق</p>
            </div>
            <div>
              <h3 className="font-bold text-gray-900 mb-2">كيف يمكنني الإبلاغ عن مشكلة؟</h3>
              <p className="text-gray-600">استخدم نموذج التواصل أعلاه واختر "دعم فني"</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
