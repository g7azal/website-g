import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

interface HeroProps {
  headline: string;
  subheadline: string;
  currentLang: "en" | "ar";
  onScrollTo: (section: string) => void;
}

export default function Hero({ headline, subheadline, currentLang, onScrollTo }: HeroProps) {
  const isAr = currentLang === "ar";

  const t = {
    portfolio: isAr ? "استعرض أعمالنا" : "View Portfolio",
    bookCall: isAr ? "احجز جلسة استشارية" : "Book a Discovery Call",
    strategy: isAr ? "الإستراتيجية" : "Strategy",
    concept: isAr ? "الابتكار" : "Concept",
    system: isAr ? "الهيكلة" : "System",
    execution: isAr ? "التنفيذ" : "Execution",
  };

  // Safe Fallback translation if default DB strings are being loaded
  const displayHeadline = isAr && headline === "Building Brands That Lead Markets." 
    ? "نبني علامات تجارية تقود الأسواق."
    : headline;

  const displaySubheadline = isAr && subheadline.startsWith("Strategic branding systems")
    ? "أنظمة هوية بصرية إستراتيجية صُممت لمساعدة الشركات الناشئة والهويات الشخصية على التواصل بوضوح، ثقة، وقوة."
    : subheadline;

  return (
    <section 
      id="hero" 
      className="relative min-h-screen pt-24 border-b border-black flex flex-col justify-between bg-[#FFFFFF] overflow-hidden"
    >
      {/* Background Graphic Lines simulating Swiss Grid precision */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-10">
        <div className="absolute left-[8.333333%] top-0 bottom-0 w-[1px] bg-black"></div>
        <div className="absolute left-[30%] top-0 bottom-0 w-[1px] bg-black"></div>
        <div className="absolute left-[50%] top-0 bottom-0 w-[1px] bg-black"></div>
        <div className="absolute left-[70%] top-0 bottom-0 w-[1px] bg-black"></div>
        <div className="absolute left-[90%] top-0 bottom-0 w-[1px] bg-black"></div>
      </div>

      <div className="flex-grow grid grid-cols-1 lg:grid-cols-12 z-10">
        
        {/* Left Sidebar Rail */}
        <div className="hidden lg:flex lg:col-span-1 border-r border-black flex-col items-center py-16 shrink-0 bg-white">
          <div className="[writing-mode:vertical-rl] rotate-180 text-[10px] uppercase font-black tracking-[0.4em] font-mono text-zinc-400 gap-6 flex items-center my-auto">
            <span>{isAr ? "الإستراتيجية" : "Strategy"}</span>
            <span className="w-1.5 h-1.5 bg-[#0066FF] rounded-full"></span>
            <span>{isAr ? "الأبحاث" : "Research"}</span>
            <span className="w-1.5 h-1.5 bg-[#0066FF] rounded-full"></span>
            <span>{isAr ? "التنفيذ" : "Execution"}</span>
          </div>
          
          <div className="mt-auto flex flex-col gap-5 items-center pb-8">
            <div className="w-2.5 h-2.5 rounded-full border border-black"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-[#0066FF]"></div>
            <div className="w-2.5 h-2.5 rounded-full border border-black"></div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="col-span-1 lg:col-span-11 flex flex-col justify-center p-8 sm:p-12 lg:p-20 bg-white">
          <div className={`w-full ${isAr ? "text-right" : "text-left"}`}>
            {/* Overtitle tagline */}
            <span className="inline-block text-[#0066FF] font-black text-xs tracking-[0.3em] uppercase mb-6 font-mono">
              {isAr ? "نظام هوية بصرية إستراتيجي" : "STRATEGIC IDENTITY SYSTEMS"}
            </span>

            {/* Huge Display Typographic Headline */}
            <h1 
              className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-sans font-black leading-[0.9] tracking-tighter max-w-4xl uppercase text-black mb-8 select-none"
              style={{ direction: isAr ? "rtl" : "ltr" }}
            >
              {isAr ? (
                <>
                  بناء هويات بصرية <br/>
                  <span className="text-[#0066FF]">تقود</span> <br/>
                  الأسواق بقوة.
                </>
              ) : (
                <>
                  Building Brands <br/>
                  <span className="text-[#0066FF]">That Lead</span> <br/>
                  Markets.
                </>
              )}
            </h1>

            {/* Subheadline description */}
            <p 
              className="text-base sm:text-lg md:text-xl text-zinc-600 max-w-2xl leading-relaxed font-normal mb-12"
              style={{ direction: isAr ? "rtl" : "ltr" }}
            >
              {displaySubheadline}
            </p>

            {/* Action buttons & luxury badge */}
            <div 
              className={`flex flex-wrap items-stretch gap-6 ${isAr ? "justify-start flex-row-reverse" : "justify-start"}`}
              style={{ direction: isAr ? "rtl" : "ltr" }}
            >
              {/* Matte Black Primary Button */}
              <button
                onClick={() => onScrollTo("portfolio")}
                className="group bg-black hover:bg-[#0066FF] text-white text-xs uppercase tracking-widest font-mono font-black px-10 py-5 border border-black hover:border-[#0066FF] transition-all duration-300 text-center cursor-pointer shrink-0"
              >
                <span className="flex items-center gap-2">
                  <span>{t.portfolio}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </span>
              </button>

              {/* Lavender accent badge */}
              <div className="bg-[#C8B6FF]/30 border border-black/10 flex items-center px-6 py-4 shrink-0">
                <span className="text-xs font-mono font-bold uppercase text-black tracking-wider">
                  {isAr ? "محمد غزال، مؤسس وموجه إستراتيجي" : "Mohamed Ghazal, Founder & Strategist"}
                </span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Bottom Editorial Panel - Features Footers */}
      <div className="z-10 bg-white border-t border-black">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 py-5 flex flex-wrap justify-between items-center gap-4 text-black font-mono text-[10px] tracking-[0.25em] uppercase font-black">
          <div>
            {isAr ? "الأنظمة البصرية كأداة للرقي والنمو" : "VISUAL SYSTEMS AS GROWTH INSTRUMENTS"}
          </div>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1"><span className="text-[#0066FF]">01</span> {t.strategy}</span>
            <span className="flex items-center gap-1"><span className="text-[#0066FF]">02</span> {t.concept}</span>
            <span className="flex items-center gap-1"><span className="text-[#0066FF]">03</span> {t.system}</span>
            <span className="flex items-center gap-1"><span className="text-[#0066FF]">04</span> {t.execution}</span>
          </div>
          <div className="hidden lg:block text-[#0066FF]">
            {isAr ? "دبي • الرياض • لندن" : "DUBAI • RIYADH • CONSTANT 2026"}
          </div>
        </div>
      </div>
    </section>
  );
}
