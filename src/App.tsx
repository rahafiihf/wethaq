import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  BadgeCheck,
  Bell,
  Check,
  CheckCircle2,
  ChevronLeft,
  CreditCard,
  FileCheck2,
  Gauge,
  Gift,
  Home,
  Lock,
  Play,
  Radio,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  TrendingDown,
  Users,
  X,
} from 'lucide-react';

// ============================================================================
// Types & Constants
// ============================================================================

type ActiveTab = 'customer' | 'operator';
type CustomerPhoneTab = 'home' | 'card' | 'rewards' | 'proof';

interface StoryStepInfo {
  step: number;
  title: string;
  subtitle: string;
}

interface ProofRecord {
  refId: string;
  customer: string;
  problem: string;
  dataUsed: string;
  clauseBroken: string;
  decision: string;
  whyDeserved: string;
  amount: string;
  time: string;
}

const PRIMARY_LOGO_URL = 'https://i.ibb.co/SwCcF6Tr/IMG-5590.png';
const SECONDARY_LOGO_URL = 'https://i.ibb.co/VY4xfLym/IMG-5590.png';
const MONTHLY_CAP_GB = 10;

const STORY_STEPS: StoryStepInfo[] = [
  {
    step: 0,
    title: 'الوضع الطبيعي: وعد سارة محفوظ',
    subtitle: 'الشبكة مستقرة عند 48 ميجابت/ث ووثيقة وثاق تراقب الجودة لحظياً.',
  },
  {
    step: 1,
    title: 'انقطاع مفاجئ',
    subtitle: 'هبوط مفاجئ في إشارة برج حي الملقا وتراجع السرعة إلى 9 ميجابت/ث.',
  },
  {
    step: 2,
    title: 'وثاق يتحقق من البيانات',
    subtitle: 'فحص قراءات الشبكة الفعلية دون الاعتماد على بلاغ عميل ودون صرف أي تعويض بعد.',
  },
  {
    step: 3,
    title: 'مطابقة الوعد',
    subtitle: 'مقارنة العطل المرصود ببنود وثيقة سارة: «ضمان استقرار الخدمة وجودة محددة».',
  },
  {
    step: 4,
    title: 'تحديد الإخلال',
    subtitle: 'القرار الآلي بعد التحقق والمطابقة: إخلال مؤكد يستوجب المتابعة.',
  },
  {
    step: 5,
    title: 'وثاق يتابع قبل أن تتصل سارة',
    subtitle: 'إشعار استباقي يصل لهاتف سارة يؤكد رصد الخلل ومعالجته قبل تواصلها مع الدعم.',
  },
  {
    step: 6,
    title: 'التعويض',
    subtitle: 'حساب التعويض تلقائياً حسب مدة وحجم الانقطاع (+2 جيجا) ضمن السقف الشهري.',
  },
  {
    step: 7,
    title: 'سجل الإثبات',
    subtitle: 'توثيق القرار كاملاً برقم مرجعي شفاف يوضح سبب استحقاق التعويض.',
  },
];

const SARAH_PROOF_RECORD: ProofRecord = {
  refId: 'WTQ-2026-84921',
  customer: 'سارة العتيبي',
  problem: 'انخفاض مفاجئ في سرعة البيانات إلى 9 ميجابت/ث وفقدان حزم بنسبة 18% لمدة 6 دقائق في حي الملقا.',
  dataUsed: 'سجل برج الاتصالات RYD-MLQ-04 + قياس التأخير 118 مللي ثانية (بيانات شبكة فعلية موثقة، دون طلب من العميلة).',
  clauseBroken: 'بند «ضمان استقرار الخدمة وجودة محددة» — الحد الأدنى المتفق عليه 30 ميجابت/ث.',
  decision: 'إخلال مؤكد ← صرف تعويض محسوب (+2 جيجا) ضمن السقف الشهري (5 من 10 جيجا).',
  whyDeserved: 'ثبت بالقياس الفعلي نزول الخدمة عن حد الوعد وتجاوز مدة السماح، فتمت المعالجة والتعويض استباقياً قبل اتصال العميلة.',
  amount: '+2 جيجا',
  time: '10:15 ص',
};

const PAST_PROOFS: ProofRecord[] = [
  {
    refId: 'WTQ-2026-84190',
    customer: 'مها الشهري',
    problem: 'ازدحام قطاع 5G وهبوط السرعة دون 22 ميجابت/ث لمدة 7 دقائق في حي حطين.',
    dataUsed: 'سجل البرج RYD-HTN-08 + قياس استجابة الشبكة 94 مللي ثانية.',
    clauseBroken: 'ضمان استقرار الخدمة وجودة محددة (الحد الأدنى 30 ميجابت/ث).',
    decision: 'إخلال مؤكد ← تعويض محسوب +2 جيجا ضمن السقف الشهري.',
    whyDeserved: 'تأكد الهبوط في قراءات البرج الفعلية وتجاوز فترة السماح.',
    amount: '+2 جيجا',
    time: 'اليوم · 09:45 ص',
  },
  {
    refId: 'WTQ-2026-79104',
    customer: 'فيصل الدوسري',
    problem: 'تذبذب تغطية 5G لمدة 9 دقائق في حي العليا.',
    dataUsed: 'سجل البرج RYD-OLY-12 + قياس استجابة الشبكة الفعلي.',
    clauseBroken: 'ضمان استقرار الخدمة وجودة محددة (الحد الأدنى 30 ميجابت/ث).',
    decision: 'إخلال مؤكد ← تعويض +3 جيجا ضمن السقف الشهري.',
    whyDeserved: 'تأكد الهبوط في بيانات البرج وتضرر الجلسة النشطة.',
    amount: '+3 جيجا',
    time: 'أمس · 08:40 م',
  },
];

// ============================================================================
// Exact Unmodified Brand Logo Component
// ============================================================================

function WethaqLogo({ className = 'h-10 w-auto' }: { className?: string }) {
  const [srcIndex, setSrcIndex] = useState<number>(0);
  const sources = [PRIMARY_LOGO_URL, SECONDARY_LOGO_URL];

  const handleLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    if (img.naturalWidth === 180 && img.naturalHeight === 180) {
      setSrcIndex((prev) => prev + 1);
    }
  };

  const handleError = () => {
    setSrcIndex((prev) => prev + 1);
  };

  if (srcIndex >= sources.length) {
    return (
      <div className={`inline-flex items-center gap-2 select-none ${className}`}>
        <span className="text-2xl font-extrabold tracking-tight text-[#0B2A4A]">وثاق</span>
        <span className="text-sm font-semibold text-[#0A9CA5]">Wethaq</span>
      </div>
    );
  }

  return (
    <img
      src={sources[srcIndex]}
      alt="شعار وثاق"
      referrerPolicy="no-referrer"
      onLoad={handleLoad}
      onError={handleError}
      className={`object-contain select-none ${className}`}
    />
  );
}

// ============================================================================
// Main Application
// ============================================================================

export default function App() {
  const [phoneSplash, setPhoneSplash] = useState(true);
  const [activeTab, setActiveTab] = useState<ActiveTab>('customer');
  const [phoneTab, setPhoneTab] = useState<CustomerPhoneTab>('home');

  // Presenter-controlled 7-step story state (0 = initial, 1..7 = story steps)
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [notifDismissed, setNotifDismissed] = useState(false);
  const [countUpGb, setCountUpGb] = useState<number>(0);
  const [countUpSpeed, setCountUpSpeed] = useState<number>(48);
  const [selectedProof, setSelectedProof] = useState<ProofRecord | null>(null);

  // Short splash animation inside the phone when Customer App opens
  useEffect(() => {
    if (activeTab === 'customer') {
      setPhoneSplash(true);
      const t = window.setTimeout(() => setPhoneSplash(false), 850);
      return () => window.clearTimeout(t);
    }
  }, [activeTab]);

  // Reset notification visibility & trigger count-up when entering Step 5 or Step 6
  useEffect(() => {
    if (currentStep === 5 || currentStep === 6) {
      setNotifDismissed(false);
    }
    if (currentStep === 6) {
      setCountUpGb(0);
      const start = Date.now();
      const timer = window.setInterval(() => {
        const p = Math.min(1, (Date.now() - start) / 650);
        setCountUpGb(p >= 1 ? 2 : Number((2 * p).toFixed(1)));
        if (p >= 1) window.clearInterval(timer);
      }, 40);
      return () => window.clearInterval(timer);
    }
    if (currentStep >= 7) {
      setCountUpGb(2);
    } else {
      setCountUpGb(0);
    }
  }, [currentStep]);

  const handleAdvanceStep = () => {
    setCurrentStep((prev) => Math.min(7, prev + 1));
  };

  const handleResetScenario = () => {
    setCurrentStep(0);
    setNotifDismissed(false);
    setSelectedProof(null);
    setPhoneTab('home');
    setCountUpGb(0);
  };

  const stepMeta = STORY_STEPS[currentStep];
  const monthlyUsedGb = currentStep >= 6 ? 5 : 3;

  // Derived Customer Network State from Presenter Step
  const customerState = useMemo(() => {
    if (currentStep === 0) {
      return {
        speed: 48,
        ringPct: 100,
        ringColor: '#10B981',
        glowClass: 'bg-emerald-400/25',
        isIssue: false,
        statusText: 'الوعد محفوظ ✓',
        subLabel: 'الاتصال مستقر وجودة الشبكة ممتازة',
        signalBars: 4,
      };
    }
    if (currentStep >= 1 && currentStep <= 4) {
      return {
        speed: 9,
        ringPct: currentStep === 1 ? 45 : currentStep === 2 ? 52 : currentStep === 3 ? 60 : 65,
        ringColor: '#F59E0B',
        glowClass: 'bg-amber-400/30',
        isIssue: true,
        statusText: currentStep === 4 ? 'إخلال مؤكد' : 'رُصد انخفاض مفاجئ',
        subLabel:
          currentStep === 1
            ? 'انقطاع مفاجئ في برج حي الملقا'
            : currentStep === 2
            ? 'جاري التحقق من بيانات الشبكة الفعلية...'
            : currentStep === 3
            ? 'مطابقة العطل مع وثيقة سارة...'
            : 'ثبت الإخلال ببند الجودة المحددة',
        signalBars: 1,
      };
    }
    if (currentStep === 5) {
      return {
        speed: 36,
        ringPct: 84,
        ringColor: '#F59E0B',
        glowClass: 'bg-amber-400/25',
        isIssue: true,
        statusText: 'جاري المعالجة الاستباقية',
        subLabel: 'وثاق يتابع الخلل قبل أن تتصل سارة',
        signalBars: 3,
      };
    }
    return {
      speed: 46,
      ringPct: 100,
      ringColor: '#10B981',
      glowClass: 'bg-emerald-400/25',
      isIssue: false,
      statusText: 'تم التعويض · الوعد محفوظ ✓',
      subLabel: 'استُعيدت الجودة وأُضيف +2 جيجا تلقائياً',
      signalBars: 4,
    };
  }, [currentStep]);

  // Smooth count-up / count-down animation for the 56px+ speed number inside Promise Ring
  useEffect(() => {
    const target = customerState.speed;
    const startVal = countUpSpeed;
    if (startVal === target) return;
    const startTime = Date.now();
    const duration = 520;
    const timer = window.setInterval(() => {
      const progress = Math.min(1, (Date.now() - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCountUpSpeed(Math.round(startVal + (target - startVal) * eased));
      if (progress >= 1) {
        setCountUpSpeed(target);
        window.clearInterval(timer);
      }
    }, 24);
    return () => window.clearInterval(timer);
  }, [customerState.speed]);

  const customerCompHistory = useMemo(() => {
    const base = [
      {
        id: 'comp-prev',
        title: '3 جيجا بيانات إضافية',
        reason: 'تعويض تلقائي موثق · قبل 14 يوم',
        amount: '+3 جيجا',
        hasProof: false,
      },
    ];
    if (currentStep >= 6) {
      return [
        {
          id: 'comp-sarah',
          title: '2 جيجا تعويض إخلال مؤكد',
          reason: 'انقطاع حي الملقا · محسوب ضمن السقف الشهري',
          amount: '+2 جيجا',
          hasProof: currentStep >= 7,
        },
        ...base,
      ];
    }
    return base;
  }, [currentStep]);

  // ============================================================================
  // Render
  // ============================================================================

  return (
    <div
      dir="rtl"
      className={`min-h-screen bg-slate-50 text-[#0B2A4A] font-arabic-alt ${
        activeTab === 'customer' ? 'pb-24 lg:pb-6 flex flex-col' : 'pb-12'
      }`}
    >

      {/* Top Header — 2 Tabs Only + Exact Logo (Fixed Tab Position Across Views) */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between sm:grid sm:grid-cols-3 gap-4">
          <div className="flex items-center justify-self-start shrink-0">
            <WethaqLogo className="h-9 sm:h-10 w-auto" />
          </div>

          <nav
            aria-label="التنقل الرئيسي"
            className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-2xl sm:justify-self-center"
          >
            <button
              type="button"
              onClick={() => setActiveTab('customer')}
              className={`px-4 sm:px-6 py-2 text-sm sm:text-base font-bold rounded-xl transition-all whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-2 ${
                activeTab === 'customer'
                  ? 'bg-[#0B2A4A] text-white shadow-sm'
                  : 'text-slate-600 hover:text-[#0B2A4A]'
              }`}
            >
              <Smartphone className="w-4 h-4 shrink-0" />
              <span>تطبيق العميل</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('operator')}
              className={`px-4 sm:px-6 py-2 text-sm sm:text-base font-bold rounded-xl transition-all whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-2 ${
                activeTab === 'operator'
                  ? 'bg-[#0B2A4A] text-white shadow-sm'
                  : 'text-slate-600 hover:text-[#0B2A4A]'
              }`}
            >
              <Activity className="w-4 h-4 shrink-0" />
              <span>لوحة المشغّل</span>
            </button>
          </nav>

          <div className="hidden sm:flex items-center justify-self-end shrink-0 min-w-[1px]">
            {activeTab === 'operator' && (
              <span className="text-xs font-bold text-slate-500">بيانات تجريبية للعرض</span>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main
        className={`max-w-7xl w-full mx-auto px-4 sm:px-6 ${
          activeTab === 'customer' ? 'pt-3 sm:pt-5 flex-1' : 'pt-6 sm:pt-8'
        }`}
      >
        {/* ================================================================= */}
        {/* VIEW 1: CUSTOMER APP (REAL MODERN MOBILE APP + LIGHT WHITE UI)    */}
        {/* ================================================================= */}
        {activeTab === 'customer' && (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Fixed-Size Realistic Phone Frame (Authentic 9:19.5 Proportions, Same Size on All Tabs) */}
            <div className="lg:col-span-5 flex justify-center items-center">
              <div
                style={{
                  width: 'auto',
                  height: 'min(calc(100vh - 110px), 710px)',
                  minHeight: '580px',
                  aspectRatio: '9 / 19.5',
                }}
                className="relative max-w-[92vw] shrink-0 rounded-[46px] border-[6px] border-[#0B2A4A] ring-1 ring-slate-300/80 bg-white shadow-[0_28px_60px_-15px_rgba(11,42,74,0.24)] overflow-hidden flex flex-col"
              >
                {/* Subtle Ambient Top Glow */}
                <div className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-[#F0F9FA] via-[#F7FBFD] to-white" aria-hidden="true" />

                {/* Short Animated Splash on White: Logo Fades & Scales in Seamlessly, Then Slides Up */}
                <AnimatePresence>
                  {phoneSplash && (
                    <motion.div
                      initial={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3, delay: 0.1 }}
                      onClick={() => setPhoneSplash(false)}
                      className="absolute inset-0 z-40 bg-white flex flex-col items-center justify-center gap-5 px-6 cursor-pointer"
                    >
                      <motion.div
                        initial={{ opacity: 0, scale: 0.82 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ y: -240, scale: 0.48, opacity: 0 }}
                        transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <WethaqLogo className="h-16 w-auto" />
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="w-28 h-1 bg-slate-100 rounded-full overflow-hidden"
                      >
                        <motion.div
                          initial={{ x: '100%' }}
                          animate={{ x: '0%' }}
                          transition={{ duration: 0.65, ease: 'easeInOut' }}
                          className="h-full w-full bg-gradient-to-l from-[#0B2A4A] to-[#0A9CA5] rounded-full"
                        />
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Top Phone Status Bar */}
                <div className="relative z-10 px-5 pt-3 pb-1 flex items-center justify-between text-[11px] font-bold text-[#0B2A4A] shrink-0">
                  <span className="font-tabular">10:15</span>
                  <div className="w-20 h-4 bg-[#0B2A4A] rounded-full" aria-hidden="true" />
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-tabular text-[#0A9CA5] font-extrabold">5G</span>
                    <div className="flex items-end gap-0.5 h-3" aria-label="قوة الإشارة">
                      {[1, 2, 3, 4].map((bar) => (
                        <span
                          key={bar}
                          className={`w-1 rounded-xs ${
                            bar <= customerState.signalBars
                              ? customerState.signalBars === 1
                                ? 'bg-amber-500'
                                : 'bg-[#0B2A4A]'
                              : 'bg-slate-200'
                          }`}
                          style={{ height: `${bar * 2.5 + 2.5}px` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Native App Top Header Bar — Seamless Logo on White + Interactive Bell */}
                <div className="relative z-10 px-4 py-2 bg-white border-b border-slate-100 flex items-center justify-between gap-2 shrink-0">
                  <WethaqLogo className="h-6 w-auto shrink-0" />
                  <div className="flex items-center gap-2">
                    <div className="text-left leading-tight">
                      <p className="text-[11px] font-extrabold text-[#0B2A4A]">سارة العتيبي</p>
                      <p className="text-[10px] font-semibold text-[#0A9CA5]">حي الملقا</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        if (currentStep >= 5) setNotifDismissed((v) => !v);
                      }}
                      aria-label="الإشعارات"
                      className="relative w-8 h-8 rounded-full bg-slate-50 hover:bg-slate-100 border border-slate-200/70 flex items-center justify-center text-[#0B2A4A] transition-colors cursor-pointer"
                    >
                      <Bell className="w-4 h-4" />
                      {currentStep >= 5 && (
                        <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#0A9CA5] ring-2 ring-white" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Compact iOS-Style Push Notification Toast (Only on Step 5 & 6) */}
                <AnimatePresence>
                  {currentStep >= 5 && !notifDismissed && (
                    <motion.div
                      key={currentStep === 5 ? 'notif-step5' : 'notif-step6'}
                      initial={{ y: -120, opacity: 0, scale: 0.94 }}
                      animate={{ y: 0, opacity: 1, scale: 1 }}
                      exit={{ y: -120, opacity: 0, scale: 0.94 }}
                      transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                      className="absolute top-14 inset-x-2.5 z-30 rounded-2xl bg-white p-3 shadow-[0_18px_40px_-10px_rgba(11,42,74,0.28)] border border-slate-200 overflow-hidden"
                    >
                      {/* Clean Confetti Burst on Step 6 */}
                      {currentStep >= 6 && (
                        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
                          {[
                            { x: 18, y: 10, color: '#0A9CA5', dx: -12, dy: 24 },
                            { x: 65, y: 6, color: '#F59E0B', dx: 12, dy: 26 },
                            { x: 125, y: 12, color: '#10B981', dx: 14, dy: 20 },
                            { x: 185, y: 8, color: '#0A9CA5', dx: -14, dy: 24 },
                            { x: 240, y: 10, color: '#F59E0B', dx: 10, dy: 22 },
                          ].map((c, idx) => (
                            <motion.span
                              key={idx}
                              initial={{ x: c.x, y: c.y, opacity: 1, scale: 0.5, rotate: 0 }}
                              animate={{
                                x: c.x + c.dx,
                                y: c.y + c.dy,
                                opacity: 0,
                                scale: 1.2,
                                rotate: 150,
                              }}
                              transition={{ duration: 0.95, delay: idx * 0.05, ease: 'easeOut' }}
                              className="absolute w-1.5 h-1.5 rounded-xs"
                              style={{ backgroundColor: c.color }}
                            />
                          ))}
                        </div>
                      )}

                      <div className="relative space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <WethaqLogo className="h-4 w-auto" />
                            <span className="text-[10px] font-extrabold text-[#0A9CA5]">
                              {currentStep === 5 ? 'متابعة استباقية · الآن' : 'تعويض مؤكد · الآن'}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => setNotifDismissed(true)}
                            aria-label="إغلاق الإشعار"
                            className="w-5 h-5 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-[#0B2A4A] cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {currentStep === 5 ? (
                          <p className="text-[11px] leading-snug font-bold text-[#0B2A4A]">
                            رصدنا ضعف الشبكة عندك ونتابع معالجته الآن قبل اتصالك بالدعم.
                          </p>
                        ) : (
                          <div className="flex items-center justify-between gap-2 pt-0.5">
                            <div className="min-w-0">
                              <p className="text-[11px] font-bold text-[#0B2A4A]">
                                ثبت الإخلال وأُضيف التعويض لرصيدك
                              </p>
                              <p className="text-[10px] font-semibold text-emerald-600 flex items-center gap-1 mt-0.5">
                                <CheckCircle2 className="w-3 h-3 shrink-0" />
                                <span>ضمن السقف الشهري</span>
                              </p>
                            </div>
                            <span className="text-base font-extrabold text-[#0A9CA5] font-tabular bg-teal-50 px-2.5 py-1 rounded-xl shrink-0">
                              +{countUpGb} جيجا
                            </span>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Main App Screen Body */}
                <div className="relative z-10 flex-1 min-h-0 overflow-y-auto no-scrollbar px-4 py-3 flex flex-col">
                  <AnimatePresence mode="wait">
                    {/* TAB: الرئيسية (Real Telecom App Home Canvas) */}
                    {phoneTab === 'home' && (
                      <motion.div
                        key="tab-home"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                        className="flex-1 flex flex-col justify-between gap-3"
                      >
                        {/* Live Network Quality Hero (Open Canvas — Not a Notification Box) */}
                        <div className="flex flex-col items-center text-center pt-1">
                          <div className="w-full flex items-center justify-between mb-2">
                            <div className="flex items-center gap-1.5">
                              <span
                                className={`w-2 h-2 rounded-full ${
                                  customerState.isIssue ? 'bg-amber-500 animate-pulse' : 'bg-emerald-500'
                                }`}
                              />
                              <span className="text-xs font-extrabold text-[#0B2A4A]">
                                جودة الخدمة الحية
                              </span>
                            </div>
                          </div>

                          {/* Clean Promise Ring — ONLY Speed & Unit Inside (Zero Text Overlap) */}
                          <div className="relative w-36 h-36 flex items-center justify-center my-1">
                            <div
                              className={`absolute inset-4 rounded-full blur-xl transition-colors duration-500 ${
                                customerState.isIssue ? 'bg-amber-400/20' : 'bg-emerald-400/20'
                              }`}
                              aria-hidden="true"
                            />
                            <svg
                              className="w-36 h-36 -rotate-90 overflow-visible"
                              viewBox="0 0 200 200"
                            >
                              <defs>
                                <linearGradient id="ringMintGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                  <stop offset="0%" stopColor="#10B981" />
                                  <stop offset="100%" stopColor="#0A9CA5" />
                                </linearGradient>
                                <linearGradient id="ringAmberGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                  <stop offset="0%" stopColor="#F59E0B" />
                                  <stop offset="100%" stopColor="#FBBF24" />
                                </linearGradient>
                              </defs>
                              <circle
                                cx="100"
                                cy="100"
                                r="80"
                                fill="none"
                                stroke="#E2E8F0"
                                strokeWidth="16"
                              />
                              <motion.circle
                                cx="100"
                                cy="100"
                                r="80"
                                fill="none"
                                stroke={
                                  customerState.isIssue
                                    ? 'url(#ringAmberGrad)'
                                    : 'url(#ringMintGrad)'
                                }
                                strokeWidth="16"
                                strokeLinecap="round"
                                strokeDasharray={2 * Math.PI * 80}
                                animate={{
                                  strokeDashoffset:
                                    2 * Math.PI * 80 * (1 - customerState.ringPct / 100),
                                }}
                                transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                              />
                            </svg>

                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                              <span
                                className={`text-[48px] font-extrabold font-tabular leading-none ${
                                  customerState.isIssue ? 'text-amber-600' : 'text-[#0B2A4A]'
                                }`}
                              >
                                {countUpSpeed}
                              </span>
                              <span className="text-[11px] font-bold text-slate-500 mt-1">
                                ميجابت / ث
                              </span>
                            </div>
                          </div>

                          {/* Status Pill Placed Cleanly BELOW the Ring (Never Touches Ring) */}
                          <div className="mt-1.5 flex flex-col items-center gap-1">
                            <span
                              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold ${
                                customerState.isIssue
                                  ? 'bg-amber-50 text-amber-700 border border-amber-200'
                                  : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              }`}
                            >
                              {customerState.statusText}
                            </span>
                            <p className="text-[11px] font-semibold text-slate-500 leading-snug">
                              {customerState.subLabel}
                            </p>
                          </div>
                        </div>

                        {/* Live 3-Metric App Telemetry Strip */}
                        <div className="grid grid-cols-3 divide-x divide-x-reverse divide-slate-200/80 bg-slate-50/90 border border-slate-200/70 rounded-2xl py-2.5 text-center">
                          <div className="px-1">
                            <p className="text-[10px] font-semibold text-slate-400">حد الوعد</p>
                            <p className="text-xs font-extrabold text-[#0B2A4A] font-tabular mt-0.5">
                              30+ ميجا
                            </p>
                          </div>
                          <div className="px-1">
                            <p className="text-[10px] font-semibold text-slate-400">الاستجابة</p>
                            <p
                              className={`text-xs font-extrabold font-tabular mt-0.5 ${
                                customerState.isIssue ? 'text-amber-600' : 'text-[#0A9CA5]'
                              }`}
                            >
                              {currentStep >= 1 && currentStep <= 4 ? '118 ms' : '18 ms'}
                            </p>
                          </div>
                          <div className="px-1">
                            <p className="text-[10px] font-semibold text-slate-400">التعويض</p>
                            <p className="text-xs font-extrabold text-[#0B2A4A] font-tabular mt-0.5">
                              {monthlyUsedGb}/{MONTHLY_CAP_GB} جيجا
                            </p>
                          </div>
                        </div>

                        {/* Wallet-Style Digital Promise Pass (NO LOGO) */}
                        <div className="relative overflow-hidden rounded-[22px] p-3.5 text-white bg-gradient-to-br from-[#0B2A4A] via-[#103861] to-[#0A9CA5] shadow-[0_14px_28px_-10px_rgba(11,42,74,0.32)]">
                          <div
                            className="pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/15 to-transparent animate-card-shimmer"
                            aria-hidden="true"
                          />

                          <div className="relative flex items-center justify-between gap-2">
                            <div className="min-w-0">
                              <span className="text-[10px] font-bold text-teal-200 block">
                                وثيقة وثاق النشطة
                              </span>
                              <h3 className="text-sm font-extrabold text-white mt-0.5 leading-snug">
                                ضمان استقرار الخدمة وجودة محددة
                              </h3>
                            </div>
                            <button
                              type="button"
                              onClick={() => setPhoneTab('card')}
                              aria-label="عرض تفاصيل الوثيقة"
                              className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white shrink-0 transition-colors cursor-pointer"
                            >
                              <ChevronLeft className="w-4 h-4" />
                            </button>
                          </div>

                          {currentStep >= 7 && (
                            <button
                              type="button"
                              onClick={() => setSelectedProof(SARAH_PROOF_RECORD)}
                              className="relative mt-2.5 w-full py-2 rounded-xl bg-white text-[#0B2A4A] hover:bg-teal-50 text-[11px] font-extrabold transition-colors cursor-pointer"
                            >
                              لماذا حصلت على هذا التعويض؟
                            </button>
                          )}
                        </div>
                      </motion.div>
                    )}

                    {/* TAB: وثيقتي (Digital Membership Pass + Native Settings Rules List) */}
                    {phoneTab === 'card' && (
                      <motion.div
                        key="tab-card"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                        className="flex-1 flex flex-col justify-between gap-3"
                      >
                        {/* Digital Pass (NO LOGO) */}
                        <div className="relative overflow-hidden rounded-[24px] p-4 text-white bg-gradient-to-br from-[#0B2A4A] via-[#103861] to-[#0A9CA5] shadow-[0_18px_36px_-14px_rgba(11,42,74,0.35)] space-y-3">
                          <div
                            className="pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/15 to-transparent animate-card-shimmer"
                            aria-hidden="true"
                          />
                          <div className="relative flex items-center justify-between">
                            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#5EEAD4]">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                              عضوية مفعّلة
                            </span>
                            <ShieldCheck className="w-5 h-5 text-[#5EEAD4]" />
                          </div>
                          <div className="relative">
                            <p className="text-[11px] text-teal-100/80">المشتركة</p>
                            <p className="text-xl font-extrabold text-white mt-0.5">سارة العتيبي</p>
                          </div>
                          <div className="relative pt-2 border-t border-white/15">
                            <p className="text-[11px] text-teal-100/80">نوع الوثيقة</p>
                            <p className="text-sm font-extrabold text-[#5EEAD4] mt-0.5 leading-snug">
                              ضمان استقرار الخدمة وجودة محددة
                            </p>
                          </div>
                          <div className="relative pt-2 border-t border-white/15 flex items-center justify-between text-[11px] text-white/90 font-tabular">
                            <span>الحد الأدنى: 30 ميجا</span>
                            <span>السقف: {MONTHLY_CAP_GB} جيجا/شهر</span>
                          </div>
                        </div>

                        {/* Native Grouped App Rules List */}
                        <div className="space-y-1.5">
                          <h3 className="text-xs font-extrabold text-slate-400 px-1">
                            آلية عمل الوثيقة
                          </h3>
                          <div className="rounded-2xl bg-slate-50/80 border border-slate-200/70 divide-y divide-slate-200/70">
                            {[
                              {
                                Icon: Gauge,
                                title: 'مراقبة لحظية من البرج',
                                desc: 'قياس السرعة والتأخير كل 10 ثوانٍ تلقائياً',
                              },
                              {
                                Icon: BadgeCheck,
                                title: 'تعويض تلقائي دون بلاغ',
                                desc: 'نتحقق من البيانات الفعلية ونعوّضك فور ثبوت الإخلال',
                              },
                              {
                                Icon: FileCheck2,
                                title: 'إثبات رقمي',
                                desc: 'سجل مرجعي يوضح سبب استحقاق التعويض',
                              },
                            ].map(({ Icon, title, desc }) => (
                              <div key={title} className="p-3 flex items-center gap-3">
                                <div className="w-8 h-8 rounded-xl bg-white border border-slate-200/70 flex items-center justify-center text-[#0A9CA5] shrink-0">
                                  <Icon className="w-4 h-4" />
                                </div>
                                <div className="min-w-0">
                                  <p className="text-xs font-extrabold text-[#0B2A4A]">{title}</p>
                                  <p className="text-[11px] text-slate-500 leading-snug">{desc}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* TAB: التعويضات (Fintech Wallet & Ledger History) */}
                    {phoneTab === 'rewards' && (
                      <motion.div
                        key="tab-rewards"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                        className="flex-1 flex flex-col gap-3.5"
                      >
                        {/* Open Wallet Balance Section on Pure White */}
                        <div className="bg-white pb-3 border-b border-slate-100 space-y-2 text-[#0B2A4A]">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-[#0A9CA5]">
                              رصيد التعويضات الشهري
                            </span>
                            <WethaqLogo className="h-4 w-auto" />
                          </div>
                          <div className="flex items-baseline gap-2">
                            <span className="text-[48px] font-extrabold font-tabular text-[#0B2A4A] leading-none">
                              {monthlyUsedGb}
                            </span>
                            <span className="text-xs font-bold text-slate-400 font-tabular">
                              / {MONTHLY_CAP_GB} جيجا هذا الشهر
                            </span>
                          </div>
                          <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                            <motion.div
                              className="h-full bg-gradient-to-l from-[#10B981] to-[#0A9CA5] rounded-full"
                              animate={{ width: `${(monthlyUsedGb / MONTHLY_CAP_GB) * 100}%` }}
                              transition={{ type: 'spring', stiffness: 160, damping: 20 }}
                            />
                          </div>
                          <p className="text-[11px] font-semibold text-slate-500">
                            وثاق لا يعوّض لمجرد وجود مشكلة، بل عند ثبوت الإخلال
                          </p>
                        </div>

                        {/* Native Ledger Transactions List */}
                        <div className="flex-1 flex flex-col gap-1.5">
                          <h3 className="text-xs font-extrabold text-slate-400">سجل الحركات</h3>
                          <div className="divide-y divide-slate-100">
                            {customerCompHistory.map((item) => (
                              <div key={item.id} className="py-2.5 space-y-1.5">
                                <div className="flex items-center justify-between gap-2.5">
                                  <div className="flex items-center gap-2.5 min-w-0">
                                    <div className="w-8 h-8 rounded-full bg-teal-50 text-[#0A9CA5] flex items-center justify-center shrink-0">
                                      <Gift className="w-4 h-4" />
                                    </div>
                                    <div className="min-w-0">
                                      <p className="text-xs font-extrabold text-[#0B2A4A] truncate">
                                        {item.title}
                                      </p>
                                      <p className="text-[10px] text-slate-500 truncate">
                                        {item.reason}
                                      </p>
                                    </div>
                                  </div>
                                  <span className="text-xs font-extrabold text-[#0A9CA5] bg-teal-50 px-2 py-1 rounded-lg font-tabular shrink-0">
                                    {item.amount}
                                  </span>
                                </div>
                                {item.hasProof && (
                                  <button
                                    type="button"
                                    onClick={() => setSelectedProof(SARAH_PROOF_RECORD)}
                                    className="text-[11px] font-extrabold text-[#0B2A4A] hover:text-[#0A9CA5] flex items-center gap-1 cursor-pointer pr-10"
                                  >
                                    <span>لماذا حصلت على هذا التعويض؟</span>
                                    <ChevronLeft className="w-3 h-3" />
                                  </button>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* TAB: الإثبات (Structured Audit Receipt Screen) */}
                    {phoneTab === 'proof' && (
                      <motion.div
                        key="tab-proof"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                        className="flex-1 flex flex-col justify-between gap-3"
                      >
                        {currentStep >= 7 ? (
                          <div className="space-y-3 text-[#0B2A4A]">
                            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                              <span className="text-xs font-extrabold text-[#0A9CA5]">
                                سجل إثبات موثق
                              </span>
                              <span className="text-[11px] font-tabular font-bold bg-slate-100 px-2 py-0.5 rounded-md text-[#0B2A4A]">
                                {SARAH_PROOF_RECORD.refId}
                              </span>
                            </div>

                            <div className="divide-y divide-slate-100 text-xs">
                              <div className="py-2">
                                <p className="text-[10px] font-bold text-slate-400">القرار الآلي</p>
                                <p className="font-extrabold text-[#0B2A4A] mt-0.5 leading-snug">
                                  {SARAH_PROOF_RECORD.decision}
                                </p>
                              </div>
                              <div className="py-2">
                                <p className="text-[10px] font-bold text-slate-400">البند المخلّ به</p>
                                <p className="font-semibold text-slate-700 mt-0.5 leading-snug">
                                  {SARAH_PROOF_RECORD.clauseBroken}
                                </p>
                              </div>
                              <div className="py-2">
                                <p className="text-[10px] font-bold text-slate-400">سبب الاستحقاق</p>
                                <p className="text-slate-600 mt-0.5 leading-relaxed">
                                  {SARAH_PROOF_RECORD.whyDeserved}
                                </p>
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => setSelectedProof(SARAH_PROOF_RECORD)}
                              className="w-full py-2.5 rounded-2xl bg-[#0B2A4A] hover:bg-[#123D6B] text-white text-xs font-extrabold transition-colors cursor-pointer"
                            >
                              عرض سجل الإثبات الكامل
                            </button>
                          </div>
                        ) : (
                          <div className="p-6 text-center space-y-2.5 text-[#0B2A4A] my-auto">
                            <div className="w-12 h-12 rounded-2xl bg-teal-50 text-[#0A9CA5] flex items-center justify-center mx-auto">
                              <FileCheck2 className="w-6 h-6" />
                            </div>
                            <p className="text-sm font-extrabold">لا يوجد إثبات جديد بعد</p>
                            <p className="text-xs text-slate-500 leading-relaxed">
                              تابعي خطوات القصة حتى الخطوة 7 لإنشاء سجل الإثبات المرجعي.
                            </p>
                          </div>
                        )}

                        {/* Seamless Logo Mark on White Proof Footer */}
                        <div className="bg-white border-t border-slate-100 pt-2.5 flex items-center justify-between text-[11px] font-bold text-slate-400">
                          <span>تدقيق وشفافية القرار</span>
                          <WethaqLogo className="h-4 w-auto" />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Native Bottom Tab Bar */}
                <nav
                  aria-label="تنقل تطبيق العميل"
                  className="relative z-10 mx-3 mb-2 p-1 rounded-full bg-slate-100/90 border border-slate-200/80 grid grid-cols-4 gap-1 shrink-0"
                >
                  {[
                    { id: 'home' as CustomerPhoneTab, label: 'الرئيسية', Icon: Home },
                    { id: 'card' as CustomerPhoneTab, label: 'وثيقتي', Icon: CreditCard },
                    { id: 'rewards' as CustomerPhoneTab, label: 'التعويضات', Icon: Gift },
                    { id: 'proof' as CustomerPhoneTab, label: 'الإثبات', Icon: FileCheck2 },
                  ].map(({ id, label, Icon }) => {
                    const active = phoneTab === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setPhoneTab(id)}
                        className={`relative flex flex-col items-center justify-center py-1.5 rounded-full transition-colors cursor-pointer z-10 ${
                          active ? 'text-white' : 'text-slate-500 hover:text-[#0B2A4A]'
                        }`}
                      >
                        {active && (
                          <motion.div
                            layoutId="phoneNavPill"
                            transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                            className="absolute inset-0 rounded-full bg-[#0B2A4A] shadow-sm -z-10"
                          />
                        )}
                        <Icon className="w-4 h-4" />
                        <span className="text-[10px] font-extrabold mt-0.5">{label}</span>
                      </button>
                    );
                  })}
                </nav>
                <div className="relative z-10 w-24 h-1 rounded-full bg-[#0B2A4A]/20 mx-auto mb-1.5 shrink-0" aria-hidden="true" />
              </div>
            </div>

            {/* Right Column: Presenter Controls Beside Phone + Step Headline + Vertical Checklist */}
            <div className="lg:col-span-7 flex flex-col gap-4 justify-center">
              {/* Inline Presenter Control Bar beside the phone on wide screens */}
              <div className="hidden lg:flex bg-[#0B2A4A] text-white rounded-[24px] px-5 py-4 shadow-lg border border-white/10 items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  {currentStep === 0 ? (
                    <button
                      type="button"
                      onClick={handleAdvanceStep}
                      className="px-6 py-3 rounded-xl bg-[#0A9CA5] hover:bg-[#08868E] text-white text-base font-extrabold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-sm"
                    >
                      <Play className="w-4 h-4 fill-current shrink-0" />
                      <span>ابدأ سيناريو سارة</span>
                    </button>
                  ) : currentStep < 7 ? (
                    <button
                      type="button"
                      onClick={handleAdvanceStep}
                      className="px-6 py-3 rounded-xl bg-[#0A9CA5] hover:bg-[#08868E] text-white text-base font-extrabold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-sm"
                    >
                      <span>الخطوة التالية</span>
                      <ArrowLeft className="w-4 h-4 shrink-0" />
                    </button>
                  ) : (
                    <span className="px-4 py-2.5 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-sm font-extrabold whitespace-nowrap shrink-0">
                      اكتملت القصة بنجاح ✓
                    </span>
                  )}

                  <div className="flex items-center gap-1.5" aria-label="خطوات السيناريو">
                    {[1, 2, 3, 4, 5, 6, 7].map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setCurrentStep(s)}
                        title={STORY_STEPS[s].title}
                        className={`h-2.5 rounded-full transition-all cursor-pointer ${
                          currentStep === s
                            ? 'w-6 bg-[#5EEAD4]'
                            : currentStep > s
                            ? 'w-2.5 bg-emerald-400'
                            : 'w-2.5 bg-white/25 hover:bg-white/50'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleResetScenario}
                  className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-bold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4 shrink-0" />
                  <span>إعادة السيناريو</span>
                </button>
              </div>

              {/* Current Step Headline Card */}
              <div className="bg-white rounded-[24px] border border-slate-200 p-5 sm:p-6 shadow-xs space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-extrabold text-[#0A9CA5] font-tabular">
                    {currentStep === 0 ? 'قبل بدء السيناريو' : `الخطوة ${currentStep} من 7`}
                  </span>
                  <span className="text-xs font-bold text-slate-400">
                    قصة سارة · عميلة وثاق
                  </span>
                </div>

                <h1 className="text-[28px] sm:text-[32px] font-extrabold text-[#0B2A4A] leading-tight">
                  {stepMeta.title}
                </h1>

                <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                  {stepMeta.subtitle}
                </p>

                {currentStep >= 4 && (
                  <div className="rounded-2xl bg-amber-50 border border-amber-200 px-4 py-2.5 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
                      <span className="text-sm sm:text-base font-extrabold text-[#0B2A4A]">
                        نتيجة الفحص:
                      </span>
                    </div>
                    <span className="text-base sm:text-lg font-extrabold text-amber-700">
                      إخلال مؤكد
                    </span>
                  </div>
                )}

                {currentStep >= 6 && (
                  <div className="rounded-2xl bg-teal-50 border border-teal-200 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm sm:text-base font-bold text-[#0B2A4A]">
                      وثاق لا يعوّض لمجرد وجود مشكلة، بل عند ثبوت الإخلال
                    </span>
                    <span className="text-lg font-extrabold text-[#0A9CA5] font-tabular">
                      +2 جيجا ({monthlyUsedGb}/{MONTHLY_CAP_GB})
                    </span>
                  </div>
                )}

                {currentStep >= 7 && (
                  <div>
                    <button
                      type="button"
                      onClick={() => setSelectedProof(SARAH_PROOF_RECORD)}
                      className="px-5 py-3 rounded-2xl bg-[#0B2A4A] hover:bg-[#123D6B] text-white text-sm sm:text-base font-extrabold inline-flex items-center gap-2 transition-colors cursor-pointer shadow-sm"
                    >
                      <FileCheck2 className="w-5 h-5 text-[#5EEAD4]" />
                      <span>لماذا حصلت على هذا التعويض؟</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Vertical Checklist for Verification Steps (2, 3, 4) */}
              <div className="bg-white rounded-[24px] border border-slate-200 p-5 sm:p-6 shadow-xs space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-lg font-extrabold text-[#0B2A4A]">
                    قائمة التحقق الآلي قبل أي تعويض
                  </h2>
                  <span className="text-xs font-bold text-slate-500">الخطوات 2 · 3 · 4</span>
                </div>

                <div className="space-y-2.5">
                  {[
                    {
                      stepNum: 2,
                      title: 'وثاق يتحقق من البيانات',
                      detail: 'تأكيد العطل من قراءة البرج الفعلية (لا بلاغ عميل، ولا دفع بعد).',
                      checked: currentStep >= 2,
                      active: currentStep === 2,
                    },
                    {
                      stepNum: 3,
                      title: 'مطابقة الوعد',
                      detail: 'مقارنة الهبوط المرصود مع بند «ضمان استقرار الخدمة وجودة محددة».',
                      checked: currentStep >= 3,
                      active: currentStep === 3,
                    },
                    {
                      stepNum: 4,
                      title: 'تحديد الإخلال: إخلال مؤكد',
                      detail: 'حسم النتيجة النهائية: إخلال مؤكد بالحد المضمون.',
                      checked: currentStep >= 4,
                      active: currentStep === 4,
                    },
                  ].map((item) => (
                    <div
                      key={item.stepNum}
                      className={`rounded-2xl border p-3.5 flex items-start gap-3.5 transition-all ${
                        item.active
                          ? 'border-[#0A9CA5] bg-teal-50/70 shadow-xs'
                          : item.checked
                          ? 'border-emerald-200 bg-emerald-50/50'
                          : 'border-slate-200 bg-slate-50/60'
                      }`}
                    >
                      <div
                        className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                          item.checked
                            ? 'bg-emerald-600 text-white'
                            : 'bg-white border border-slate-300 text-slate-400'
                        }`}
                      >
                        {item.checked ? (
                          <Check className="w-4 h-4 stroke-[2.5]" />
                        ) : (
                          <span className="text-xs font-bold font-tabular">{item.stepNum}</span>
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="text-base font-extrabold text-[#0B2A4A]">{item.title}</h3>
                          {item.checked && (
                            <span className="text-xs font-extrabold text-emerald-700">مكتمل ✓</span>
                          )}
                        </div>
                        <p className="text-sm text-slate-600 mt-0.5 leading-snug">{item.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ================================================================= */}
        {/* VIEW 2: GENERAL OPERATOR DASHBOARD (NETWORK-WIDE, NOT SARAH)      */}
        {/* ================================================================= */}
        {activeTab === 'operator' && (
          <section className="space-y-6">
            {/* 3 Large Readable General Network KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="bg-white rounded-[24px] border border-slate-200 p-6 shadow-xs">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-500">
                    متوسط خطر ترك الخدمة (بيانات تجريبية للعرض)
                  </span>
                  <TrendingDown className="w-5 h-5 text-[#0A9CA5]" />
                </div>
                <p className="text-[48px] font-extrabold font-tabular mt-2 leading-none text-emerald-600">
                  18%
                </p>
                <p className="text-sm font-semibold text-slate-600 mt-2">
                  انخفاض 34% بعد المعالجة الاستباقية
                </p>
              </div>

              <div className="bg-white rounded-[24px] border border-slate-200 p-6 shadow-xs">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-500">
                    الميزانية المصروفة مقابل السقف الشهري (بيانات تجريبية للعرض)
                  </span>
                  <ShieldCheck className="w-5 h-5 text-[#0A9CA5]" />
                </div>
                <p className="text-[48px] font-extrabold font-tabular text-[#0B2A4A] mt-2 leading-none">
                  42%
                </p>
                <p className="text-sm font-semibold text-slate-600 mt-2">
                  يُصرف فقط عند ثبوت الإخلال بالبيانات
                </p>
              </div>

              <div className="bg-white rounded-[24px] border border-slate-200 p-6 shadow-xs">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-500">
                    عملاء تمت خدمتهم استباقياً اليوم (بيانات تجريبية للعرض)
                  </span>
                  <FileCheck2 className="w-5 h-5 text-[#0A9CA5]" />
                </div>
                <p className="text-[48px] font-extrabold font-tabular text-[#0B2A4A] mt-2 leading-none">
                  1,284
                </p>
                <p className="text-sm font-semibold text-slate-600 mt-2">
                  تراجع المكالمات المتكررة للدعم بنسبة 58%
                </p>
              </div>
            </div>

            {/* 2x2 Clean One-Screen Operator Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* 1. Live Detected Faults Feed */}
              <div className="lg:col-span-6 bg-white rounded-[24px] border border-slate-200 p-6 shadow-xs space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-extrabold text-[#0B2A4A]">سجل الأعطال المكتشفة</h2>
                  <span className="text-xs font-bold text-slate-500">بيانات تجريبية للعرض</span>
                </div>
                <div className="divide-y divide-slate-100">
                  {[
                    {
                      id: 'f-1',
                      time: '10:15 ص',
                      district: 'حي الملقا · البرج RYD-MLQ-04',
                      title: 'تذبذب تغطية — تحويل 140 مشترك إلى Wi-Fi Calling تلقائياً',
                      state: 'عولجت بدون تعويض',
                      tone: 'ok',
                    },
                    {
                      id: 'f-2',
                      time: '09:45 ص',
                      district: 'حي حطين · البرج RYD-HTN-08',
                      title: 'ازدحام قطاع 5G لمدة 7 دقائق وهبوط السرعة دون الحد المتفق عليه',
                      state: 'إخلال مؤكد · +2 جيجا',
                      tone: 'warn',
                    },
                    {
                      id: 'f-3',
                      time: '09:20 ص',
                      district: 'حي الياسمين',
                      title: 'تذبذب عابر لمدة 12 ثانية — استعادة ذاتية دون إخلال',
                      state: 'مغلق بدون تعويض',
                      tone: 'ok',
                    },
                  ].map((f) => (
                    <div key={f.id} className="py-3.5 flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div
                          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                            f.tone === 'warn'
                              ? 'bg-amber-50 text-amber-600'
                              : 'bg-emerald-50 text-emerald-600'
                          }`}
                        >
                          <Radio className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-[#0A9CA5]">
                            {f.district} · <span className="font-tabular text-slate-400">{f.time}</span>
                          </p>
                          <p className="text-base font-bold text-[#0B2A4A] mt-0.5">{f.title}</p>
                        </div>
                      </div>
                      <span
                        className={`text-xs font-extrabold px-2.5 py-1 rounded-lg shrink-0 ${
                          f.tone === 'warn'
                            ? 'bg-amber-50 text-amber-700'
                            : 'bg-emerald-50 text-emerald-700'
                        }`}
                      >
                        {f.state}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 2. Customers Most at Risk of Leaving */}
              <div className="lg:col-span-6 bg-white rounded-[24px] border border-slate-200 p-6 shadow-xs space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-[#0A9CA5]" />
                    <h2 className="text-xl font-extrabold text-[#0B2A4A]">
                      عملاء الأكثر عرضة لترك الخدمة
                    </h2>
                  </div>
                  <span className="text-xs font-bold text-slate-500">بيانات تجريبية للعرض</span>
                </div>

                <div className="divide-y divide-slate-100">
                  {[
                    {
                      name: 'خالد القحطاني',
                      area: 'حي النرجس',
                      risk: 61,
                      tone: 'text-amber-600',
                      bar: 'bg-amber-500',
                      note: 'انخفاض سرعة متكرر وقت الذروة',
                    },
                    {
                      name: 'مها الشهري',
                      area: 'حي حطين',
                      risk: 38,
                      tone: 'text-amber-600',
                      bar: 'bg-amber-500',
                      note: 'تتم المتابعة بعد تعويض الانقطاع الأخير',
                    },
                    {
                      name: 'نورة الشمري',
                      area: 'حي قرطبة',
                      risk: 19,
                      tone: 'text-emerald-600',
                      bar: 'bg-emerald-500',
                      note: 'تم الاحتواء بتحويل تلقائي لـ Wi-Fi Calling',
                    },
                  ].map((c) => (
                    <div key={c.name} className="py-3.5 flex items-center justify-between gap-4">
                      <div className="min-w-0">
                        <p className="text-base font-extrabold text-[#0B2A4A]">
                          {c.name}{' '}
                          <span className="text-xs font-medium text-slate-500">· {c.area}</span>
                        </p>
                        <p className="text-sm text-slate-600 mt-0.5">{c.note}</p>
                      </div>
                      <div className="text-left shrink-0 w-28">
                        <div className="flex items-center justify-between text-xs font-bold mb-1">
                          <span className="text-slate-400">Churn Risk</span>
                          <span className={`font-tabular text-base font-extrabold ${c.tone}`}>
                            {c.risk}%
                          </span>
                        </div>
                        <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${c.bar}`}
                            style={{ width: `${c.risk}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 3. Proof Ledger List */}
              <div className="lg:col-span-6 bg-white rounded-[24px] border border-slate-200 p-6 shadow-xs space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <BadgeCheck className="w-5 h-5 text-[#0A9CA5]" />
                    <h2 className="text-xl font-extrabold text-[#0B2A4A]">سجل الإثبات</h2>
                  </div>
                  <span className="text-xs font-bold text-slate-500">بيانات تجريبية للعرض</span>
                </div>

                <div className="divide-y divide-slate-100">
                  {PAST_PROOFS.map((entry) => (
                    <div
                      key={entry.refId}
                      className="py-3.5 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-xs text-slate-500">
                          <span className="font-tabular font-bold text-[#0A9CA5]">
                            {entry.refId}
                          </span>
                          <span>·</span>
                          <span>{entry.customer}</span>
                          <span>·</span>
                          <span>{entry.time}</span>
                        </div>
                        <p className="text-base font-bold text-[#0B2A4A] mt-0.5 truncate">
                          {entry.decision}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedProof(entry)}
                        className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-[#0B2A4A] hover:text-white text-xs font-extrabold text-[#0B2A4A] transition-colors shrink-0 cursor-pointer"
                      >
                        عرض الإثبات
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* 4. AI Boundaries Panel ("حدود صلاحيات الذكاء الاصطناعي") */}
              <div className="lg:col-span-6 bg-white rounded-[24px] border border-slate-200 p-6 shadow-xs space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Lock className="w-5 h-5 text-[#0B2A4A]" />
                    <h2 className="text-xl font-extrabold text-[#0B2A4A]">
                      حدود صلاحيات الذكاء الاصطناعي
                    </h2>
                  </div>
                  <span className="text-xs font-bold text-slate-500">حوكمة تلقائية</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-emerald-50/60 border border-emerald-200 p-4 space-y-2.5">
                    <p className="text-sm font-extrabold text-emerald-800 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>يفعله تلقائياً</span>
                    </p>
                    <ul className="space-y-1.5 text-sm text-slate-700 font-medium">
                      <li>• التحقق من بيانات الشبكة الفعلية</li>
                      <li>• مطابقة العطل مع بنود الوثيقة</li>
                      <li>• تطبيق التعويض ضمن السقف الشهري</li>
                    </ul>
                  </div>

                  <div className="rounded-2xl bg-red-50/50 border border-red-200 p-4 space-y-2.5">
                    <p className="text-sm font-extrabold text-red-800 flex items-center gap-1.5">
                      <ShieldAlert className="w-4 h-4 shrink-0" />
                      <span>ممنوع عليه تلقائياً</span>
                    </p>
                    <ul className="space-y-1.5 text-sm text-slate-700 font-medium">
                      <li>• تغيير حقوق العميل أو بنود العقد</li>
                      <li>• تجاوز السقف الشهري للتعويض</li>
                      <li>• الصرف دون إخلال مؤكد بالبيانات</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* =================================================================== */}
      {/* PROOF RECORD MODAL ("لماذا حصلت على هذا التعويض؟")                 */}
      {/* =================================================================== */}
      <AnimatePresence>
        {selectedProof && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0B2A4A]/55 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedProof(null)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-[28px] max-w-xl w-full p-6 sm:p-7 shadow-2xl border border-slate-200 space-y-5"
            >
              <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div className="flex items-center gap-3">
                  <WethaqLogo className="h-8 w-auto" />
                  <div>
                    <h3 className="text-xl font-extrabold text-[#0B2A4A]">سجل الإثبات المرجعي</h3>
                    <p className="text-xs font-bold text-[#0A9CA5] font-tabular">
                      رقم المرجع: {selectedProof.refId}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProof(null)}
                  className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-[#0B2A4A] cursor-pointer"
                  aria-label="إغلاق"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3 text-sm sm:text-base">
                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-3.5">
                  <p className="text-xs font-extrabold text-slate-500">المشكلة المرصودة</p>
                  <p className="font-bold text-[#0B2A4A] mt-1">{selectedProof.problem}</p>
                </div>
                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-3.5">
                  <p className="text-xs font-extrabold text-slate-500">البيانات المستخدمة في التحقق</p>
                  <p className="font-semibold text-slate-700 mt-1">{selectedProof.dataUsed}</p>
                </div>
                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-3.5">
                  <p className="text-xs font-extrabold text-slate-500">بند الوعد المخلّ به</p>
                  <p className="font-bold text-[#0B2A4A] mt-1">{selectedProof.clauseBroken}</p>
                </div>
                <div className="rounded-2xl bg-teal-50 border border-teal-200 p-3.5">
                  <p className="text-xs font-extrabold text-[#0A9CA5]">القرار وسبب الاستحقاق</p>
                  <p className="font-extrabold text-[#0B2A4A] mt-1">{selectedProof.decision}</p>
                  <p className="text-sm text-slate-700 mt-1 leading-relaxed">
                    {selectedProof.whyDeserved}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =================================================================== */}
      {/* PRESENTER-CONTROLLED FLOATING BAR (Mobile Customer Only)            */}
      {/* =================================================================== */}
      {activeTab === 'customer' && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-1.5rem)] max-w-4xl lg:hidden">
        <div className="bg-[#0B2A4A]/95 backdrop-blur-md text-white rounded-2xl px-4 py-3 shadow-2xl border border-white/15 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {currentStep === 0 ? (
              <button
                type="button"
                onClick={handleAdvanceStep}
                className="px-6 py-2.5 rounded-xl bg-[#0A9CA5] hover:bg-[#08868E] text-white text-base font-extrabold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-sm"
              >
                <Play className="w-4 h-4 fill-current shrink-0" />
                <span>ابدأ سيناريو سارة</span>
              </button>
            ) : currentStep < 7 ? (
              <button
                type="button"
                onClick={handleAdvanceStep}
                className="px-6 py-2.5 rounded-xl bg-[#0A9CA5] hover:bg-[#08868E] text-white text-base font-extrabold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-sm"
              >
                <span>الخطوة التالية</span>
                <ArrowLeft className="w-4 h-4 shrink-0" />
              </button>
            ) : (
              <span className="px-4 py-2 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-sm font-extrabold whitespace-nowrap shrink-0">
                اكتملت القصة بنجاح ✓
              </span>
            )}

            <div className="hidden md:flex flex-col min-w-0">
              <span className="text-xs font-bold text-[#5EEAD4] font-tabular">
                {currentStep === 0 ? 'جاهز للعرض التقديمي' : `الخطوة ${currentStep} من 7`}
              </span>
              <span className="text-sm font-bold text-white truncate">{stepMeta.title}</span>
            </div>
          </div>

          {/* Step Dots + Reset */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden sm:flex items-center gap-1.5" aria-label="خطوات السيناريو">
              {[1, 2, 3, 4, 5, 6, 7].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setCurrentStep(s)}
                  title={STORY_STEPS[s].title}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    currentStep === s
                      ? 'w-6 bg-[#5EEAD4]'
                      : currentStep > s
                      ? 'w-2.5 bg-emerald-400'
                      : 'w-2.5 bg-white/25 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleResetScenario}
              className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-bold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 shrink-0" />
              <span>إعادة السيناريو</span>
            </button>
          </div>
        </div>
      </div>
      )}
    </div>
  );
}
