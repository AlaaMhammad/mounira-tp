import { ArrowRight, Calendar, User, Clock, ExternalLink, Share2 } from 'lucide-react';
import { useState } from 'react';

interface BlogPageProps {
  onBack: () => void;
}

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  readTime: string;
  image: string;
  content: string;
}

export function BlogPage({ onBack }: BlogPageProps) {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  const blogPosts: BlogPost[] = [
    {
      id: 1,
      title: 'دليل شامل لتطوير تطبيقات الموبايل باستخدام React Native',
      excerpt: 'اكتشف كيف تبني تطبيقات موبايل احترافية باستخدام React Native مع أفضل الممارسات من خبراء Hoska Dev',
      date: '2024-12-15',
      author: 'فريق Hoska Dev',
      readTime: '10 دقائق',
      image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=400&fit=crop',
      content: `
# دليل شامل لتطوير تطبيقات الموبايل باستخدام React Native

في عصر التحول الرقمي الذي نعيشه، أصبحت تطبيقات الموبايل جزءاً لا يتجزأ من حياتنا اليومية. سواء كنت تريد طلب طعام، حجز موعد، أو إدارة أعمالك، فإن التطبيقات هي الحل الأمثل. في **[Hoska Dev](https://hoskadev.com)** نؤمن بأن تطوير التطبيقات يجب أن يكون سريعاً وفعّالاً دون التنازل عن الجودة، ولهذا نعتمد على React Native كأحد أهم أدواتنا.

## ما هو React Native؟

React Native هو إطار عمل مفتوح المصدر طورته Facebook (Meta) يسمح لك ببناء تطبيقات موبايل أصلية باستخدام JavaScript و React. الميزة الأساسية هي أنك تكتب الكود مرة واحدة ويعمل على iOS و Android، مما يوفر الوقت والتكلفة بشكل كبير.

في **Hoska Dev**، استخدمنا React Native لتطوير العديد من التطبيقات الناجحة، بما في ذلك تطبيق Mounira TP للطعام المنزلي. تابع معنا هذا الدليل الشامل لتتعلم كيف تبدأ رحلتك في تطوير التطبيقات.

## لماذا React Native؟

### 1. كتابة الكود مرة واحدة
بدلاً من كتابة كود منفصل لـ iOS باستخدام Swift و Android باستخدام Kotlin، يمكنك كتابة كود واحد يعمل على المنصتين. هذا يعني:
- توفير 50% أو أكثر من وقت التطوير
- سهولة الصيانة والتحديث
- فريق تطوير أصغر وأكثر كفاءة

### 2. أداء عالي
على عكس الاعتقاد الشائع، React Native لا يعمل في WebView. بل يستخدم مكونات أصلية حقيقية، مما يعني أداء قريب جداً من التطبيقات الأصلية المكتوبة بـ Swift أو Kotlin.

### 3. مجتمع ضخم ودعم قوي
مع أكثر من 2000 مساهم في المشروع وملايين المطورين حول العالم، ستجد دائماً حلولاً لأي مشكلة تواجهها. في **[Hoska Dev](https://hoskadev.com/services)** نستفيد من هذا المجتمع الضخم لتقديم حلول مبتكرة لعملائنا.

### 4. Hot Reload
ميزة رائعة تسمح لك برؤية التغييرات فوراً دون إعادة تشغيل التطبيق بالكامل. هذا يزيد الإنتاجية بشكل كبير.

## البدء مع React Native

### المتطلبات الأساسية
قبل أن تبدأ، تحتاج إلى:
- معرفة جيدة بـ JavaScript و React
- Node.js و npm مثبتة على جهازك
- محرر نصوص (نوصي بـ Visual Studio Code)
- Android Studio للتطوير على Android
- Xcode للتطوير على iOS (Mac فقط)

### تثبيت React Native

\`\`\`bash
# تثبيت React Native CLI
npm install -g react-native-cli

# إنشاء مشروع جديد
npx react-native init MyFirstApp

# الدخول للمشروع
cd MyFirstApp

# تشغيل التطبيق على Android
npx react-native run-android

# تشغيل التطبيق على iOS
npx react-native run-ios
\`\`\`

## بناء أول تطبيق لك

دعنا نبني تطبيق بسيط لطلب الطعام (مشابه لما فعلناه في Mounira TP):

\`\`\`javascript
import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity,
  FlatList
} from 'react-native';

const FoodApp = () => {
  const [dishes, setDishes] = useState([
    { id: '1', name: 'كبسة لحم', price: 50 },
    { id: '2', name: 'مندي دجاج', price: 45 },
    { id: '3', name: 'كنافة', price: 35 }
  ]);

  const renderDish = ({ item }) => (
    <TouchableOpacity style={styles.dishCard}>
      <Text style={styles.dishName}>{item.name}</Text>
      <Text style={styles.dishPrice}>{item.price} ريال</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>قائمة الطعام</Text>
      <FlatList
        data={dishes}
        renderItem={renderDish}
        keyExtractor={item => item.id}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff'
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center'
  },
  dishCard: {
    padding: 15,
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
    marginBottom: 10
  },
  dishName: {
    fontSize: 18,
    fontWeight: '600'
  },
  dishPrice: {
    fontSize: 16,
    color: '#ff6b6b',
    marginTop: 5
  }
});

export default FoodApp;
\`\`\`

## أفضل الممارسات من خبراء Hoska Dev

بعد تطوير العشرات من التطبيقات في **[Hoska Dev](https://hoskadev.com)** تعلمنا الكثير. إليك أهم النصائح:

### 1. استخدم TypeScript
TypeScript يضيف نظام أنواع قوي لـ JavaScript، مما يقلل الأخطاء ويسهل الصيانة. جميع مشاريعنا الجديدة نستخدم فيها TypeScript.

### 2. اتبع معايير البرمجة النظيفة
- استخدم أسماء متغيرات واضحة ومعبرة
- قسّم الكود إلى مكونات صغيرة قابلة لإعادة الاستخدام
- اكتب تعليقات توضيحية عند الحاجة
- اتبع دليل الأسلوب (Style Guide)

### 3. إدارة الحالة بذكاء
للتطبيقات الصغيرة، useState و useContext كافية. للتطبيقات الكبيرة، استخدم Redux أو MobX أو Zustand.

### 4. الأداء أولاً
- استخدم FlatList بدلاً من ScrollView للقوائم الطويلة
- استخدم memo و useMemo و useCallback لتحسين الأداء
- تجنب الرندر غير الضروري
- استخدم الصور بأحجام مناسبة

### 5. الاختبار ضروري
نحن في **Hoska Dev** نؤمن بأهمية الاختبار. استخدم:
- Jest للاختبارات الوحدية (Unit Tests)
- React Testing Library لاختبار المكونات
- Detox للاختبارات الشاملة (E2E Tests)

## التعامل مع API

معظم التطبيقات تحتاج للتواصل مع خادم. إليك مثال:

\`\`\`javascript
import React, { useState, useEffect } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';

const MenuScreen = () => {
  const [dishes, setDishes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDishes();
  }, []);

  const fetchDishes = async () => {
    try {
      const response = await fetch('https://api.example.com/dishes');
      const data = await response.json();
      setDishes(data);
    } catch (error) {
      console.error('Error fetching dishes:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <ActivityIndicator size="large" color="#ff6b6b" />;
  }

  return (
    <View>
      {dishes.map(dish => (
        <Text key={dish.id}>{dish.name}</Text>
      ))}
    </View>
  );
};
\`\`\`

## التنقل بين الشاشات

استخدم React Navigation، المكتبة الأشهر للتنقل:

\`\`\`bash
npm install @react-navigation/native
npm install @react-navigation/stack
npm install react-native-screens react-native-safe-area-context
\`\`\`

مثال:

\`\`\`javascript
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

const Stack = createStackNavigator();

function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Menu" component={MenuScreen} />
        <Stack.Screen name="Order" component={OrderScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
\`\`\`

## نشر التطبيق

بعد اكتمال التطوير والاختبار، حان وقت النشر:

### لـ Google Play Store:
1. أنشئ حساب مطور (تكلفة لمرة واحدة: 25$)
2. أنشئ ملف APK أو AAB موقّع
3. املأ بيانات التطبيق (الوصف، الصور، إلخ)
4. ارفع التطبيق وانتظر المراجعة

### لـ Apple App Store:
1. انضم لـ Apple Developer Program (99$ سنوياً)
2. أنشئ ملف IPA موقّع
3. استخدم App Store Connect لرفع التطبيق
4. املأ البيانات المطلوبة وانتظر المراجعة

في **[Hoska Dev](https://hoskadev.com/contact)** نساعد عملاءنا في جميع خطوات النشر وما بعدها.

## الخلاصة

React Native هو أداة قوية لتطوير تطبيقات موبايل عالية الجودة بسرعة وكفاءة. مع الممارسة والالتزام بأفضل الممارسات، يمكنك بناء تطبيقات رائعة تنافس التطبيقات الأصلية.

في **Hoska Dev** نفخر بخبرتنا في تطوير تطبيقات React Native، ونحن دائماً مستعدون لمساعدتك في تحويل فكرتك إلى واقع. تواصل معنا عبر [موقعنا](https://hoskadev.com) أو تابعنا على وسائل التواصل الاجتماعي لمزيد من المحتوى التقني المفيد.

**موارد مفيدة:**
- [موقع Hoska Dev الرسمي](https://hoskadev.com)
- [خدماتنا في تطوير التطبيقات](https://hoskadev.com/services)
- [تواصل معنا للاستشارات](https://hoskadev.com/contact)
- [مدونة Hoska Dev التقنية](https://hoskadev.com/blog)

---

*هذا المقال من إعداد فريق Hoska Dev - شريكك في التحول الرقمي*
      `
    },
    {
      id: 2,
      title: 'تصميم واجهات المستخدم الحديثة: من Figma إلى الكود',
      excerpt: 'رحلة شاملة لتحويل تصاميم Figma إلى واجهات مستخدم تفاعلية مع نصائح من فريق Hoska Dev المتخصص',
      date: '2024-12-10',
      author: 'فريق التصميم - Hoska Dev',
      readTime: '12 دقيقة',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=400&fit=crop',
      content: `
# تصميم واجهات المستخدم الحديثة: من Figma إلى الكود

في عالم تطوير التطبيقات والمواقع، تُعد واجهة المستخدم (UI) والتجربة (UX) من أهم عوامل النجاح. لا يكفي أن يكون تطبيقك وظيفياً فقط، بل يجب أن يكون جميلاً وسهل الاستخدام أيضاً. في **[Hoska Dev](https://hoskadev.com)** نؤمن بأن التصميم الجيد هو استثمار وليس تكلفة.

## لماذا التصميم مهم؟

دعنا نبدأ بحقائق مثيرة للاهتمام:
- 94% من الانطباعات الأولى عن الموقع مرتبطة بالتصميم
- 88% من المستخدمين لن يعودوا لموقع بعد تجربة سيئة
- التطبيقات ذات التصميم الجيد تحقق معدلات تحويل أعلى بـ 200%

هذه الإحصائيات تشرح لماذا نولي في **Hoska Dev** اهتماماً كبيراً لكل تفصيل في التصميم.

## الأدوات التي نستخدمها

### Figma: الأداة الأمثل للتصميم التعاوني

Figma ثورة في عالم التصميم. إليك لماذا نحبها في **[Hoska Dev](https://hoskadev.com/services)**:

1. **التعاون في الوقت الفعلي**: يمكن لفريق التصميم بأكمله العمل على نفس الملف
2. **قائمة على السحابة**: لا حاجة لتثبيت برامج ضخمة
3. **النماذج التفاعلية**: يمكنك إنشاء نماذج تفاعلية بدون كود
4. **مكتبات المكونات**: أنشئ مكونات قابلة لإعادة الاستخدام
5. **التكامل مع أدوات التطوير**: تصدير الأكواد مباشرة

### مبادئ التصميم الأساسية

قبل أن تفتح Figma، يجب أن تفهم المبادئ الأساسية:

#### 1. التسلسل البصري (Visual Hierarchy)
الأهم أولاً. استخدم:
- الحجم: العناصر الأكبر تجذب الانتباه
- اللون: الألوان الزاهية تبرز أكثر
- المسافات: المساحات البيضاء توجه العين
- التباين: الاختلافات تخلق نقاط تركيز

#### 2. التناسق (Consistency)
كل شيء يجب أن يبدو أنه من نفس العائلة:
- نظام ألوان موحد
- خطوط متسقة
- أحجام وأبعاد منتظمة
- أنماط تفاعل متشابهة

#### 3. البساطة (Simplicity)
كما يقول Antoine de Saint-Exupéry: "الكمال يُحقق ليس عندما لا يكون هناك شيء لإضافته، بل عندما لا يكون هناك شيء لإزالته"

## سير العمل: من الفكرة إلى الكود

في **Hoska Dev** نتبع منهجية مدروسة:

### المرحلة 1: البحث والتحليل

قبل أي شيء، نفهم:
- من هو المستخدم المستهدف؟
- ما هي احتياجاته وتوقعاته؟
- من هم المنافسون؟
- ما هي أفضل الممارسات في المجال؟

نستخدم أدوات مثل:
- User Personas
- User Journey Maps
- Competitive Analysis
- Wireframes

### المرحلة 2: التصميم في Figma

#### إنشاء نظام التصميم (Design System)

\`\`\`
مكونات نظام التصميم:
├── الألوان (Colors)
│   ├── ألوان أساسية (Primary)
│   ├── ألوان ثانوية (Secondary)
│   └── ألوان الحالة (Status)
├── الخطوط (Typography)
│   ├── العناوين (Headings)
│   ├── النصوص (Body)
│   └── التسميات (Labels)
├── التباعد (Spacing)
│   └── نظام 8px
├── المكونات (Components)
│   ├── الأزرار (Buttons)
│   ├── الحقول (Inputs)
│   ├── البطاقات (Cards)
│   └── القوائم (Menus)
└── الأيقونات (Icons)
\`\`\`

#### نصائح Figma احترافية من Hoska Dev:

1. **استخدم Auto Layout**: يشبه Flexbox في CSS
2. **أنشئ Components**: لكل عنصر متكرر
3. **استخدم Variants**: للحالات المختلفة لنفس المكون
4. **نظم الطبقات**: استخدم أسماء واضحة ومجلدات
5. **استخدم Constraints**: للتصميم المتجاوب

### المرحلة 3: التحويل إلى كود

هنا يأتي دور المطورين في **[Hoska Dev](https://hoskadev.com/contact)**. العملية ليست مجرد نسخ ولصق:

#### أ. تحليل التصميم

قبل الكتابة، نفهم:
- ما هي المكونات القابلة لإعادة الاستخدام؟
- ما هي الحالات المختلفة؟
- كيف يتفاعل المستخدم مع كل عنصر؟

#### ب. بناء المكونات

مثال: تحويل زر من Figma إلى React:

\`\`\`jsx
// Button Component
import React from 'react';
import './Button.css';

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'medium',
  disabled = false,
  onClick 
}) => {
  return (
    <button
      className={\`btn btn-\${variant} btn-\${size}\`}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default Button;
\`\`\`

\`\`\`css
/* Button.css */
.btn {
  font-family: 'Cairo', sans-serif;
  border-radius: 12px;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: 600;
}

.btn-primary {
  background: linear-gradient(135deg, #FF6B6B 0%, #FF8E53 100%);
  color: white;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 20px rgba(255, 107, 107, 0.3);
}

.btn-medium {
  padding: 12px 24px;
  font-size: 16px;
}

.btn-large {
  padding: 16px 32px;
  font-size: 18px;
}
\`\`\`

## التصميم المتجاوب (Responsive Design)

في عصر الموبايل، التصميم المتجاوب ليس خياراً:

### منهجية Mobile-First

نبدأ بالموبايل ثم نوسع للشاشات الأكبر:

\`\`\`css
/* Mobile First */
.container {
  padding: 16px;
  max-width: 100%;
}

/* Tablet */
@media (min-width: 768px) {
  .container {
    padding: 24px;
    max-width: 720px;
    margin: 0 auto;
  }
}

/* Desktop */
@media (min-width: 1024px) {
  .container {
    padding: 32px;
    max-width: 1200px;
  }
}
\`\`\`

## الرسوم المتحركة (Animations)

الحركة تضيف الحياة للتصميم:

\`\`\`css
/* Smooth Transitions */
.card {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.card:hover {
  transform: translateY(-8px) scale(1.02);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
}

/* Loading Animation */
@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}

.loading {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
\`\`\`

## إمكانية الوصول (Accessibility)

التصميم الجيد يكون متاحاً للجميع. في **Hoska Dev** نلتزم بـ WCAG 2.1:

### قواعد أساسية:

1. **التباين اللوني**: نسبة 4.5:1 على الأقل
2. **حجم النص**: 16px على الأقل للنص الأساسي
3. **أهداف اللمس**: 44x44px على الأقل
4. **التنقل بالكيبورد**: كل عنصر تفاعلي يجب أن يكون قابل للوصول
5. **النصوص البديلة**: لجميع الصور والأيقونات

\`\`\`jsx
// Accessible Button
<button
  aria-label="إضافة إلى السلة"
  aria-pressed={isInCart}
  onClick={handleAddToCart}
>
  <ShoppingCart aria-hidden="true" />
  <span>أضف إلى السلة</span>
</button>
\`\`\`

## الأداء والتحسين

التصميم الجميل بطيء التحميل = تصميم سيء:

### نصائح للأداء:

1. **تحسين الصور**: استخدم WebP، و lazy loading
2. **تقليل CSS**: احذف الأنماط غير المستخدمة
3. **استخدام SVG**: للأيقونات والشعارات
4. **تجنب الرسوم المتحركة الثقيلة**: استخدم transform و opacity فقط

## مشروع عملي: تطبيق Mounira TP

دعونا نشارككم كيف صممنا تطبيق Mounira TP في **[Hoska Dev](https://hoskadev.com)**:

### 1. التحدي
تصميم تطبيق طعام منزلي يعكس الدفء والأصالة العربية

### 2. الحل
- **نظام الألوان**: درجات دافئة (برتقالي، وردي، أحمر)
- **الخط**: خط عربي واضح وجميل
- **الأيقونات**: أيقونات طعام مخصصة
- **الصور**: صور طعام عالية الجودة

### 3. النتيجة
تطبيق جميل وسهل الاستخدام مع معدل رضا 4.9/5

## الأدوات المساعدة

إليك صندوق أدوات المصمم في **Hoska Dev**:

### للتصميم:
- **Figma**: التصميم الأساسي
- **Adobe Illustrator**: الشعارات والرسومات
- **Adobe Photoshop**: تعديل الصور

### للألوان:
- **Coolors**: توليد لوحات ألوان
- **Adobe Color**: تناسق الألوان
- **Contrast Checker**: فحص التباين

### للخطوط:
- **Google Fonts**: خطوط مجانية
- **Font Squirrel**: خطوط للاستخدام التجاري

### للأيقونات:
- **Lucide Icons**: أيقونات React
- **Font Awesome**: مكتبة أيقونات ضخمة
- **Heroicons**: أيقونات Tailwind

## الخلاصة

تصميم واجهات المستخدم فن وعلم في آن واحد. يتطلب فهماً عميقاً للمستخدمين، معرفة بالمبادئ الأساسية، وإتقاناً للأدوات الحديثة.

في **[Hoska Dev](https://hoskadev.com)** نجمع بين التصميم الجميل والكود النظيف لنقدم تجارب استثنائية. سواء كنت تحتاج لتصميم موقع، تطبيق موبايل، أو نظام كامل، فريقنا جاهز لمساعدتك.

**تواصل معنا:**
- [الموقع الرسمي](https://hoskadev.com)
- [صفحة الخدمات](https://hoskadev.com/services)
- [نموذج التواصل](https://hoskadev.com/contact)
- [أعمالنا السابقة](https://hoskadev.com/portfolio)

تابعنا على وسائل التواصل الاجتماعي للمزيد من النصائح والإلهام التصميمي!

---

*من تأليف فريق التصميم في Hoska Dev - نحول أفكارك إلى تصاميم مذهلة*
      `
    },
    {
      id: 3,
      title: 'بناء تطبيقات الويب التقدمية (PWA): المستقبل هنا',
      excerpt: 'اكتشف كيف تبني تطبيقات ويب بقوة التطبيقات الأصلية مع دليل Hoska Dev الشامل لتطوير PWA',
      date: '2024-12-05',
      author: 'المهندس أحمد - Hoska Dev',
      readTime: '15 دقيقة',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop',
      content: `
# بناء تطبيقات الويب التقدمية (PWA): المستقبل هنا

في **[Hoska Dev](https://hoskadev.com)** نراقب باستمرار التقنيات الناشئة التي تغير قواعد اللعبة. تطبيقات الويب التقدمية (PWA) ليست جديدة، لكنها أصبحت الآن أكثر أهمية من أي وقت مضى. دعونا نستكشف معاً لماذا وكيف.

## ما هي PWA؟

تطبيقات الويب التقدمية هي تطبيقات ويب تبدو وتتصرف مثل التطبيقات الأصلية. تجمع بين أفضل ما في العالمين:
- مرونة وانتشار الويب
- تجربة وأداء التطبيقات الأصلية

### لماذا PWA؟

دعنا نلقي نظرة على الأرقام المذهلة:

**Twitter Lite (PWA):**
- تقليل حجم التطبيق بنسبة 97% (من 23.5MB إلى 600KB)
- زيادة الصفحات المشاهدة لكل جلسة بنسبة 65%
- تقليل استهلاك البيانات بنسبة 70%

**Pinterest:**
- زيادة الوقت المستغرق بنسبة 40%
- زيادة التفاعل بنسبة 60%
- زيادة الإيرادات الإعلانية بنسبة 44%

**Starbucks:**
- زيادة المستخدمين النشطين يومياً بمرتين
- نفس السرعة على الشبكات البطيئة

هذه النتائج تشرح لماذا نوصي دائماً في **[Hoska Dev](https://hoskadev.com/services)** بـ PWA كخيار أول للعديد من المشاريع.

## الخصائص الأساسية لـ PWA

### 1. Progressive (تقدمية)
تعمل لجميع المستخدمين بغض النظر عن المتصفح، باستخدام التحسين التدريجي.

### 2. Responsive (متجاوبة)
تناسب أي شاشة: موبايل، تابلت، سطح مكتب.

### 3. Connectivity Independent (مستقلة عن الاتصال)
تعمل بدون إنترنت أو على شبكات بطيئة باستخدام Service Workers.

### 4. App-like (شبيهة بالتطبيقات)
شعور وتفاعل مثل التطبيقات الأصلية.

### 5. Fresh (محدثة)
دائماً محدثة بفضل Service Workers.

### 6. Safe (آمنة)
تُقدم عبر HTTPS لمنع التلاعب بالمحتوى.

### 7. Discoverable (قابلة للاكتشاف)
محركات البحث تجدها وتفهرسها كـ "تطبيق".

### 8. Re-engageable (قابلة لإعادة الجذب)
إشعارات دفع حتى عندما يكون المتصفح مغلقاً.

### 9. Installable (قابلة للتثبيت)
يمكن للمستخدمين إضافتها للشاشة الرئيسية.

### 10. Linkable (قابلة للربط)
سهولة المشاركة عبر URL.

## البداية: بناء أول PWA

في **Hoska Dev** نتبع منهجية منظمة. دعونا نبني PWA بسيطة خطوة بخطوة:

### الخطوة 1: إعداد المشروع

\`\`\`bash
# إنشاء مشروع React جديد
npx create-react-app my-pwa
cd my-pwa

# Create React App يأتي بدعم PWA مدمج!
# فقط قم بتفعيله في src/index.js
\`\`\`

في ملف \`src/index.js\`:

\`\`\`javascript
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import * as serviceWorkerRegistration from './serviceWorkerRegistration';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// تفعيل Service Worker
serviceWorkerRegistration.register();
\`\`\`

### الخطوة 2: إنشاء Manifest

ملف \`public/manifest.json\`:

\`\`\`json
{
  "short_name": "Mounira TP",
  "name": "Mounira TP - طعام منزلي أصيل",
  "description": "اطلب ألذ الأطباق المنزلية بضغطة زر",
  "icons": [
    {
      "src": "/icon-192x192.png",
      "type": "image/png",
      "sizes": "192x192"
    },
    {
      "src": "/icon-512x512.png",
      "type": "image/png",
      "sizes": "512x512"
    }
  ],
  "start_url": "/",
  "display": "standalone",
  "theme_color": "#FF6B6B",
  "background_color": "#FFFFFF",
  "orientation": "portrait"
}
\`\`\`

### الخطوة 3: Service Worker

Service Worker هو قلب PWA. إليك مثال بسيط:

\`\`\`javascript
// public/service-worker.js
const CACHE_NAME = 'mounira-tp-v1';
const urlsToCache = [
  '/',
  '/static/css/main.css',
  '/static/js/main.js',
  '/icon-192x192.png'
];

// التثبيت
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('فتح الكاش');
        return cache.addAll(urlsToCache);
      })
  );
});

// الجلب
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // إرجاع من الكاش أو جلب من الشبكة
        return response || fetch(event.request);
      })
  );
});

// التحديث
self.addEventListener('activate', (event) => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});
\`\`\`

## استراتيجيات التخزين المؤقت

في **[Hoska Dev](https://hoskadev.com/contact)** نختار الاستراتيجية بناءً على نوع المحتوى:

### 1. Cache First (الكاش أولاً)
مثالي للموارد الثابتة (CSS, JS, Images):

\`\`\`javascript
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        return response || fetch(event.request);
      })
  );
});
\`\`\`

### 2. Network First (الشبكة أولاً)
مثالي للمحتوى الديناميكي (API calls):

\`\`\`javascript
self.addEventListener('fetch', (event) => {
  event.respondWith(
    fetch(event.request)
      .catch(() => {
        return caches.match(event.request);
      })
  );
});
\`\`\`

### 3. Stale While Revalidate
الأفضل للتوازن بين السرعة والحداثة:

\`\`\`javascript
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.match(event.request).then((response) => {
        const fetchPromise = fetch(event.request).then((networkResponse) => {
          cache.put(event.request, networkResponse.clone());
          return networkResponse;
        });
        return response || fetchPromise;
      });
    })
  );
});
\`\`\`

## إشعارات الدفع

واحدة من أقوى ميزات PWA:

### الخطوة 1: طلب الإذن

\`\`\`javascript
// في React Component
const requestNotificationPermission = async () => {
  const permission = await Notification.requestPermission();
  
  if (permission === 'granted') {
    console.log('تم منح إذن الإشعارات');
    subscribeUserToPush();
  }
};
\`\`\`

### الخطوة 2: الاشتراك في الإشعارات

\`\`\`javascript
const subscribeUserToPush = async () => {
  const registration = await navigator.serviceWorker.ready;
  
  const subscription = await registration.pushManager.subscribe({
    userVisibleOnly: true,
    applicationServerKey: urlBase64ToUint8Array(PUBLIC_VAPID_KEY)
  });
  
  // إرسال الاشتراك للخادم
  await fetch('/api/subscribe', {
    method: 'POST',
    body: JSON.stringify(subscription),
    headers: {
      'Content-Type': 'application/json'
    }
  });
};
\`\`\`

### الخطوة 3: معالجة الإشعارات في Service Worker

\`\`\`javascript
self.addEventListener('push', (event) => {
  const data = event.data.json();
  
  const options = {
    body: data.body,
    icon: '/icon-192x192.png',
    badge: '/badge-72x72.png',
    vibrate: [200, 100, 200],
    data: {
      url: data.url
    }
  };
  
  event.waitUntil(
    self.registration.showNotification(data.title, options)
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  
  event.waitUntil(
    clients.openWindow(event.notification.data.url)
  );
});
\`\`\`

## العمل بدون اتصال

ميزة قوية جداً. إليك كيف نطبقها في **Hoska Dev**:

### صفحة Offline مخصصة:

\`\`\`javascript
// في Service Worker
const OFFLINE_PAGE = '/offline.html';

self.addEventListener('fetch', (event) => {
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request)
        .catch(() => {
          return caches.match(OFFLINE_PAGE);
        })
    );
  }
});
\`\`\`

صفحة \`offline.html\`:

\`\`\`html
<!DOCTYPE html>
<html dir="rtl">
<head>
  <meta charset="utf-8">
  <title>بدون اتصال - Mounira TP</title>
  <style>
    body {
      font-family: 'Cairo', sans-serif;
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      margin: 0;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      text-align: center;
      padding: 20px;
    }
    .container {
      max-width: 500px;
    }
    h1 {
      font-size: 3rem;
      margin-bottom: 1rem;
    }
    p {
      font-size: 1.2rem;
      margin-bottom: 2rem;
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>📡</h1>
    <h1>بدون اتصال</h1>
    <p>يبدو أنك غير متصل بالإنترنت. يرجى التحقق من اتصالك والمحاولة مرة أخرى.</p>
    <button onclick="window.location.reload()">
      إعادة المحاولة
    </button>
  </div>
</body>
</html>
\`\`\`

## مزامنة البيانات في الخلفية

للعمليات التي تتطلب اتصال:

\`\`\`javascript
// في المكون
const sendMessage = async (message) => {
  if ('serviceWorker' in navigator && 'SyncManager' in window) {
    // حفظ في IndexedDB
    await saveToIndexedDB(message);
    
    // طلب المزامنة
    const registration = await navigator.serviceWorker.ready;
    await registration.sync.register('sync-messages');
  } else {
    // إرسال مباشر
    await fetch('/api/messages', {
      method: 'POST',
      body: JSON.stringify(message)
    });
  }
};

// في Service Worker
self.addEventListener('sync', (event) => {
  if (event.tag === 'sync-messages') {
    event.waitUntil(syncMessages());
  }
});

async function syncMessages() {
  const messages = await getFromIndexedDB();
  
  for (const message of messages) {
    try {
      await fetch('/api/messages', {
        method: 'POST',
        body: JSON.stringify(message)
      });
      await deleteFromIndexedDB(message.id);
    } catch (error) {
      console.error('فشل الإرسال:', error);
    }
  }
}
\`\`\`

## التحسين والأداء

في **[Hoska Dev](https://hoskadev.com)** الأداء أولوية. إليك نصائحنا:

### 1. Code Splitting

\`\`\`javascript
import React, { lazy, Suspense } from 'react';

const Menu = lazy(() => import('./components/Menu'));
const Orders = lazy(() => import('./components/Orders'));

function App() {
  return (
    <Suspense fallback={<div>جاري التحميل...</div>}>
      <Menu />
      <Orders />
    </Suspense>
  );
}
\`\`\`

### 2. Image Optimization

\`\`\`html
<img 
  src="dish-small.jpg"
  srcset="dish-small.jpg 400w,
          dish-medium.jpg 800w,
          dish-large.jpg 1200w"
  sizes="(max-width: 600px) 400px,
         (max-width: 1000px) 800px,
         1200px"
  alt="كبسة لحم"
  loading="lazy"
/>
\`\`\`

### 3. Preloading الموارد المهمة

\`\`\`html
<link rel="preload" href="/fonts/Cairo-Bold.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preconnect" href="https://api.example.com">
\`\`\`

## الاختبار

قبل الإطلاق، نختبر بدقة في **Hoska Dev**:

### أدوات الاختبار:

1. **Lighthouse**: مدمج في Chrome DevTools
2. **PWA Builder**: تحليل وتحسين
3. **Workbox**: مكتبة Service Worker من Google

### قائمة التحقق:

- ✅ يعمل بدون اتصال
- ✅ سرعة التحميل < 3 ثواني
- ✅ يمكن تثبيته
- ✅ متجاوب على جميع الأجهزة
- ✅ آمن (HTTPS)
- ✅ إشعارات الدفع تعمل
- ✅ SEO محسّن

## نشر PWA

### على Netlify:

\`\`\`bash
# بناء المشروع
npm run build

# نشر على Netlify
netlify deploy --prod
\`\`\`

### على Vercel:

\`\`\`bash
# تثبيت Vercel CLI
npm i -g vercel

# نشر
vercel --prod
\`\`\`

## دراسة حالة: Mounira TP PWA

دعونا نشارك تجربتنا في بناء Mounira TP كـ PWA في **[Hoska Dev](https://hoskadev.com/portfolio)**:

### التحديات:
1. دعم العربية من اليمين لليسار
2. العمل بدون اتصال للقوائم
3. إشعارات للطلبات الجديدة
4. سرعة تحميل الصور

### الحلول:
1. استخدمنا \`dir="rtl"\` واختبرنا بعناية
2. حفظنا القوائم في IndexedDB
3. طبقنا Push Notifications
4. استخدمنا WebP و lazy loading

### النتائج:
- ⚡ سرعة تحميل: 1.2 ثانية
- 📱 معدل التثبيت: 35%
- 🔔 معدل تفعيل الإشعارات: 52%
- ⭐ تقييم Lighthouse: 95+

## المستقبل

PWA تتطور باستمرار. في **Hoska Dev** نراقب:

1. **Web Bluetooth**: التحكم بالأجهزة
2. **Web NFC**: الدفع بدون تلامس
3. **Web Share**: مشاركة أفضل
4. **File System Access**: الوصول للملفات
5. **Advanced Camera**: كاميرا متقدمة

## الخلاصة

PWA ليست مجرد تقنية، بل تغيير جذري في كيفية بناء التطبيقات. تجمع بين أفضل ما في الويب والتطبيقات الأصلية، مع تكلفة أقل ووصول أكبر.

في **[Hoska Dev](https://hoskadev.com)** نتخصص في بناء PWA عالية الأداء ومحسّنة للأسواق العربية. سواء كنت شركة ناشئة أو مؤسسة كبيرة، يمكننا مساعدتك في تحويل فكرتك إلى PWA ناجحة.

**تواصل معنا اليوم:**
- 🌐 [موقعنا الرسمي](https://hoskadev.com)
- 💼 [خدماتنا المتخصصة](https://hoskadev.com/services)
- 📧 [راسلنا للاستشارة المجانية](https://hoskadev.com/contact)
- 🎨 [شاهد أعمالنا السابقة](https://hoskadev.com/portfolio)

تابعنا على وسائل التواصل الاجتماعي للمزيد من المحتوى التقني القيّم والنصائح الاحترافية!

**#HoskaDev #PWA #WebDevelopment #تطويرالويب #تطبيقاتالويب**

---

*كتبه فريق Hoska Dev التقني - شريكك في التحول الرقمي والابتكار التقني*

**Hoska Dev** - نبني المستقبل الرقمي، اليوم.
      `
    }
  ];

  if (selectedPost) {
    return (
      <div className="min-h-screen bg-gray-50" dir="rtl">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
          <div className="max-w-4xl mx-auto px-4 py-4">
            <button
              onClick={() => setSelectedPost(null)}
              className="flex items-center gap-2 text-gray-600 hover:text-orange-600 transition-colors"
            >
              <ArrowRight className="w-5 h-5" />
              <span>العودة للمدونة</span>
            </button>
          </div>
        </div>

        {/* Article */}
        <article className="max-w-4xl mx-auto px-4 py-12">
          <img
            src={selectedPost.image}
            alt={selectedPost.title}
            className="w-full h-96 object-cover rounded-2xl mb-8"
          />

          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-6">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{selectedPost.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>{selectedPost.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>{selectedPost.readTime}</span>
              </div>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8 leading-tight">
              {selectedPost.title}
            </h1>

            <div 
              className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-p:text-gray-700 prose-a:text-orange-600 prose-a:no-underline hover:prose-a:underline prose-strong:text-gray-900 prose-code:text-orange-600 prose-code:bg-orange-50 prose-code:px-2 prose-code:py-1 prose-code:rounded"
              dangerouslySetInnerHTML={{ __html: selectedPost.content.split('\n').map(line => {
                if (line.startsWith('# ')) {
                  return `<h1>${line.substring(2)}</h1>`;
                } else if (line.startsWith('## ')) {
                  return `<h2>${line.substring(3)}</h2>`;
                } else if (line.startsWith('### ')) {
                  return `<h3>${line.substring(4)}</h3>`;
                } else if (line.startsWith('- ')) {
                  return `<li>${line.substring(2)}</li>`;
                } else if (line.includes('**') && line.includes('[') && line.includes('](')) {
                  return `<p>${line.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')}</p>`;
                } else if (line.includes('[') && line.includes('](')) {
                  return `<p>${line.replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')}</p>`;
                } else if (line.startsWith('```')) {
                  return line.includes('```') && !line.endsWith('```') ? '<pre><code>' : '</code></pre>';
                } else if (line.trim() === '') {
                  return '<br/>';
                } else {
                  return `<p>${line}</p>`;
                }
              }).join('\n') }}
            />

            {/* Share Buttons */}
            <div className="mt-12 pt-8 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-gray-900">شارك المقال</h3>
                <div className="flex gap-3">
                  <button className="w-10 h-10 bg-blue-100 hover:bg-blue-200 text-blue-600 rounded-lg flex items-center justify-center transition-colors">
                    <span>📘</span>
                  </button>
                  <button className="w-10 h-10 bg-green-100 hover:bg-green-200 text-green-600 rounded-lg flex items-center justify-center transition-colors">
                    <span>💬</span>
                  </button>
                  <button className="w-10 h-10 bg-sky-100 hover:bg-sky-200 text-sky-600 rounded-lg flex items-center justify-center transition-colors">
                    <span>🐦</span>
                  </button>
                </div>
              </div>
            </div>

            {/* About Hoska Dev */}
            <div className="mt-12 p-6 bg-gradient-to-r from-orange-50 to-pink-50 rounded-2xl border border-orange-100">
              <h3 className="text-xl font-bold text-gray-900 mb-3">عن Hoska Dev</h3>
              <p className="text-gray-700 mb-4">
                نحن فريق متخصص في تطوير التطبيقات والمواقع الحديثة. نقدم حلولاً تقنية مبتكرة للشركات والأفراد في جميع أنحاء العالم العربي.
              </p>
              <a
                href="https://hoskadev.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-orange-600 hover:text-orange-700 font-medium transition-colors"
              >
                <span>زيارة موقعنا</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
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
          <h1 className="text-4xl font-bold text-gray-900">المدونة التقنية</h1>
          <p className="text-gray-600 mt-2">مقالات ونصائح في البرمجة وتطوير التطبيقات</p>
        </div>
      </div>

      {/* Blog Posts Grid */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all transform hover:scale-105 cursor-pointer"
              onClick={() => setSelectedPost(post)}
            >
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{post.readTime}</span>
                  </div>
                </div>
                <h2 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                  {post.title}
                </h2>
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">{post.author}</span>
                  <button className="text-orange-600 hover:text-orange-700 font-medium flex items-center gap-2">
                    <span>اقرأ المزيد</span>
                    <ArrowRight className="w-4 h-4 rotate-180" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-orange-600 to-pink-600 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-3xl font-bold mb-4">تريد المزيد من المحتوى التقني؟</h2>
          <p className="text-xl mb-8">تابع Hoska Dev للحصول على آخر المقالات والنصائح</p>
          <a
            href="https://hoskadev.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-orange-600 px-8 py-3 rounded-xl font-medium hover:bg-gray-100 transition-colors"
          >
            <span>زيارة Hoska Dev</span>
            <ExternalLink className="w-5 h-5" />
          </a>
        </div>
      </div>
    </div>
  );
}
