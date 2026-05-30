import { Check, Quote } from "lucide-react";

interface AboutProps {
  data: {
    title: string;
    description: string;
    founderName: string;
    mission: string;
    philosophy: string;
    values: string[];
  };
  currentLang: "en" | "ar";
}

export default function About({ data, currentLang }: AboutProps) {
  const isAr = currentLang === "ar";

  const t = {
    sectionTitle: isAr ? "عن الاستوديو" : "The Studio Pillars",
    founderTitle: isAr ? "المؤسس والمدير الإبداعي" : "Founder & Creative Director",
    missionTitle: isAr ? "رسالة الاستوديو" : "OUR STUDIO MISSION",
    philosophyTitle: isAr ? "فلسفة الهوية" : "BRANDING PHILOSOPHY",
    valuesTitle: isAr ? "قيمنا الأساسية" : "CORE VALUES SYSTEM",
    conceptQuote: isAr 
      ? "«الهوية البصرية ليست تزيينًا، بل هي لغة اتصال هيكلية تدعم إستراتيجية الأعمال.»" 
      : "«Design is not mere decoration. It is structural communication built to hold the weight of business scale.»",
  };

  // Safe Fallback translation if default DB values are loaded
  const displayTitle = isAr && data.title === "About Ghazal Works Studio"
    ? "عن استوديو غزال ووركس"
    : data.title;

  const displayDescription = isAr && data.description.startsWith("Ghazal Works Studio is")
    ? "غزال ووركس هو استوديو إستراتيجي لتصميم الهويات البصرية، يساعد الشركات الطموحة على تفعيل حضور متميز وقابل للتوسع والنمو.\n\nنحن نمزج بين التفكير الإستراتيجي، واكتساب المواقع في السوق، وهندسة التصميم، لتصميم علامات تجارية تنقل القيمة العالية وتبني ثقة طويلة الأجل مع العملاء والمستثمرين."
    : data.description;

  const displayMission = isAr && data.mission.startsWith("To craft comprehensive")
    ? "هندسة وبناء أنظمة تشغيل بصرية متكاملة تمكّن رواد الأعمال ومؤسسي الشركات الناشئة من طرح قيمتها بوضوح ودقة وحضور قوي."
    : data.mission;

  const displayPhilosophy = isAr && data.philosophy.startsWith("We reject decoration.")
    ? "نرفض مبدأ الزينة الفارغة. التصميم هو هيكل تنظيمي. لبناء علامة تجارية فاخرة، لا تقم بإضافة طبقات شكلية مبالغ فيها، بل استكشف الجوهر الإستراتيجي ثم اعرضه بوضوح مطبعي صارم يعكس الفلسفة السويسرية في التصميم والنظام."
    : data.philosophy;

  const defaultArValues = [
    "التحليل الإستراتيجي أولاً",
    "الدقة والوضوح المطبعي السويسري",
    "البساطة الهيكلية لتسهيل التوسع",
    "تعزيز الحضور والوقار المؤسسي"
  ];

  const displayValues = isAr && data.values && data.values[0] === "Rigorous Strategy First"
    ? defaultArValues
    : data.values || [];

  return (
    <section 
      id="about" 
      className="py-24 sm:py-32 bg-white border-b border-black relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        {/* Section Header */}
        <div className={`mb-16 md:mb-24 flex ${isAr ? "justify-end text-right" : "justify-start text-left"}`}>
          <div>
            <span className="font-mono text-[10px] tracking-[0.25em] text-[#0066FF] font-black uppercase block mb-3">
              {t.sectionTitle}
            </span>
            <h2 className="text-3xl sm:text-5xl font-sans font-black tracking-tight text-black max-w-2xl">
              {displayTitle}
            </h2>
          </div>
        </div>

        {/* Content Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          
          {/* Main Description & Quote */}
          <div className={`lg:col-span-7 flex flex-col gap-8 ${isAr ? "text-right order-2 lg:order-1" : "text-left"}`}>
            <p className="text-lg sm:text-xl text-zinc-800 font-normal leading-relaxed whitespace-pre-line">
              {displayDescription}
            </p>

            {/* Custom Luxury Blockquote */}
            <div className={`border-l-4 border-black pl-6 py-4 bg-[#C8B6FF]/20 my-4 rounded-none ${isAr ? "border-l-0 border-r-4 pl-0 pr-6 text-right" : "text-left"}`}>
              <p className="text-base sm:text-lg italic font-bold text-black">
                {t.conceptQuote}
              </p>
              <span className="text-[10px] uppercase tracking-wider font-mono text-black font-extrabold block mt-2">
                — {data.founderName}
              </span>
            </div>

            {/* Philosophy block */}
            <div className="border border-black p-6 bg-white">
              <h3 className="font-mono text-xs tracking-wider text-[#0066FF] font-black uppercase mb-3">
                {t.philosophyTitle}
              </h3>
              <p className="text-zinc-700 leading-relaxed text-sm">
                {displayPhilosophy}
              </p>
            </div>
          </div>

          {/* Mission, Values, and Founder Section */}
          <div className={`lg:col-span-5 flex flex-col gap-10 ${isAr ? "text-right order-1 lg:order-2" : "text-left"}`}>
            
            {/* Mission Section */}
            <div className="bg-white p-8 border-2 border-black rounded-none shadow-none">
              <h3 className="font-mono text-[10px] tracking-widest text-[#0066FF] font-black uppercase mb-4">
                {t.missionTitle}
              </h3>
              <p className="text-black text-base font-bold leading-relaxed">
                {displayMission}
              </p>
            </div>

            {/* Core Values System */}
            <div className="border border-black p-6 bg-zinc-50">
              <h3 className="font-mono text-[10px] tracking-widest text-black font-black uppercase mb-6">
                {t.valuesTitle}
              </h3>
              <div id="values_checklist" className="flex flex-col gap-4">
                {displayValues.map((value, idx) => (
                  <div key={idx} className={`flex items-start gap-4 ${isAr ? "flex-row-reverse" : "flex-row"}`}>
                    <div className="h-5 w-5 bg-[#0066FF] text-white flex items-center justify-center shrink-0 mt-0.5 rounded-none">
                      <Check className="h-3 w-3 stroke-[3]" />
                    </div>
                    <div>
                      <span className="text-sm font-bold text-zinc-900">{value}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Founder Bio Indicator */}
            <div className={`pt-6 border-t border-black flex items-center gap-4 ${isAr ? "flex-row-reverse text-right" : "flex-row"}`}>
              <div className="h-12 w-12 bg-black flex items-center justify-center text-white font-black text-lg select-none rounded-none">
                MG
              </div>
              <div>
                <h4 className="text-sm font-black text-black tracking-tight leading-none">
                  {data.founderName}
                </h4>
                <p className="text-[10px] font-mono tracking-widest text-[#0066FF] uppercase mt-1 font-bold">
                  {t.founderTitle}
                </p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
