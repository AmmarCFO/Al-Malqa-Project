import React, { useState } from 'react';
import { SCENARIOS, COMPARISON_LINKS } from './constants';
import { Scenario } from './types';
import Header_ar from './components/Header_ar';
import { Section } from './components/DashboardComponents';
import { FadeInUp } from './components/AnimatedWrappers';
import { motion, AnimatePresence } from 'framer-motion';
import { BanknotesIcon } from './components/Icons';
import ComparisonModal from './components/ComparisonModal';
import SensitivityMatrix from './components/SensitivityMatrix';
import DetailedAssumptions from './components/DetailedAssumptions';
import { 
  ResponsiveContainer, 
  AreaChart, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  Area 
} from 'recharts';

const formatCurrency = (value: number) => {
    return `${Math.round(value).toLocaleString('ar-SA')} ريال`;
};

type CaseType = 'worst' | 'base' | 'best';

const SegmentedControl: React.FC<{
    name: string;
    options: { value: string | number; label: string; className?: string; activePillClassName?: string; activeTextClassName?: string }[];
    selected: string | number;
    onChange: (value: any) => void;
    dark?: boolean;
}> = ({ name, options, selected, onChange, dark = false }) => {
    
    const containerClass = dark ? 'bg-white/10' : 'bg-[#E5E5EA]';
    const defaultActivePillClass = 'bg-white shadow-sm ring-1 ring-black/5';
    const defaultActiveTextClass = 'text-black';
    const defaultInactiveTextClass = dark ? 'text-white/60 hover:text-white' : 'text-[#8E8E93] hover:text-black';

    const isThree = options.length === 3;
    const gridClass = isThree 
        ? 'grid grid-cols-1 sm:grid-cols-3 md:flex md:w-auto' 
        : 'grid grid-cols-3 sm:grid-cols-6 md:flex md:w-auto';

    return (
        <div className={`p-1 rounded-2xl md:rounded-full relative w-full gap-1 md:gap-0 ${containerClass} ${gridClass}`} dir="rtl">
            {options.map((option) => {
                const isActive = selected === option.value;
                const activePillClass = option.activePillClassName || defaultActivePillClass;
                const activeTextClass = option.activeTextClassName || defaultActiveTextClass;

                return (
                    <button
                        key={option.value}
                        onClick={() => onChange(option.value)}
                        className={`relative z-10 flex-grow px-2 py-2 md:py-1.5 text-xs sm:text-sm font-bold transition-all duration-200 rounded-xl md:rounded-full text-center font-cairo ${
                            isActive ? activeTextClass : (option.className || defaultInactiveTextClass)
                        }`}
                        style={{ WebkitTapHighlightColor: 'transparent' }}
                    >
                        {isActive && (
                            <motion.div
                                layoutId={`pill-ar-${name}`}
                                className={`absolute inset-0 rounded-xl md:rounded-full ${activePillClass}`}
                                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                             />
                        )}
                        <span className="relative z-10">{option.label}</span>
                    </button>
                );
            })}
        </div>
    );
};

const DigitalLedger: React.FC<{ 
    revenue: number; 
    items: { category: string; amount: number; color?: string; highlight?: boolean }[];
    activeCase?: CaseType;
}> = ({ revenue, items, activeCase = 'base' }) => {
    return (
        <div className="w-full space-y-6">
            <div className="flex justify-between items-end border-b border-white/10 pb-4">
                <div className="text-right">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-0.5 block animate-pulse">الإيرادات المحسوبة بالتناسب</span>
                    <span className="text-xl sm:text-2xl font-bold text-white tracking-tight tabular-nums">{formatCurrency(revenue)}</span>
                </div>
                <div className="text-left">
                    <span className="text-[10px] font-medium text-white/40 bg-white/5 px-2 py-0.5 rounded border border-white/5">الإشغال النشط</span>
                </div>
            </div>
            
            <div className="space-y-4">
                {items.map((item, idx) => {
                    const percent = revenue > 0 ? Math.round((item.amount / revenue) * 100) : 0;
                    
                    if (item.highlight) {
                         const ledgerHighlightStyles = {
                             worst: {
                                 cardBg: "from-red-500/20 to-red-950/10 border-red-500/30 shadow-[0_8px_32px_rgba(239,68,68,0.15)]",
                                 textColor: "text-red-100",
                                 percentBg: "text-red-400 bg-red-400/10",
                                 glowDot: "text-red-400"
                             },
                             base: {
                                 cardBg: "from-blue-500/20 to-blue-950/10 border-blue-500/30 shadow-[0_8px_32px_rgba(59,130,246,0.15)]",
                                 textColor: "text-blue-100",
                                 percentBg: "text-blue-400 bg-blue-400/10",
                                 glowDot: "text-blue-400"
                             },
                             best: {
                                 cardBg: "from-emerald-500/20 to-emerald-950/10 border-emerald-500/30 shadow-[0_8px_32px_rgba(16,185,129,0.15)]",
                                 textColor: "text-emerald-100",
                                 percentBg: "text-emerald-400 bg-emerald-400/10",
                                 glowDot: "text-emerald-400"
                             }
                         };
                         
                         const styles = ledgerHighlightStyles[activeCase];

                         return (
                            <motion.div 
                                key={idx}
                                initial={{ scale: 0.95, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                className={`relative overflow-hidden rounded-2xl bg-gradient-to-b ${styles.cardBg} border p-5 sm:p-6 text-right`}
                            >
                                <div className="absolute top-0 left-0 p-4 opacity-20">
                                    <div className="w-16 h-16 bg-white rounded-full blur-2xl animate-pulse"></div>
                                </div>
                                
                                <div className="relative z-10">
                                    <div className="flex justify-between items-start mb-2">
                                        <div className="flex items-center gap-2">
                                             <div className={`w-2 h-2 rounded-full ${item.color || 'bg-white'} shadow-[0_0_8px_currentColor] ${styles.glowDot}`}></div>
                                             <span className={`text-xs font-bold uppercase tracking-widest ${styles.textColor}`}>{item.category}</span>
                                        </div>
                                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${styles.percentBg}`}>{percent}٪</span>
                                    </div>
                                    
                                    <div className="flex items-baseline justify-start gap-2 mt-1">
                                        <span className="text-2xl sm:text-4xl font-black text-white tracking-tighter tabular-nums">{formatCurrency(item.amount)}</span>
                                    </div>

                                    <div className="w-full h-1.5 bg-black/40 rounded-full overflow-hidden mt-4">
                                        <motion.div 
                                            initial={{ width: 0 }}
                                            animate={{ width: `${percent}%` }}
                                            transition={{ duration: 1.2, ease: "circOut" }}
                                            className={`h-full rounded-full ${item.color || 'bg-white'} shadow-[0_0_10px_currentColor]`}
                                        />
                                    </div>
                                </div>
                            </motion.div>
                        );
                    }

                    return (
                        <div key={idx} className="group px-1 opacity-85 hover:opacity-100 transition-opacity">
                            <div className="flex justify-between items-center mb-1.5">
                                <div className="flex items-center gap-2">
                                    <div className={`w-2 h-2 rounded-full ring-1 ring-white/10 ${item.color || 'bg-white'}`}></div>
                                    <span className="text-xs font-medium text-white/80 tracking-wide">{item.category}</span>
                                </div>
                                <div className="text-left">
                                    <span className="block text-sm font-bold text-white/95 tabular-nums">{formatCurrency(item.amount)}</span>
                                </div>
                            </div>
                            <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                                <motion.div 
                                    initial={{ width: 0 }}
                                    animate={{ width: `${percent}%` }}
                                    transition={{ duration: 1.2, ease: "circOut" }}
                                    className={`h-full rounded-full ${item.color || 'bg-white'} opacity-60`}
                                />
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

const App_ar: React.FC<{ onToggleLanguage: () => void }> = ({ onToggleLanguage }) => {
  const [activeModel] = useState<'al_malqa_ltr'>('al_malqa_ltr');
  const [activeCase, setActiveCase] = useState<CaseType>('base');
  const [occupancyRate, setOccupancyRate] = useState<number>(1.0); // 1 = 100%
  const [contractFeePercentage] = useState<number>(0.20); // 20%
  
  const activeScenario = SCENARIOS.find(s => s.id === activeModel) || SCENARIOS[0];
  const baseFinancials = activeScenario.financials[activeCase];
  
  // Dynamic Calculations
  const effectiveOccupancy = occupancyRate;
  const effectiveRevenue = Math.round(baseFinancials.revenue * effectiveOccupancy);
  const effectiveMabaat = Math.round(effectiveRevenue * contractFeePercentage);
  const effectiveNetIncome = effectiveRevenue - effectiveMabaat;
  
 
  
  const translateScenarioName = (id: string) => {
      return 'مشروع الملقا - الإيجار طويل الأجل LTR (٦٤ وحدة)';
  };

  const translateScenarioDesc = (id: string) => {
    return 'دراسة جدوى لمشروع الملقا لعدد ٦٤ شقة فاخرة بنظام غرفتين وصالة (2BR)، تم تخطيطها لتشغيل كامل المحفظة تحت الإيجار طويل الأجل لضمان استقرار العوائد وخفض فترات الغياب الإيجاري.';
  };

  const translateUnitMixLabel = (name: string) => {
     return 'غرفتين وصالة (إيجار طويل الأجل LTR) - ٦٤ وحدة سكنية متكاملة';
  };

  const caseOptions = [
      { 
          value: 'worst', 
          label: 'السيناريو المتحفظ (الأسوأ)',
          activePillClassName: 'bg-red-600 shadow-sm ring-1 ring-red-700',
          activeTextClassName: 'text-white'
      },
      { 
          value: 'base', 
          label: 'السيناريو الواقعي (الأساسي)',
          activePillClassName: 'bg-blue-600 shadow-sm ring-1 ring-blue-700',
          activeTextClassName: 'text-white'
      },
      { 
          value: 'best', 
          label: 'السيناريو المتفائل (الأفضل)',
          activePillClassName: 'bg-emerald-600 shadow-sm ring-1 ring-emerald-700',
          activeTextClassName: 'text-white'
      },
  ];

  const occupancyOptions = [
      { value: 0.5, label: '٥٠٪' },
      { value: 0.6, label: '٦٠٪' },
      { value: 0.7, label: '٧٠٪' },
      { value: 0.8, label: '٨٠٪' },
      { value: 0.9, label: '٩٠٪' },
      { value: 1.0, label: '١٠٠٪' },
  ];

  const caseVisuals = {
    worst: {
      bg: "bg-[#160606]",
      border: "border-red-900/40",
      glow: "shadow-[0_0_60px_rgba(239,68,68,0.1)]",
      statusDot: "bg-red-500",
      badgeBg: "bg-red-500/15 text-red-300 border-red-500/20",
      revenueCardBg: "bg-red-500/5 border-red-500/10",
      highlight: "text-red-400",
      accent: "#EF4444"
    },
    base: {
      bg: "bg-[#060D1E]",
      border: "border-blue-900/40",
      glow: "shadow-[0_0_60px_rgba(59,130,246,0.1)]",
      statusDot: "bg-blue-500",
      badgeBg: "bg-blue-500/15 text-blue-300 border-blue-500/20",
      revenueCardBg: "bg-blue-500/5 border-blue-500/10",
      highlight: "text-blue-400",
      accent: "#3B82F6"
    },
    best: {
      bg: "bg-[#031109]",
      border: "border-emerald-900/40",
      glow: "shadow-[0_0_60px_rgba(16,185,129,0.1)]",
      statusDot: "bg-emerald-500",
      badgeBg: "bg-emerald-500/15 text-emerald-300 border-emerald-500/20",
      revenueCardBg: "bg-emerald-500/5 border-emerald-500/10",
      highlight: "text-emerald-400",
      accent: "#10B981"
    }
  };

  // Build Arabic ledger items
  const ledgerItems = [
    { category: `رسوم إدارة مَثوى (${Math.round(contractFeePercentage * 100)}٪)`, amount: effectiveMabaat, color: 'bg-indigo-400' },
    { category: `صافي دخل المالك بعد الرسوم (نسبة ${Math.round((1 - contractFeePercentage) * 100)}٪)`, amount: effectiveNetIncome, color: 'bg-emerald-400', highlight: true }
  ];

  const getDynamicChartData = () => {
    return [0.5, 0.6, 0.7, 0.8, 0.9, 1.0].map(occ => {
      return {
        name: `${Math.round(occ * 100)}٪ إشغال`,
        pessimistic: Math.round(activeScenario.financials.worst.revenue * occ),
        base: Math.round(activeScenario.financials.base.revenue * occ),
        optimistic: Math.round(activeScenario.financials.best.revenue * occ)
      };
    });
  };

  const chartData = getDynamicChartData();

  return (
    <div className="min-h-screen bg-[#F5F5F7] text-[#1D1D1F] font-cairo overflow-x-hidden selection:bg-[#4A2C5A] selection:text-white" dir="rtl">
      <Header_ar onToggleLanguage={onToggleLanguage} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        
        {/* Project Header */}
        <FadeInUp>
          <div className="text-center pt-8 pb-8 sm:pt-14 sm:pb-8">
            <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="inline-block mb-3 px-3 py-1 rounded-full bg-white border border-gray-200 shadow-sm"
            >
                <span className="text-[10px] sm:text-xs font-bold tracking-[0.22em] uppercase text-purple-700">مشروع الملقا - لوحة قياس الجدوى العقارية</span>
            </motion.div>
            <h1 className="text-4xl sm:text-7xl font-black text-[#1D1D1F] tracking-tighter mb-4 leading-none font-cairo">
              مشروع الملقا<span className="text-[#4A2C5A]">.</span>
            </h1>
            <p className="text-sm sm:text-2xl text-gray-500 max-w-3xl mx-auto font-medium leading-relaxed tracking-tight px-4 mb-8 font-cairo">
                دراسة جدوى مالية لـ <span className="text-[#4A2C5A] font-bold">نموذج التأجير السكني طويل الأجل LTR</span>. تشمل المحفظة العقارية ٦٤ شقة سكنية فاخرة بمواصفات حصرية في أحد أكثر أحياء الرياض تميزاً.
            </p>
          </div>
        </FadeInUp>

        {/* STATS OVERVIEW CARDS */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 sm:mb-12 text-right">
          <motion.div whileHover={{ y: -3 }} className="bg-white border border-gray-200 rounded-2xl p-4 sm:p-6 shadow-sm">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1">إجمالي مخزون الوحدات</span>
            <span className="text-xl sm:text-3xl font-extrabold text-[#4A2C5A] tracking-tight">٦٤ وحدة سكنية</span>
            <span className="text-xs text-gray-500 block mt-1">وحدات غرفتين وصالة (2BR) فاخرة</span>
          </motion.div>
          <motion.div whileHover={{ y: -3 }} className="bg-white border border-gray-200 rounded-2xl p-4 sm:p-6 shadow-sm">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1">متوسط مساحة الشقة</span>
            <span className="text-xl sm:text-3xl font-extrabold text-[#8A6E99] tracking-tight">~١٢٥ م٢</span>
            <span className="text-xs text-gray-500 block mt-1">تصاميم فسيحة وعصرية ممتازة</span>
          </motion.div>
          <motion.div whileHover={{ y: -3 }} className="bg-white border border-gray-200 rounded-2xl p-4 sm:p-6 shadow-sm">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1">رسوم إدارة مَثوى</span>
            <span className="text-xl sm:text-3xl font-extrabold text-blue-600 tracking-tight">٢٠٪ ثابتة</span>
            <span className="text-xs text-gray-500 block mt-1">شاملة التشغيل والإدارة المتكاملة</span>
          </motion.div>
          <motion.div whileHover={{ y: -3 }} className="bg-white border border-gray-200 rounded-2xl p-4 sm:p-6 shadow-sm">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1">التصنيف والنموذج المعتمد</span>
            <span className="text-xl sm:text-3xl font-extrabold text-emerald-600 tracking-tight">طويل الأجل LTR</span>
            <span className="text-xs text-gray-500 block mt-1">عقود سنوية مستمرة للشركات والشركاء</span>
          </motion.div>
        </div>

        {/* بنر تشغيل نموذج الملقا الموحد طويل الأجل */}
        <div className="mb-10 text-right font-cairo">
          <div className="bg-[#4A2C5A]/5 border border-[#4A2C5A]/15 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="space-y-2">
              <span className="inline-block px-3 py-1 rounded-md text-[10px] font-bold tracking-wider uppercase bg-[#4A2C5A]/10 text-[#4A2C5A] font-cairo">
                نموذج الإيجار طويل الأجل (LTR)
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight font-cairo">خطة التشغيل العقاري النشطة</h3>
              <p className="text-xs sm:text-sm text-gray-500 max-w-2xl leading-relaxed font-cairo">
                تم اعتماد نموذج تشغيلي موحد بنسبة ١٠٠٪ طويل الأجل (LTR) لطرح ٦٤ شقة سكنية فاخرة بغرفتي نوم بموقع حي الملقا الاستراتيجي شمال الرياض. يضمن هذا التوجه الحصول على عوائد ممتازة و مستقرة مع الحد من التكاليف التشغيلية ومخاطر الشاغر.
              </p>
            </div>
            <div className="bg-[#4A2C5A] text-white px-6 py-4 rounded-2xl flex flex-col items-start min-w-[200px]">
              <span className="text-[10px] font-bold text-white/60 uppercase tracking-widest font-cairo">مستهدف الإيرادات الأساسي</span>
              <span className="text-2xl font-black tracking-tight mt-1">٥,٧٨٨,٤٤٤ ر.س</span>
            </div>
          </div>
        </div>

        {/* THE COCKPIT PORTFOLIO ANALYSIS MODULE */}
        <Section title="محاكي المحفظة العقارية التفاعلي" className="!mt-0 !pt-0" titleColor="text-[#1D1D1F]">
            
            <div className={`text-white rounded-3xl sm:rounded-[2.5rem] relative overflow-hidden transition-all duration-500 border ${caseVisuals[activeCase].bg} ${caseVisuals[activeCase].border} ${caseVisuals[activeCase].glow}`}>
                {/* Noise Texture */}
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-15 mix-blend-overlay pointer-events-none"></div>

                {/* Sticky control bar */}
                <div className="bg-white/5 backdrop-blur-xl border-b border-white/10 p-5 sm:p-6 flex flex-col gap-4 sticky top-0 z-20">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                         
                         {/* Portfolio Info Badge */}
                         <div className="flex items-center gap-3 text-right w-full md:w-auto">
                             <span className={`w-3 h-3 rounded-full animate-pulse ${caseVisuals[activeCase].statusDot}`}></span>
                             <span className="text-xs sm:text-sm font-bold text-white font-cairo">
                                 مشروع الملقا - محفظة الإيجار طويل الأجل LTR (٦٤ وحدة سكنية)
                             </span>
                         </div>

                         {/* Scenario select */}
                         <div className="w-full md:w-auto pb-1 md:pb-0">
                             <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
                                 <span className="text-[10px] font-bold uppercase tracking-widest text-white/50 block sm:inline mb-1 sm:mb-0">مستوى أسعار العقار:</span>
                                 <SegmentedControl 
                                     name="portfolio-case-ar"
                                     selected={activeCase} 
                                     onChange={(val) => setActiveCase(val)}
                                     dark={true}
                                     options={caseOptions}
                                 />
                             </div>
                         </div>
                    </div>
                    
                    {/* Occupancy and fees selector */}
                    <div className="w-full border-t border-white/10 pt-3">
                         <div className="flex flex-col md:flex-row items-center justify-between gap-4 w-full mx-auto">
                            
                            {/* Occupancy rate slider values */}
                            <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
                                <span className="text-[10px] font-bold uppercase tracking-widest text-white/50">تعديل الإشغال:</span>
                                <SegmentedControl 
                                    name="portfolio-occupancy-ar"
                                    selected={occupancyRate} 
                                    onChange={(val) => setOccupancyRate(val)}
                                    dark={true}
                                    options={occupancyOptions}
                                />
                            </div>

                            {/* Mathwaa standard commission */}
                            <div className="flex items-center gap-3">
                                <span className="text-[10px] font-bold uppercase tracking-widest text-white/50">رسوم إدارة مَثوى:</span>
                                <div className="p-1 rounded-full flex relative bg-white/10">
                                    <div className="px-4 py-1.5 text-xs sm:text-sm font-bold rounded-full bg-white text-black shadow-sm ring-1 ring-black/5 cursor-default font-cairo">
                                        ٢٠٪ رسوم إدارة مَثوى
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
                
                <AnimatePresence mode="wait">
                    <motion.div
                        key={`${activeScenario.id}-${activeCase}-${occupancyRate}`}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                        transition={{ duration: 0.3, ease: "circOut" }}
                        className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10 text-right"
                    >
                        {/* RIGHT COLUMN - In RTL, this represents main layout */}
                        <div className="lg:col-span-7 space-y-6 order-1 lg:order-none">
                            
                            {/* Prominent Revenue figures */}
                            <div className={`rounded-3xl p-6 sm:p-8 border transition-all duration-500 relative overflow-hidden ${caseVisuals[activeCase].revenueCardBg}`}>
                                <div className="absolute top-0 left-0 p-6 opacity-5 pointer-events-none">
                                    <BanknotesIcon className="w-32 h-32 text-white" />
                                </div>
                                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-white/55 mb-2-pulse">
                                    الإيراد الإجمالي السنوي المتوقع
                                </p>
                                <div className="flex items-baseline gap-4 justify-start">
                                    <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tighter text-white tabular-nums">
                                        {formatCurrency(effectiveRevenue)}
                                    </h2>
                                </div>
                                <div className={`inline-flex items-center gap-2 mt-4 px-3 py-1 rounded-full border transition-all duration-500 ${caseVisuals[activeCase].badgeBg}`}>
                                    <span className={`w-2 h-2 rounded-full animate-pulse ${caseVisuals[activeCase].statusDot}`}></span>
                                    <span className="text-[10px] font-bold text-white/90 tracking-wider uppercase font-mono">
                                        دورة سنوية هجينة @ بمعدل إشغال {Math.round(effectiveOccupancy * 100)}٪
                                    </span>
                                </div>


                            </div>

                            {/* Net Income breakdown glass ledger */}
                            <div className={`rounded-3xl p-5 sm:p-6 border transition-all duration-500 ${caseVisuals[activeCase].revenueCardBg}`}>
                                <h4 className="text-sm font-bold mb-4 flex items-center gap-2 text-white/90 font-cairo">
                                    <div className="p-1.5 bg-white/10 rounded-md">
                                        <BanknotesIcon className={`w-4 h-4 ${caseVisuals[activeCase].highlight}`} />
                                    </div>
                                    توزيع الحصص وصافي الأرباح
                                </h4>
                                <DigitalLedger 
                                    revenue={effectiveRevenue} 
                                    items={ledgerItems} 
                                    activeCase={activeCase}
                                />
                            </div>
                        </div>

                        {/* LEFT COLUMN - Context in RTL */}
                        <div className="lg:col-span-12 xl:col-span-5 space-y-6 order-2 lg:order-none">
                             
                             {/* Description block */}
                             <div className={`p-6 rounded-3xl border transition-all duration-500 ${caseVisuals[activeCase].revenueCardBg}`}>
                                 <h4 className="text-white font-bold text-base mb-2 font-cairo">التوجه الاستراتيجي للفئة</h4>
                                 <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-light">
                                     {translateScenarioDesc(activeScenario.id)}
                                 </p>
                             </div>

                             {/* Units counts Mix for the active segment */}
                             <div className={`rounded-3xl p-5 sm:p-6 border transition-all duration-500 ${caseVisuals[activeCase].revenueCardBg}`}>
                                 <h4 className="text-sm font-bold mb-4 text-white/90 font-cairo">{activeScenario.unitCount} وحدات الفئة النشطة بالدراسة</h4>
                                 <div className="space-y-3">
                                     {activeScenario.unitMix.map((unit, idx) => (
                                         <div key={idx} className="bg-white/5 rounded-2xl p-4 border border-white/5 text-right font-cairo">
                                             <div className="flex justify-between items-center mb-1">
                                                 <span className="text-xs font-bold text-white block">{translateUnitMixLabel(unit.name)}</span>
                                                 <span className={`text-sm font-black ${caseVisuals[activeCase].highlight}`}>{unit.count} وحدات</span>
                                             </div>
                                             <p className="text-[10px] text-white/40">معدل العوائد المدمجة في المواسم</p>
                                         </div>
                                     ))}
                                 </div>
                             </div>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
        </Section>

        {/* VISUAL CHART SECTION: SENSITIVITY CURVES */}
        <Section title="منحنى الإيرادات بالتناسب مع معدلات الإشغال" titleColor="text-[#1D1D1F]" className="text-right">
             <div className="bg-white rounded-3xl p-5 sm:p-8 border border-gray-200/80 shadow-sm">
                 <div className="mb-6">
                     <h4 className="text-lg font-bold text-gray-900 mb-1">مقارنة خطوط السيناريوهات السنوية</h4>
                     <p className="text-xs sm:text-sm text-gray-500">تمثيل مرئي لكيفية أداء النماذج الثلاثة المتحفظ (-٥٪)، والواقعي، والمتفائل (+٥٪) عند تراوح معدل الإشغال بين ٥٠٪ إلى ١٠٠٪ لـ <span className="font-bold text-purple-700">{translateScenarioName(activeScenario.id)}</span>.</p>
                 </div>
                 
                 <div className="h-[300px] sm:h-[400px] w-full" dir="ltr">
                     <ResponsiveContainer width="100%" height="100%">
                         <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                             <defs>
                                 <linearGradient id="colorOptimisticAr" x1="0" y1="0" x2="0" y2="1">
                                     <stop offset="5%" stopColor="#10B981" stopOpacity={0.2}/>
                                     <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                                 </linearGradient>
                                 <linearGradient id="colorBaseAr" x1="0" y1="0" x2="0" y2="1">
                                     <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.2}/>
                                     <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                                 </linearGradient>
                                 <linearGradient id="colorPessimisticAr" x1="0" y1="0" x2="0" y2="1">
                                     <stop offset="5%" stopColor="#EF4444" stopOpacity={0.2}/>
                                     <stop offset="95%" stopColor="#EF4444" stopOpacity={0}/>
                                 </linearGradient>
                             </defs>
                             <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB"/>
                             <XAxis dataKey="name" stroke="#9CA3AF" tick={{ fontSize: 11, fontWeight: 'bold' }} />
                             <YAxis 
                                 stroke="#9CA3AF" 
                                 tick={{ fontSize: 10 }} 
                                 tickFormatter={(v) => `ريال ${(v / 1000).toLocaleString('ar-SA')}K`} 
                             />
                             <Tooltip 
                                 formatter={(val: number) => [formatCurrency(val), '']} 
                                 contentStyle={{ backgroundColor: '#1F2937', color: '#FFF', borderRadius: '12px', border: 'none', fontSize: '13px' }} 
                             />
                             <Legend iconType="circle" />
                             <Area 
                                 name="متفائل (+٥٪)" 
                                 type="monotone" 
                                 dataKey="optimistic" 
                                 stroke="#10B981" 
                                 fillOpacity={1} 
                                 fill="url(#colorOptimisticAr)" 
                                 strokeWidth={3}
                             />
                             <Area 
                                 name="الواقعي" 
                                 type="monotone" 
                                 dataKey="base" 
                                 stroke="#3B82F6" 
                                 fillOpacity={1} 
                                 fill="url(#colorBaseAr)" 
                                 strokeWidth={3}
                             />
                             <Area 
                                 name="متحفظ (-٥٪)" 
                                 type="monotone" 
                                 dataKey="pessimistic" 
                                 stroke="#EF4444" 
                                 fillOpacity={1} 
                                 fill="url(#colorPessimisticAr)" 
                                 strokeWidth={2}
                             />
                         </AreaChart>
                     </ResponsiveContainer>
                 </div>
             </div>
        </Section>

        {/* DYNAMIC SENSITIVITY MATRIX */}
        <div className="mt-12 sm:mt-16 text-right">
            <SensitivityMatrix lang="ar" activeScenario={activeScenario} />
        </div>

        {/* COMPREHENSIVE MODEL ASSUMPTIONS */}
        <DetailedAssumptions lang="ar" />

      </main>

      <footer className="py-16 text-center bg-gray-100/50 border-t border-gray-200">
         <p className="text-xs sm:text-sm font-bold text-gray-400 uppercase tracking-widest font-cairo">
            جميع الحقوق محفوظة لمكتب مَبات لإدارة الممتلكات العقارية® / دراسة استشارية سرية وخاصة
         </p>
         <p className="text-[10px] text-gray-300 mt-2 font-mono">الرياض -Feasibility Engine v2.10</p>
      </footer>
    </div>
  );
};

export default App_ar;
