import { ProcessStep } from "../types";

interface ProcessProps {
  steps: ProcessStep[];
  currentLang: "en" | "ar";
}

export default function Process({ steps, currentLang }: ProcessProps) {
  const isAr = currentLang === "ar";

  const t = {
    sectionTitle: isAr ? "منهجية العمل" : "Operational Structure",
    title: isAr ? "دورة حياة بناء العلامة" : "Rigorous Process Over Chaos",
    desc: isAr 
      ? "إجراءات عمل صارمة ومقننة تضمن تحويل الرؤى والأهداف الإبداعية إلى نواتج ملموسة وعالية الجاذبية والقيمة." 
      : "Our design execution is governed by a strict sequential workflow, built to align creative breakthroughs with sound market analytics.",
  };

  const sortedSteps = [...steps].sort((a, b) => (a.order || 0) - (b.order || 0));

  // Arabic translations for default process steps if loaded
  const translateStep = (step: ProcessStep): { title: string; description: string } => {
    if (!isAr) {
      return { title: step.title, description: step.description };
    }

    if (step.title === "Research & Audit" || step.stepNumber === "01") {
      return {
        title: "الأبحاث والتدقيق",
        description: "تحليل دقيق للشريحة المستهدفة، وعيوب المنافسين، والفرص السائحة لتأطير حدود المشروع بذكاء."
      };
    }
    if (step.title === "Strategy Formulation" || step.stepNumber === "02") {
      return {
        title: "صياغة الإستراتيجية",
        description: "تخطيط ركائز العلامة وتوليد الخطوط الفكرية والأخلاقية المحفزة للابتكار والتميز وتدشين الرؤية."
      };
    }
    if (step.title === "Core Positioning" || step.stepNumber === "03") {
      return {
        title: "تحديد الموقع السوقي",
        description: "ضبط حجر الأساس اللغوي والفكري وصياغة الوعود والصفات الجاذبة التي يرتكز عليها الوجود البصري."
      };
    }
    if (step.title === "Concept Development" || step.stepNumber === "04") {
      return {
        title: "تطوير المفاهيم الإبداعية",
        description: "استشكاف عدة مسارات جمالية للمسودات، والخطوط والمقاسات الأولية بالاعتماد الدائم على فلسفات التصميم السويسري وبساطته."
      };
    }
    if (step.title === "Visual Operating System" || step.stepNumber === "05") {
      return {
        title: "النظام التشغيلي البصري",
        description: "تحويل المفهوم المختار إلى لوحات كاملة، مع هندسة القواعد، نسب المساحات، والأنماط الهيكلية الصارمة."
      };
    }
    if (step.title === "Execution & Handoff" || step.stepNumber === "06") {
      return {
        title: "التنفيذ والتسليم المطور",
        description: "إنتاج وتسليم جميع الأصول، والملفات، ومجلدات العمل مصحوبة بكتيب إرشادي رقمي متطور ونمذجة تفاعلية."
      };
    }

    return { title: step.title, description: step.description };
  };

  return (
    <section 
      id="process" 
      className="py-24 sm:py-32 bg-white border-b border-black relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-16 md:mb-24 items-end">
          <div className={`lg:col-span-6 ${isAr ? "text-right lg:order-2" : "text-left lg:order-1"}`}>
            <span className="font-mono text-[10px] tracking-[0.25em] text-[#0066FF] font-black uppercase block mb-3">
              {t.sectionTitle}
            </span>
            <h2 className="text-3xl sm:text-5xl font-sans font-black tracking-tight text-black">
              {t.title}
            </h2>
          </div>
          <div className={`lg:col-span-6 ${isAr ? "text-right lg:order-1" : "text-left lg:order-2"}`}>
            <p className="text-zinc-700 text-sm sm:text-base leading-relaxed max-w-lg lg:ml-auto">
              {t.desc}
            </p>
          </div>
        </div>

        {/* Dynamic Timeline Layout */}
        <div id="process_timeline" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-12 gap-x-8 relative">
          
          {/* Timeline background connectors (horizontal on big screens) */}
          <div className="hidden lg:block absolute top-[53px] left-0 right-0 h-[1px] bg-black z-0"></div>

          {sortedSteps.map((step, index) => {
            const display = translateStep(step);
            return (
              <div 
                key={step.id} 
                className="group relative z-10 flex flex-col items-start bg-white p-6 border border-black lg:border-transparent lg:p-0"
              >
                {/* Step Circle Indicator containing the number */}
                <div className={`flex items-center justify-between w-full mb-6 ${isAr ? "flex-row-reverse" : "flex-row"}`}>
                  <div className="h-12 w-12 bg-white border-2 border-black text-black font-mono text-sm font-black flex items-center justify-center rounded-none shadow-none group-hover:bg-[#0066FF] group-hover:text-white transition-all duration-300">
                    {step.stepNumber || `0${index + 1}`}
                  </div>
                  {/* Subtle index helper */}
                  <span className="font-mono text-[9px] text-black font-black">
                    PHASE {index + 1} // 06
                  </span>
                </div>

                {/* Typography and Descriptions */}
                <div className={`w-full ${isAr ? "text-right" : "text-left"}`}>
                  <h3 className="text-lg sm:text-xl font-black text-black tracking-tight mb-3">
                    {display.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-650 leading-relaxed font-normal">
                    {display.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
