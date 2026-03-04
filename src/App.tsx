import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Sprout, Droplets, TrendingUp, Users, Target, Smartphone, QrCode, Database, Crown } from 'lucide-react';

// ======================================================================
// 🖼️ ⬇️ EDIT ALL PHONE MOCKUP IMAGES HERE (تعديل صور الهاتف من هنا) ⬇️ 🖼️
// ======================================================================
const PHONE_IMAGES = {
  slide1_hero: "p1.PNG",
  slide2_problem: "p2.PNG",
  slide3_solution: "p3.PNG",
  slide4_market: "p4.PNG",
  slide5_business: "p5.PNG",
  slide6_team: "p6.PNG",
};

// --- Components ---

const PhoneMockup = ({ children }: { children?: React.ReactNode }) => (
  <div className="relative w-[300px] h-[600px] bg-gray-800 rounded-[3rem] border-8 border-gray-700 shadow-2xl animate-float overflow-hidden">
    {/* Notch */}
    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-1/3 h-7 bg-black rounded-b-2xl z-20"></div>
    {/* Screen Content */}
    <div className="w-full h-full bg-gray-900 overflow-hidden relative">
      {children || (
        <img 
          src={PHONE_IMAGES.slide1_hero} 
          alt="App Screenshot" 
          className="w-full h-full object-cover opacity-80"
        />
      )}
      {/* Status Bar Mock */}
    </div>
  </div>
);

const Card = ({ title, icon: Icon, children, delay = 0 }: { title: string, icon?: any, children: React.ReactNode, delay?: number }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.5 }}
    className="glass-card p-5 hover:bg-gray-800/70 transition-colors"
  >
    <div className="flex items-center gap-3 mb-2">
      {Icon && <Icon className="text-neon-green w-5 h-5" />}
      <h3 className="text-lg font-bold text-white">{title}</h3>
    </div>
    <p className="text-gray-300 text-sm leading-relaxed">{children}</p>
  </motion.div>
);

const Stat = ({ value, label, delay = 0 }: { value: string, label: string, delay?: number }) => (
  <motion.div 
    initial={{ scale: 0.5, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    transition={{ delay, type: "spring", stiffness: 100 }}
    className="text-center"
  >
    <div className="text-6xl font-black text-neon-green mb-2">{value}</div>
    <div className="text-gray-400 font-medium">{label}</div>
  </motion.div>
);

// --- Slides Data ---

const slides = [
  {
    id: 'hero',
    render: (nextSlide: () => void) => (
      <div className="flex flex-col justify-center h-full items-start text-right">
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-4 mb-6">
            <Sprout className="w-12 h-12 text-neon-green" />
            <span className="text-neon-green font-bold tracking-widest uppercase">Mahsol</span>
          </div>
          <h1 className="text-7xl font-black mb-6 leading-tight">
            محصول
            <span className="block text-neon-green text-2xl mt-4 font-normal tracking-wide">الذكاء الاصطناعي بين يدي الفلاح</span>
          </h1>
          <p className="text-xl text-gray-300 mb-10 max-w-lg leading-relaxed">
            لنزرع بذكاء ونحصد أكثر. منصة متكاملة لتمكين المزارعين بأحدث التقنيات.
          </p>

        </motion.div>
      </div>
    ),
    phoneContent: (
      <img 
        src={PHONE_IMAGES.slide1_hero} 
        alt="Hero Screen" 
        className="w-full h-full object-cover"
      />
    )
  },
  {
    id: 'problem',
    render: () => (
      <div className="flex flex-col justify-center h-full">
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold mb-10 border-r-4 border-neon-green pr-4"
        >
          لماذا نحن هنا؟
        </motion.h2>
        <div className="grid gap-6">
          <Card title="العمى التشخيصي" icon={Target} delay={0.2}>
            فقدان المحاصيل بسبب أمراض مجهولة وتأخر في اكتشاف الآفات مما يؤدي لخسائر فادحة.
          </Card>
          <Card title="هدر المياه" icon={Droplets} delay={0.4}>
            70% من المياه تستهلك زراعياً بنظم ري عشوائية غير مدروسة.
          </Card>
          <Card title="جشع الوسطاء" icon={Users} delay={0.6}>
            الفلاح يبيع بثمن بخس، والمستهلك يشتري بسعر مرتفع. الحلقة المفقودة هي العدالة.
          </Card>
        </div>
      </div>
    ),
    phoneContent: (
      <img 
        src={PHONE_IMAGES.slide2_problem} 
        alt="Problem Screen" 
        className="w-full h-full object-cover"
      />
    )
  },
  {
    id: 'solution',
    render: () => (
      <div className="flex flex-col justify-center h-full">
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold mb-10 border-r-4 border-blue-400 pr-4"
        >
          منظومة محصول المتكاملة
        </motion.h2>
        <div className="grid gap-6">
          <Card title="عدسة محصول" icon={Smartphone} delay={0.2}>
            تشخيص فوري للأمراض بالذكاء الاصطناعي عبر كاميرا الهاتف بدقة 95%.
          </Card>
          <Card title="حاسبة العطش" icon={Droplets} delay={0.4}>
            جدول ري ذكي مرتبط بالأرصاد الجوية ونوع التربة لتوفير المياه.
          </Card>
          <Card title="متجر محصول" icon={TrendingUp} delay={0.6}>
            سوق رقمي يربط المزارع بالمشتري مباشرة لضمان أفضل الأسعار.
          </Card>
        </div>
      </div>
    ),
    phoneContent: (
      <img 
        src={PHONE_IMAGES.slide3_solution} 
        alt="Solution Screen" 
        className="w-full h-full object-cover"
      />
    )
  },
  {
    id: 'market',
    render: () => (
      <div className="flex flex-col justify-center h-full">
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold mb-16 border-r-4 border-yellow-400 pr-4"
        >
          أرقام لا يمكن تجاهلها
        </motion.h2>
        <div className="grid grid-cols-1 gap-12">
          <div className="flex justify-between items-center border-b border-gray-800 pb-8">
            <Stat value="40%" label="خسائر عالمية بسبب الآفات" delay={0.2} />
          </div>
          <div className="flex justify-between items-center border-b border-gray-800 pb-8">
            <Stat value="60%" label="هدر المياه العذبة" delay={0.4} />
          </div>
          <div className="flex justify-between items-center">
            <Stat value="3X" label="أضعاف السعر بسبب الوسطاء" delay={0.6} />
          </div>
        </div>
      </div>
    ),
    phoneContent: (
      <img 
        src={PHONE_IMAGES.slide4_market} 
        alt="Market Screen" 
        className="w-full h-full object-cover"
      />
    )
  },
  {
    id: 'business',
    render: () => (
      <div className="flex flex-col justify-center h-full">
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold mb-8 border-r-4 border-purple-500 pr-4"
        >
          كيف نحقق الاستدامة؟
        </motion.h2>
        <div className="grid gap-4">
          <Card title="عمولات المتجر" icon={TrendingUp} delay={0.2}>
            نسبة مئوية من كل عملية بيع للمحاصيل أو شراء للأسمدة والمعدات عبر المنصة.
          </Card>
          <Card title="اشتراكات المشترين (Premium Buyers)" icon={Crown} delay={0.4}>
            باقات مدفوعة للمصانع والمطاعم وتجار الجملة تمنحهم ميزة (الحجز المسبق) للمحاصيل قبل حصادها، لضمان سلاسل إمدادهم وتأمين مبيعات المزارع.
          </Card>
          <Card title="البيانات والتحليلات" icon={Database} delay={0.6}>
            توفير تقارير إحصائية مجمعة للحكومات لتعزيز الأمن الغذائي، ولشركات التأمين والأسمدة للتنبؤ بالأمراض وتوجيه الاستثمارات.
          </Card>
        </div>
      </div>
    ),
    phoneContent: (
      <img 
        src={PHONE_IMAGES.slide5_business} 
        alt="Business Screen" 
        className="w-full h-full object-cover"
      />
    )
  },
  {
    id: 'team',
    render: () => (
      <div className="flex flex-col justify-center h-full">
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold mb-8 border-r-4 border-neon-green pr-4"
        >
          نحن فريق محصول
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-xl text-gray-300 mb-12 leading-relaxed"
        >

          <span className="text-neon-green font-bold">نبحث عن التوجيه والاستثمار للوصول إلى أول 1000 مزارع.</span>
        </motion.p>
        

      </div>
    ),
    phoneContent: (
      <img 
        src={PHONE_IMAGES.slide6_team} 
        alt="Team Screen" 
        className="w-full h-full object-cover"
      />
    )
  }
];

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') prevSlide(); // RTL: Right arrow goes back visually? No, usually Right is Next in LTR, but in RTL... let's stick to logical Next/Prev
      // Actually in RTL, "Next" (Forward) is usually Left Arrow. 
      // But let's make it intuitive: ArrowDown/Up or just map both.
      if (e.key === 'ArrowLeft') nextSlide();
      if (e.key === 'ArrowUp') prevSlide();
      if (e.key === 'ArrowDown') nextSlide();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-white overflow-hidden relative font-sans" dir="rtl">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-green-500/10 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[100px]"></div>
      </div>

      <div className="relative z-10 h-screen flex flex-col">
        {/* Header/Nav */}
        <header className="p-6 flex justify-between items-center">
          <div className="text-xl font-bold text-white flex items-center gap-2">
            <Sprout className="text-neon-green" />
            محصول
          </div>
          <div className="text-sm text-gray-500 font-mono">
            {currentSlide + 1} / {slides.length}
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 container mx-auto px-6 lg:px-12 flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
          
          {/* Right Side (Content) - In RTL this is the first visual element on the right */}
          <div className="w-full lg:w-1/2 order-2 lg:order-1 h-full max-h-[600px] flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
                className="h-full"
              >
                {slides[currentSlide].render(nextSlide)}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Left Side (Phone) - In RTL this is the second visual element on the left */}
          <div className="w-full lg:w-1/2 order-1 lg:order-2 flex justify-center items-center h-full max-h-[600px]">
             <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
              >
                <PhoneMockup>
                  {slides[currentSlide].phoneContent}
                </PhoneMockup>
              </motion.div>
            </AnimatePresence>
          </div>

        </main>

        {/* Footer Navigation */}
        <footer className="p-6 flex justify-center gap-4">
          <button 
            onClick={prevSlide}
            className="p-3 rounded-full bg-gray-800 hover:bg-gray-700 text-white transition-colors"
            aria-label="Previous Slide"
          >
            <ChevronRight className="w-6 h-6" /> {/* RTL: Right points to previous content visually if we move left-to-right? No, in RTL 'Next' is usually Left. 'Prev' is Right. */}
          </button>
          <button 
            onClick={nextSlide}
            className="p-3 rounded-full bg-neon-green hover:bg-green-400 text-black transition-colors"
            aria-label="Next Slide"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        </footer>
      </div>
    </div>
  );
}
