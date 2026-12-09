interface TermsProps {
  onBack: () => void;
}

export function Terms({ onBack }: TermsProps) {
  return (
    <div className="p-4 pb-24 bg-gray-50 min-h-screen" dir="rtl">
      <div className="mb-6 mt-2 flex items-center gap-3">
        <button
          onClick={onBack}
          className="text-gray-600 hover:text-gray-800"
        >
          <span className="text-2xl">→</span>
        </button>
        <h2 className="text-gray-800">شروط الاستخدام</h2>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="space-y-6">
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
            <p className="text-sm text-orange-900">
              <strong>آخر تحديث:</strong> 29 ديسمبر 2024
            </p>
            <p className="text-sm text-orange-800 mt-2">
              مرحباً بك في تطبيق Mounira TP للطعام المنزلي التقليدي. باستخدامك للتطبيق، فإنك توافق على الالتزام بهذه الشروط والأحكام.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">1. قبول الشروط</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              باستخدامك لتطبيق Mounira TP، سواء كزائر أو مستخدم مسجل، فإنك توافق على الالتزام بهذه الشروط والأحكام وسياسة الخصوصية الخاصة بنا. إذا لم توافق على أي من هذه الشروط، يرجى عدم استخدام التطبيق.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">2. وصف الخدمات</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              Mounira TP منصة لطلب الطعام المنزلي التقليدي الطازج. نحن نقدم:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
              <li><strong>أطباق رئيسية:</strong> كبسة، مندي، مظبي وأطباق منزلية تقليدية</li>
              <li><strong>حلويات شرقية:</strong> كنافة، بسبوسة، أم علي ومعمول طازج</li>
              <li><strong>مقبلات وسلطات:</strong> سمبوسة، فلافل، حمص ومتبل</li>
            </ul>
            <p className="text-sm text-gray-600 leading-relaxed mt-2">
              <strong>ملاحظة مهمة:</strong> جميع الأطباق محضرة بطريقة منزلية تقليدية باستخدام مكونات طازجة ومضمونة الجودة.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">3. التسجيل والحساب</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p className="leading-relaxed">
                <strong>أ. متطلبات التسجيل:</strong>
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>يجب أن تكون بعمر 18 عاماً أو أكثر</li>
                <li>تقديم معلومات دقيقة وكاملة وحديثة</li>
                <li>امتلاك عنوان بريد إلكتروني ورقم جوال صالحين</li>
              </ul>
              
              <p className="leading-relaxed mt-3">
                <strong>ب. مسؤولية الحساب:</strong>
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>أنت مسؤول عن الحفاظ على سرية كلمة المرور</li>
                <li>أنت مسؤول عن جميع الأنشطة التي تحدث في حسابك</li>
                <li>يجب إخطارنا فوراً بأي استخدام غير مصرح به</li>
                <li>لا يجوز نقل أو بيع حسابك لآخرين</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">4. الطلبات والتوصيل</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p className="leading-relaxed">
                <strong>أ. تقديم الطلب:</strong>
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>اختر الأطباق والتاريخ والوقت المناسبين للتوصيل</li>
                <li>قدم عنواناً دقيقاً وتفاصيل الوصول</li>
                <li>تأكد من صحة جميع المعلومات قبل التأكيد</li>
                <li>يتم تحضير الطعام طازجاً فور تأكيد الطلب</li>
              </ul>
              
              <p className="leading-relaxed mt-3">
                <strong>ب. الإلغاء والتعديل:</strong>
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>يمكن إلغاء الطلب مجاناً قبل ساعتين على الأقل من موعد التوصيل</li>
                <li>الإلغاء المتأخر (أقل من ساعتين) قد يخضع لرسوم 20 ريال</li>
                <li>الإلغاء بعد بدء التحضير يخضع لرسوم 50% من قيمة الطلب</li>
                <li>التعديل على الطلب متاح قبل 3 ساعات على الأقل</li>
              </ul>

              <p className="leading-relaxed mt-3">
                <strong>ج. وقت التوصيل:</strong>
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>وقت التحضير والتوصيل: 45-60 دقيقة</li>
                <li>قد يتأخر التوصيل في أوقات الذروة</li>
                <li>سيتم إخطارك بأي تأخير متوقع</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">5. الأسعار والدفع</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>جميع الأسعار المعروضة <strong>شاملة ضريبة القيمة المضافة (15%)</strong></li>
                <li>الدفع حالياً <strong>نقداً فقط</strong> عند التوصيل</li>
                <li>نحتفظ بالحق في تغيير الأسعار في أي وقت</li>
                <li>الأسعار قد تختلف بناءً على نوع الطبق والموقع</li>
                <li>رسوم التوصيل مجانية داخل حدود المدينة</li>
                <li>قد تُطبق رسوم إضافية للمواقع البعيدة</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">6. جودة الطعام والسلامة</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p className="leading-relaxed">
                <strong>أ. التزامنا بالجودة:</strong>
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>جميع الأطباق محضرة بمكونات طازجة ومضمونة</li>
                <li>نلتزم بأعلى معايير النظافة والسلامة الغذائية</li>
                <li>جميع المطابخ مرخصة من وزارة البلديات</li>
                <li>نستخدم عبوات آمنة وصحية للتوصيل</li>
              </ul>
              
              <p className="leading-relaxed mt-3">
                <strong>ب. الشكاوى والاستبدال:</strong>
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>في حالة وجود مشكلة في الطعام، يرجى التواصل خلال ساعة من التوصيل</li>
                <li>سنقوم باستبدال الطلب أو إعادة المبلغ حسب الحالة</li>
                <li>الطلبات المستهلكة بالكامل لا تخضع للاستبدال</li>
                <li>يجب توثيق أي مشكلة بصور واضحة</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">7. الحساسية والقيود الغذائية</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              إذا كان لديك حساسية غذائية أو قيود خاصة، يجب إبلاغنا مسبقاً. نحاول تلبية جميع الطلبات الخاصة، لكننا لا نضمن خلو الأطباق تماماً من مسببات الحساسية بسبب طبيعة المطبخ المشترك.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">8. الاستخدام المقبول</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              يحظر استخدام التطبيق لأي من الأغراض التالية:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
              <li>أي نشاط غير قانوني أو احتيالي</li>
              <li>إرسال محتوى مسيء أو ضار</li>
              <li>محاولة اختراق أو تعطيل التطبيق</li>
              <li>انتحال شخصية الآخرين</li>
              <li>جمع معلومات المستخدمين الآخرين</li>
              <li>استخدام التطبيق لأغراض تجارية دون إذن</li>
            </ul>
            <p className="text-sm text-gray-600 leading-relaxed mt-2">
              نحتفظ بالحق في تعليق أو إنهاء حسابك فوراً في حالة انتهاك هذه الشروط.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">9. الملكية الفكرية</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              جميع المحتويات والعلامات التجارية والشعارات والتصاميم الموجودة في التطبيق هي ملكية حصرية لـ Mounira TP أو مرخصة لنا. لا يجوز نسخها أو توزيعها أو استخدامها تجارياً دون إذن كتابي مسبق.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">10. حماية البيانات</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              نلتزم بحماية بياناتك الشخصية وفقاً لسياسة الخصوصية الخاصة بنا. باستخدامك للتطبيق، فإنك توافق على جمع واستخدام معلوماتك كما هو موضح في سياسة الخصوصية.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">11. التعديلات على الشروط</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              نحتفظ بالحق في تعديل هذه الشروط في أي وقت. سيتم إخطارك بأي تغييرات جوهرية عبر البريد الإلكتروني أو إشعار داخل التطبيق. استمرارك في استخدام التطبيق بعد التعديلات يعني موافقتك على الشروط الجديدة.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">12. إنهاء الخدمة</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p className="leading-relaxed">
                يمكنك إنهاء حسابك في أي وقت من خلال:
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>الذهاب إلى الإعدادات {'>'} حذف الحساب</li>
                <li>التواصل مع خدمة العملاء</li>
              </ul>
              <p className="leading-relaxed mt-2">
                نحتفظ بالحق في تعليق أو إنهاء حسابك إذا:
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>انتهكت هذه الشروط</li>
                <li>قدمت معلومات خاطئة أو مضللة</li>
                <li>أسأت استخدام التطبيق أو الخدمات</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">13. القانون الحاكم وحل النزاعات</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              تخضع هذه الشروط وتفسر وفقاً لقوانين <strong>المملكة العربية السعودية</strong>. أي نزاع ينشأ عن استخدام التطبيق يُحل بالطرق الودية أولاً، وإذا تعذر ذلك، تُحال النزاعات إلى المحاكم المختصة في المملكة.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">14. أحكام عامة</h3>
            <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
              <li>إذا تبين أن أي بند من هذه الشروط غير قابل للتنفيذ، تبقى البنود الأخرى سارية</li>
              <li>عدم ممارستنا لأي حق لا يعني التنازل عنه</li>
              <li>هذه الشروط تمثل الاتفاق الكامل بيننا وبينك</li>
            </ul>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5 mt-6">
            <h3 className="text-gray-800 mb-3">📧 للاستفسارات والدعم</h3>
            <div className="space-y-2 text-sm">
              <p className="text-gray-700">
                <strong>خدمة العملاء:</strong>{' '}
                <a href="mailto:support@mouniratp.shop" className="text-orange-600 hover:text-orange-700 underline">
                  support@mouniratp.shop
                </a>
              </p>
              <p className="text-gray-700">
                <strong>الاستفسارات القانونية:</strong>{' '}
                <a href="mailto:legal@mouniratp.shop" className="text-orange-600 hover:text-orange-700 underline">
                  legal@mouniratp.shop
                </a>
              </p>
              <p className="text-gray-700">
                <strong>الهاتف:</strong>{' '}
                <a href="tel:+966555123456" className="text-amber-600 hover:text-amber-700">
                  +966 555 123 456
                </a>
              </p>
              <p className="text-gray-700">
                <strong>الموقع الإلكتروني:</strong>{' '}
                <a href="http://mouniratp.shop" target="_blank" rel="noopener noreferrer" className="text-orange-600 hover:text-orange-700 underline">
                  http://mouniratp.shop
                </a>
              </p>
              <p className="text-gray-700 mt-3">
                <strong>شروط الاستخدام متاحة دائماً على:</strong>{' '}
                <a href="http://mouniratp.shop/terms" target="_blank" rel="noopener noreferrer" className="text-orange-600 hover:text-orange-700 underline">
                  http://mouniratp.shop/terms
                </a>
              </p>
            </div>
          </div>

          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 text-center">
            <p className="text-sm text-orange-900">
              شكراً لاستخدامك Mounira TP 🍽️<br/>
              نسعى دائماً لتقديم أطيب الأكلات المنزلية لك
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
