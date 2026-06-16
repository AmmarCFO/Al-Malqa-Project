import React from 'react';

interface DetailedAssumptionsProps {
  lang: 'en' | 'ar';
}

const TEXTS = {
  en: {
    title: 'Model Assumptions & Lease Rate Structure',
    subtitle: 'Comprehensive rate guide and segment breakdowns driving the annual Al Malqa feasibility model.',
    inventoryTitle: 'Portfolio Unit Mix',
    ratesTitle: 'Monthly Rent Rates per Unit (SAR)',
    breakdownTitle: 'Consolidated LTR Revenue Breakdown (100% Occ.)',
    unitType: 'Unit Style / Segment',
    units: 'Units',
    duration: 'Lease Duration',
    pessimistic: 'Conservative (Worst Case)',
    base: 'Realistic (Base Case)',
    optimistic: 'Optimistic (Best Case)',
    grandTotal: 'GRAND PORTFOLIO TOTAL',
    footnote: 'Calculations assume steady occupancy over standard 12-month lease cycles. Mathwaa Management Fee is structured as a 20% commission fee.',
    premium2BR: 'Premium 2-Bedroom (2BR) Units',
    yearlyTotal: '12 Months',
    avgSize: 'Avg Size ~125 sqm'
  },
  ar: {
    title: 'افتراضات النموذج وهيكل أسعار الإيجار',
    subtitle: 'دليل شامل للأسعار وتفاصيل الفئات المحركة لنموذج الجدوى السنوي لمشروع الملقا.',
    inventoryTitle: 'مزيج وحدات المحفظة العقارية',
    ratesTitle: 'معدل الإيجار الشهري للوحدة (بالريال)',
    breakdownTitle: 'تفاصيل توزيع الإيرادات السنوية للمشروع (إشغال ١٠٠٪)',
    unitType: 'فئة / نوع الوحدة العقارية',
    units: 'الوحدات',
    duration: 'مدة العقد',
    pessimistic: 'السيناريو المتحفظ (الأسوأ)',
    base: 'السيناريو الواقعي (الأساسي)',
    optimistic: 'السيناريو المتفائل (الأفضل)',
    grandTotal: 'إجمالي المحفظة السنوي المطلوب',
    footnote: 'تفترض الحسابات إشغالاً مستقراً على مدار عقود إيجارية قياسية مدتها ١٢ شهراً. رسوم إدارة مَثوى محددة بنسبة ٢٠٪ فقط.',
    premium2BR: 'وحدات غرفتين وصالة فاخرة (2BR)',
    yearlyTotal: '١٢ شهراً سكنياً',
    avgSize: 'متوسط المساحة ~١٢٥ م٢'
  }
};

const DETAILED_ROWS = [
  { 
    segmentKey: '2br_ltr', 
    segmentEn: 'Premium 2-Bedroom LTR Layouts', 
    segmentAr: 'وحدات غرفتين وصالة فاخرة سكنية', 
    units: 64, 
    durationEn: '12-Month Lease', 
    durationAr: 'عقد ١٢ شهراً سنوي', 
    pessimistic: 5383253.33, 
    base: 5788444.44, 
    optimistic: 6193635.56 
  }
];

const DetailedAssumptions: React.FC<DetailedAssumptionsProps> = ({ lang }) => {
  const isRTL = lang === 'ar';
  const t = TEXTS[lang];
  const locale = isRTL ? 'ar-SA' : 'en-US';

  return (
    <div className={`mt-12 sm:mt-16 w-full max-w-6xl mx-auto space-y-12 ${isRTL ? 'font-cairo text-right' : 'font-sans text-left'}`} dir={isRTL ? 'rtl' : 'ltr'}>
      
      {/* Title */}
      <div>
        <h3 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight mb-2">
          {t.title}
        </h3>
        <p className="text-xs sm:text-base text-gray-500 font-medium">
          {t.subtitle}
        </p>
      </div>

      {/* Grid of Inventory & Rates */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Inventory Overview Card */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-gray-200/80 shadow-sm flex flex-col justify-between">
          <div>
            <h4 className="text-lg font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#4A2C5A]"></span>
              {t.inventoryTitle}
            </h4>
            
            <div className="space-y-4">
              <div className="bg-[#4A2C5A]/5 p-4 rounded-xl border border-[#4A2C5A]/10 text-left rtl:text-right">
                <span className="block font-extrabold text-gray-900 text-sm sm:text-base">{t.premium2BR}</span>
                <span className="text-xs text-gray-500">{t.avgSize}</span>
                
                <div className="flex justify-between items-end mt-4">
                  <div>
                    <span className="block text-2xl font-black text-[#4A2C5A] tabular-nums">64</span>
                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{t.units}</span>
                  </div>
                  <div className="text-right">
                    <span className="block font-bold text-gray-900 text-xs sm:text-sm">{t.yearlyTotal}</span>
                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{t.duration}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-gray-100 flex justify-between items-center text-[10px] font-bold text-gray-400 uppercase tracking-wider">
            <span>{isRTL ? 'إجمالي محفظة المشروعات' : 'Total Portfolio Weight'}</span>
            <span className="text-[#4A2C5A] font-extrabold">64 {isRTL ? 'وحدة سكنية' : 'Units'} (100.0%)</span>
          </div>
        </div>

        {/* Base Rates Card */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-gray-200/80 shadow-sm">
          <h4 className="text-lg font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100 flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
            {t.ratesTitle}
          </h4>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 text-gray-400 font-bold">
                  <th className="py-2.5 text-left rtl:text-right font-bold text-xs uppercase tracking-wider">{t.unitType}</th>
                  <th className="py-2.5 text-center font-bold text-xs uppercase tracking-wider text-red-600">{t.pessimistic}</th>
                  <th className="py-2.5 text-center font-bold text-xs uppercase tracking-wider text-blue-600">{t.base}</th>
                  <th className="py-2.5 text-center font-bold text-xs uppercase tracking-wider text-emerald-600">{t.optimistic}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                <tr className="hover:bg-gray-50/50">
                  <td className="py-4 font-semibold text-gray-700">{lang === 'ar' ? 'نموذج غرفتين وصالة فاخرة LTR' : '2BR Standard Luxury LTR'}</td>
                  <td className="py-4 text-center font-extrabold text-red-700 tabular-nums">7,009.44 <span className="text-[10px] text-gray-400 font-normal">/mo</span></td>
                  <td className="py-4 text-center font-extrabold text-blue-700 tabular-nums">7,537.04 <span className="text-[10px] text-gray-400 font-normal">/mo</span></td>
                  <td className="py-4 text-center font-extrabold text-emerald-700 tabular-nums">8,064.63 <span className="text-[10px] text-gray-400 font-normal">/mo</span></td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-[10px] sm:text-xs text-gray-400 mt-6 leading-relaxed italic">{t.footnote}</p>
        </div>

      </div>

      {/* Detailed Revenue Table */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200/80 shadow-sm overflow-hidden">
        <h4 className="text-lg font-bold text-gray-900 mb-6 pb-2 border-b border-gray-100 flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span>
          {t.breakdownTitle}
        </h4>

        <div className="overflow-x-auto">
          <table className="w-full text-xs sm:text-sm text-gray-600 text-center">
            <thead>
              <tr className="border-b border-gray-200 text-gray-500 font-bold bg-gray-50/50">
                <th className="py-3 px-4 text-left rtl:text-right font-black">{t.unitType}</th>
                <th className="py-3 px-2 font-bold">{t.units}</th>
                <th className="py-3 px-2 font-bold">{t.duration}</th>
                <th className="py-3 px-4 font-bold text-right rtl:text-left text-red-600">{t.pessimistic}</th>
                <th className="py-3 px-4 font-extrabold text-right rtl:text-left text-blue-800 bg-blue-50/50">{t.base}</th>
                <th className="py-3 px-4 font-bold text-right rtl:text-left text-emerald-600">{t.optimistic}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {DETAILED_ROWS.map((row) => (
                <tr key={row.segmentKey} className="hover:bg-gray-50/30 transition-colors">
                  <td className="py-4 px-4 text-left rtl:text-right font-bold text-gray-900">
                    {isRTL ? row.segmentAr : row.segmentEn}
                  </td>
                  <td className="py-4 px-2 font-semibold tabular-nums text-gray-700">{row.units}</td>
                  <td className="py-4 px-2 font-medium text-gray-500">{isRTL ? row.durationAr : row.durationEn}</td>
                  <td className="py-4 px-4 font-semibold text-right rtl:text-left tabular-nums text-red-700/80">
                    {Math.round(row.pessimistic).toLocaleString(locale)}
                  </td>
                  <td className="py-4 px-4 font-black text-right rtl:text-left tabular-nums text-blue-800 bg-blue-50/20">
                    {Math.round(row.base).toLocaleString(locale)}
                  </td>
                  <td className="py-4 px-4 font-semibold text-right rtl:text-left tabular-nums text-emerald-700/80">
                    {Math.round(row.optimistic).toLocaleString(locale)}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-gray-900 bg-gray-900 text-white font-bold text-xs sm:text-sm">
                <td className="py-4 px-4 text-left rtl:text-right font-black rounded-l-2xl rtl:rounded-r-2xl rtl:rounded-l-none">
                  {t.grandTotal}
                </td>
                <td className="py-4 px-2 font-black tabular-nums">64</td>
                <td className="py-4 px-2 font-bold text-gray-300">12 Mo.</td>
                <td className="py-4 px-4 text-right rtl:text-left font-black tabular-nums text-red-300">
                  5,383,253
                </td>
                <td className="py-4 px-4 text-right rtl:text-left font-extrabold tabular-nums text-blue-200 bg-blue-950">
                  5,788,444
                </td>
                <td className="py-4 px-4 text-right rtl:text-left font-black tabular-nums text-emerald-300 rounded-r-2xl rtl:rounded-l-2xl rtl:rounded-r-none">
                  6,193,636
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

    </div>
  );
};

export default DetailedAssumptions;
