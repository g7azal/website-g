import * as LucideIcons from "lucide-react";
import { Service } from "../types";
import { ArrowUpRight } from "lucide-react";

interface ServicesProps {
  services: Service[];
  currentLang: "en" | "ar";
}

// Icon mapper to prevent rendering raw strings and safely fallback to fallback icon
function ServiceIcon({ name, className }: { name: string; className?: string }) {
  const IconComponent = (LucideIcons as any)[name];
  if (!IconComponent) {
    const Fallback = LucideIcons.Layers;
    return <Fallback className={className} />;
  }
  return <IconComponent className={className} />;
}

export default function Services({ services, currentLang }: ServicesProps) {
  const isAr = currentLang === "ar";

  const t = {
    sectionTitle: isAr ? "خدمات الاستوديو" : "Expertise & Capability",
    title: isAr ? "ما نقدمه لعلامتك التجارية" : "Strategic Visual Capabilities",
    cta: isAr ? "استفسر عن هذه الخدمة" : "Inquire about service",
  };

  // Sort services by order rating
  const sortedServices = [...services].sort((a, b) => (a.order || 0) - (b.order || 0));

  // Arabic translations for default services if loaded
  const translateService = (service: Service): { title: string; description: string; bullets: string[] } => {
    if (!isAr) {
      return { title: service.title, description: service.description, bullets: service.bullets };
    }

    if (service.title === "Brand Identity Design") {
      return {
        title: "تصميم الهوية البصرية",
        description: "أنظمة بصرية شاملة وعملية مُهندسة لتجسيد قيم علامتك التجارية عبر مختلف الوسائط والمنتجات.",
        bullets: ["نظام هندسة الشعارات", "قوانين الخطوط والألوان المنسجمة", "كتيب إرشادات الهوية المتجرّد", "قوالب المطبوعات والقرطاسية"]
      };
    }
    if (service.title === "Brand Strategy & Research") {
      return {
        title: "إستراتيجية الهوية والأبحاث",
        description: "أبحاث تشخيصية دقيقة وورش عمل تحديد المواقع الاستثمارية لاقتناص ريادة لا تنافس في السوق.",
        bullets: ["دراسة المنافسين ونبض السوق", "صياغة المزيج وطرح القيمة الفريدة", "صياغة نبرة الصوت اللغوية", "هيكلة معمارية المنتجات"]
      };
    }
    if (service.title === "Social Media Systems") {
      return {
        title: "منظومة شبكات التواصل الاجتماعي",
        description: "تصميم شبكات تخطيطية وقوالب دقيقة تضمن تميّز محتواك الرقمي بأرقى المعايير الجمالية البصرية.",
        bullets: ["هياكل التخطيط المتكاملة", "تطبيق أنظمة الخطوط الممدودة", "خرائط نشر القصص التفاعلية", "توجيهات الحركات الإعلانية"]
      };
    }
    if (service.title === "Personal Branding Identity") {
      return {
        title: "الهوية الشخصية للقياديين",
        description: "استشارات مظهرية وصنع واجهات للهوية الشخصية لأصحاب القرار، والتنفيذيين، والمستثمرين لإبراز مكانتهم الفكرية.",
        bullets: ["تدقيق وتطوير الحضور القيادي", "تصميم بطاقات وقرطاسية فاخرة", "بناء الرسائل والمنشورات الدورية", "هندسة الحسابات المهنية بجمالية متناغمة"]
      };
    }
    if (service.title === "High-End Website Design") {
      return {
        title: "تصميم المواقع الفاخرة",
        description: "مواقع إلكترونية غامرة وسريعة للغاية، وصُممت بلمسات تحريرية واحترافية استثنائية.",
        bullets: ["تصميم أنظمة واجهات مستخدم متناغمة", "نماذج مواقع تفاعلية مبهرة", "محاذاة أحجام الخطوط المتجاوبة", "بناء الإيقاع البصري الصارم"]
      };
    }

    return { title: service.title, description: service.description, bullets: service.bullets };
  };

  return (
    <section 
      id="services" 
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
              {t.title}
            </h2>
          </div>
        </div>

        {/* Services Bento-inspired Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sortedServices.map((service, index) => {
            const display = translateService(service);
            return (
              <div
                key={service.id}
                id={`service_card_${service.id}`}
                className="group border-2 border-black bg-white p-8 sm:p-10 hover:bg-[#0066FF] hover:text-white rounded-none transition-all duration-300 flex flex-col justify-between h-full relative cursor-pointer"
              >
                {/* Visual Number on top-right */}
                <span className="absolute top-8 right-8 font-mono text-xl font-black text-zinc-300 group-hover:text-white/30 transition-colors duration-300">
                  {(index + 1).toString().padStart(2, "0")}
                </span>

                <div>
                  {/* Icon Panel with Electric Blue highlight on group hover */}
                  <div className={`h-12 w-12 bg-white border-2 border-black group-hover:border-white group-hover:text-[#0066FF] text-black flex items-center justify-center transition-all duration-300 mb-8 sm:mb-10 ${isAr ? "ml-auto" : "mr-auto"} rounded-none`}>
                    <ServiceIcon name={service.icon || "Layers"} className="h-5 w-5" />
                  </div>

                  {/* Title & Description */}
                  <div className={isAr ? "text-right" : "text-left"}>
                    <h3 className="text-xl sm:text-2xl font-black text-black tracking-tight mb-4 group-hover:text-white transition-colors duration-300">
                      {display.title}
                    </h3>
                    <p className="text-sm text-zinc-600 font-normal leading-relaxed mb-8 group-hover:text-zinc-100 transition-colors duration-300">
                      {display.description}
                    </p>
                  </div>

                  {/* Deliverables checklist */}
                  <div className={`border-t border-black group-hover:border-white/25 pt-6 mt-6 ${isAr ? "text-right" : "text-left"} transition-colors duration-300`}>
                    <ul className="space-y-3">
                      {display.bullets.map((bullet, idx) => (
                        <li 
                          key={idx} 
                          className={`text-xs text-zinc-700 font-bold flex items-center gap-2 group-hover:text-zinc-100 transition-colors duration-300 ${isAr ? "flex-row-reverse" : "flex-row"}`}
                        >
                          <span className="h-2 w-2 bg-[#0066FF] group-hover:bg-white rounded-none shrink-0 transition-colors duration-300"></span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Subtle Action Link */}
                <div className={`pt-8 mt-8 border-t border-zinc-100 group-hover:border-white/10 flex ${isAr ? "justify-end flex-row-reverse" : "justify-start"}`}>
                  <a
                    href="#contact"
                    className={`font-mono text-[10px] uppercase font-black text-zinc-500 group-hover:text-white transition-colors flex items-center gap-1 cursor-pointer`}
                  >
                    <span>{t.cta}</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>

              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
