import { Testimonial } from "../types";
import { Quote } from "lucide-react";

interface TestimonialsProps {
  testimonials: Testimonial[];
  currentLang: "en" | "ar";
}

export default function Testimonials({ testimonials, currentLang }: TestimonialsProps) {
  const isAr = currentLang === "ar";

  const t = {
    sectionTitle: isAr ? "أراء الشركاء" : "Client Endorsements",
    title: isAr ? "ماذا يقول الشركاء عنا" : "Validated by High-Growth Founders",
  };

  const translateReview = (testimonial: Testimonial): { review: string; position: string } => {
    if (!isAr) return { review: testimonial.review, position: testimonial.position };

    // Standard Arabic fallbacks for seeded reviews
    if (testimonial.name === "Tariq Al-Sabah") {
      return {
        review: "يعمل استوديو غزال ووركس بأسلوب متميز ومختلف تمامًا عن الوكالات التقليدية. لم يعرضوا علينا مجرد رسومات أو شعارات ملونة، بل قاموا ببناء وتطوير نظام بصري تشغيلي صلب ومتماسك يخدم أهدافنا الإستراتيجية بدقة مذهلة. لاحظ شركاؤنا ومستثمرونا على الفور المعايير الرفيعة التي أصبحت تنضح بها هويتنا وعروضنا.",
        position: "الشريك الإداري"
      };
    }
    if (testimonial.name === "Sarah Chen") {
      return {
        review: "لقد أنجز محمد غزال وفريقه موقعنا الإلكتروني والواجهة الرقمية بقمة الاحتراف والاتقان البصري. من المحاذاة التحريرية الدقيقة للتصميم السويسري إلى الاتساق المطبعي الأنيق والخطوط الفاخرة، يبدو الموقع ويعمل كلوحة حية فائزة بجوائز التصميم العالمية. إنه معيار حقيقي يجسد الدقة والجودة الاستثنائية.",
        position: "نائب رئيس المنتجات"
      };
    }
    return { review: testimonial.review, position: testimonial.position };
  };

  return (
    <section 
      id="testimonials" 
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

        {/* Testimonials Layout Grid */}
        <div id="testimonials_grid" className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {testimonials.map((test) => {
            const display = translateReview(test);
            const initials = test.name.split(" ").map((n) => n[0]).join("").substring(0, 2).toUpperCase();

            return (
              <div
                key={test.id}
                className="bg-[#C8B6FF]/10 border-2 border-black p-8 sm:p-12 hover:bg-[#C8B6FF]/20 transition-all duration-300 flex flex-col justify-between relative rounded-none shadow-none"
              >
                {/* Huge Decorative quote mark */}
                <Quote className={`absolute top-6 text-[#0066FF]/10 h-16 w-16 -z-0 stroke-[1.5] ${isAr ? "left-6" : "right-6"}`} />

                <div className={`relative z-10 ${isAr ? "text-right" : "text-left"}`}>
                  <p className="text-sm sm:text-base text-zinc-900 font-bold leading-relaxed italic mb-8">
                    "{display.review}"
                  </p>
                </div>

                {/* Author Info block */}
                <div className={`relative z-10 flex items-center gap-4 border-t border-black pt-6 mt-6 ${isAr ? "flex-row-reverse text-right" : "flex-row"}`}>
                  {test.photo ? (
                    <img
                      src={test.photo}
                      alt={test.name}
                      className="h-12 w-12 rounded-none object-cover grayscale border border-black"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                    />
                  ) : (
                    <div className="h-12 w-12 rounded-none bg-black text-white font-black text-sm flex items-center justify-center border border-black">
                      {initials}
                    </div>
                  )}

                  <div>
                    <h4 className="text-sm sm:text-base font-black text-black tracking-tight leading-none">
                      {test.name}
                    </h4>
                    <p className="text-[10px] font-mono tracking-wider text-black uppercase mt-1 font-bold">
                      {display.position}, <span className="text-[#0066FF] font-black">{test.company}</span>
                    </p>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
