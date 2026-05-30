import { useState } from "react";
import { api } from "../lib/api";
import { Send, CheckCircle, AlertCircle, Sparkles } from "lucide-react";

interface ContactProps {
  currentLang: "en" | "ar";
}

export default function Contact({ currentLang }: ContactProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "Branding System",
    budgetRange: "$10k - $20k",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const isAr = currentLang === "ar";

  const projectTypes = [
    { label: isAr ? "نظام هوية بصرية كامل" : "Full Branding System", value: "Branding System" },
    { label: isAr ? "إستراتيجية وموقع فخم" : "Strategy & Premium Web", value: "Strategy & Web" },
    { label: isAr ? "تصميم شعار ومطبوعات" : "Logo & Stationery Design", value: "Logo & Prints" },
    { label: isAr ? "هوية بصرية شخصية" : "Personal Brand Architecture", value: "Personal Brand" },
    { label: isAr ? "استشارة مظهرية إستراتيجية" : "Strategic Design Consulting", value: "Design Consulting" },
  ];

  const budgetRanges = [
    { label: isAr ? "أقل من ٥,٠٠٠ $" : "Under $5,000", value: "< $5k" },
    { label: isAr ? "٥,٠٠٠ $ - ١٠,٠٠٠ $" : "$5,000 - $10,000", value: "$5k - $10k" },
    { label: isAr ? "١٠,٠٠٠ $ - ٢٥,٠٠٠ $" : "$10,000 - $25,000", value: "$10k - $25k" },
    { label: isAr ? "أكثر من ٢٥,٠٠٠ $" : "Over $25,000", value: "> $25k" },
  ];

  const t = {
    sectionTitle: isAr ? "طلب استشارة" : "Engagement Gateway",
    title: isAr ? "لنبدأ الحوار الإستراتيجي" : "Initiate a Brand Audit",
    subtitle: isAr
      ? "املأ هذا النموذج بالتفاصيل المطلوبة لبدء صياغة الوجود البصري لشركتك. سنرد عليك في غضون ٢٤ ساعة بتقرير أولي مجاني لعلامتك."
      : "Complete this secure brief to schedule a custom brand positioning audit. Our team reviews every application within 24 hours.",
    lblName: isAr ? "الاسم الكريم" : "Your Name",
    lblEmail: isAr ? "البريد الإلكتروني" : "Email Address",
    lblPhone: isAr ? "رقم الهاتف" : "Phone Number",
    lblType: isAr ? "نوع المشروع المطلوب" : "Project Objective",
    lblBudget: isAr ? "ميزانية الاستثمار المحددة" : "Specified Budget Range",
    lblMessage: isAr ? "تفاصيل إضافية ورؤية المشروع" : "Project Vision & Notes",
    placeholderMessage: isAr 
      ? "أطلعنا على طموح مشروعك، والوضع الحالي لعلامتك التجارية..." 
      : "Share your business goals, deadlines, current website link, or critical frustrations...",
    btnSubmit: isAr ? "طلب جلسة التدقيق مجانًا" : "Submit Brief for Audit",
    btnSending: isAr ? "جاري الإرسال والتأمين..." : "Securing Submission...",
    successTitle: isAr ? "تم إرسال موجز مشروعك بنجاح!" : "Brief Transmitted Securely",
    successDesc: isAr
      ? "شكراً لتواصلك مع استوديو غزال ووركس. سنرسل إليك دعوة لحجز موعد على بريدك الإلكتروني خلال ساعة، مع تقرير تحليل أولي لعلامتكم البصرية."
      : "Thank you for reaching out to Ghazal Works. A calendar invite has been generated and dispatched to your email along with an initial strategic brief.",
    errorTitle: isAr ? "فشل الإرسال" : "Transmission Error",
    errorDesc: isAr
      ? "حدثت مشكلة أثناء إرسال البيانات. الرجاء التحقق من المدخلات والمحاولة مرة أخرى."
      : "We failed to connect with our database server. Please check your network and retry.",
    btnBack: isAr ? "إرسال رسالة أخرى" : "Submit Another Brief",
  };

  const handleInputChange = (e: any) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    setLoading(true);
    setStatus("idle");

    try {
      const res = await api.submitMessage({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        projectType: formData.projectType,
        budgetRange: formData.budgetRange,
        message: formData.message,
      });

      if (res.success) {
        setStatus("success");
        setFormData({
          name: "",
          email: "",
          phone: "",
          projectType: "Branding System",
          budgetRange: "$10k - $20k",
          message: "",
        });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section 
      id="contact" 
      className="py-24 sm:py-32 bg-white border-b border-black relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          
          {/* Form Brief Description info */}
          <div className={`lg:col-span-4 flex flex-col justify-between gap-8 ${isAr ? "text-right lg:order-2" : "text-left"}`}>
            <div>
              <span className="font-mono text-[10px] tracking-[0.25em] text-[#0066FF] font-black uppercase block mb-3">
                {t.sectionTitle}
              </span>
              <h2 className="text-3xl sm:text-5xl font-sans font-black tracking-tight text-black mb-6">
                {t.title}
              </h2>
              <p className="text-zinc-700 text-sm sm:text-base leading-relaxed mb-8">
                {t.subtitle}
              </p>
            </div>

            {/* Quick Support Guidelines Card */}
            <div className="hidden lg:block bg-white border-2 border-black p-6 rounded-none">
              <div className={`flex items-center gap-2 mb-3 ${isAr ? "flex-row-reverse" : "flex-row"}`}>
                <Sparkles className="h-4 w-4 text-[#0066FF] shrink-0" />
                <span className="text-[10px] font-mono tracking-wider font-black text-black">
                  {isAr ? "قناة الدعم الفوري المستمر" : "DIRECT CHANNEL ENVELOPE"}
                </span>
              </div>
              <p className="text-xs text-zinc-650 leading-relaxed mb-4">
                {isAr 
                  ? "لطلبات المشاريع المستعجلة واستفسارات الشركات المباشرة، راسلنا عبر البريد الرسمي للمؤسس:"
                  : "For corporate proposals or sensitive executive communication, kindly write to our primary inbox directly:"}
              </p>
              <a 
                href="mailto:mo7amedg7azal@gmail.com" 
                className="font-mono text-xs font-black text-black hover:text-[#0066FF] transition-colors break-all block"
              >
                mo7amedg7azal@gmail.com
              </a>
            </div>
          </div>

          {/* Form and Success Interfaces */}
          <div className="lg:col-span-8">
            <div className="bg-white border-2 border-black p-8 sm:p-12 shadow-none rounded-none">
              {status === "success" ? (
                /* Success Layout and confirmation details */
                <div className={`text-center py-6 flex flex-col items-center ${isAr ? "text-right" : ""}`}>
                  <CheckCircle className="h-14 w-14 text-[#0066FF] stroke-[2] mb-6" />
                  <h3 className="text-2xl font-black text-black tracking-tight mb-3">
                    {t.successTitle}
                  </h3>
                  <p className="text-sm text-zinc-700 leading-relaxed max-w-lg mb-8 text-center mx-auto">
                    {t.successDesc}
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="bg-black hover:bg-[#0066FF] text-white border border-black font-mono text-[10px] uppercase tracking-widest px-8 py-4 font-black cursor-pointer rounded-none"
                  >
                    {t.btnBack}
                  </button>
                </div>
              ) : (
                /* Main interactive form layout */
                <form id="consult_brief_form" onSubmit={handleSubmit} className="space-y-6">
                  {status === "error" && (
                    <div className="p-4 bg-red-50 border-2 border-red-500 text-red-700 text-xs rounded-none flex items-center gap-3">
                      <AlertCircle className="h-5 w-5 stroke-[2] shrink-0" />
                      <div>
                        <strong className="block font-bold">{t.errorTitle}</strong>
                        <span>{t.errorDesc}</span>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Name */}
                    <div className={isAr ? "text-right" : "text-left"}>
                      <label className="block text-[10px] font-mono tracking-wider font-black text-black uppercase mb-2">
                        {t.lblName} <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full bg-white border-2 border-black focus:border-[#0066FF] focus:bg-[#C8B6FF]/10 text-black font-bold rounded-none px-4 py-3 text-sm placeholder-zinc-400 outline-none transition-all duration-205"
                        placeholder="Mohamed Ghazal"
                      />
                    </div>

                    {/* Email */}
                    <div className={isAr ? "text-right" : "text-left"}>
                      <label className="block text-[10px] font-mono tracking-wider font-black text-black uppercase mb-2">
                        {t.lblEmail} <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full bg-white border-2 border-black focus:border-[#0066FF] focus:bg-[#C8B6FF]/10 text-black font-bold rounded-none px-4 py-3 text-sm placeholder-zinc-400 outline-none transition-all duration-205"
                        placeholder="founder@company.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Phone */}
                    <div className={isAr ? "text-right" : "text-left"}>
                      <label className="block text-[10px] font-mono tracking-wider font-black text-black uppercase mb-2">
                        {t.lblPhone}
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full bg-white border-2 border-black focus:border-[#0066FF] focus:bg-[#C8B6FF]/10 text-black font-bold rounded-none px-4 py-3 text-sm placeholder-zinc-400 outline-none transition-all duration-205"
                        placeholder="+971 50 123 4567"
                      />
                    </div>

                    {/* Project Objective */}
                    <div className={isAr ? "text-right" : "text-left"}>
                      <label className="block text-[10px] font-mono tracking-wider font-black text-black uppercase mb-2">
                        {t.lblType}
                      </label>
                      <select
                        name="projectType"
                        value={formData.projectType}
                        onChange={handleInputChange}
                        className="w-full bg-white border-2 border-black focus:border-[#0066FF] focus:bg-[#C8B6FF]/10 text-black font-bold outline-none rounded-none px-4 py-3 text-sm transition-all duration-205 cursor-pointer"
                      >
                        {projectTypes.map((item) => (
                          <option key={item.value} value={item.value}>
                            {item.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Specified Budget Range */}
                  <div className={isAr ? "text-right" : "text-left"}>
                    <label className="block text-[10px] font-mono tracking-wider font-black text-black uppercase mb-2">
                      {t.lblBudget}
                    </label>
                    <select
                      name="budgetRange"
                      value={formData.budgetRange}
                      onChange={handleInputChange}
                      className="w-full bg-white border-2 border-black focus:border-[#0066FF] focus:bg-[#C8B6FF]/10 text-black font-bold outline-none rounded-none px-4 py-3 text-sm transition-all duration-205 cursor-pointer"
                    >
                      {budgetRanges.map((item) => (
                        <option key={item.value} value={item.value}>
                          {item.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Project Vision notes */}
                  <div className={isAr ? "text-right" : "text-left"}>
                    <label className="block text-[10px] font-mono tracking-wider font-black text-black uppercase mb-2">
                      {t.lblMessage}
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={5}
                      className="w-full bg-white border-2 border-black focus:border-[#0066FF] focus:bg-[#C8B6FF]/10 text-black font-bold outline-none rounded-none px-4 py-3 text-sm placeholder-zinc-400 transition-all duration-250 resize-none"
                      placeholder={t.placeholderMessage}
                    />
                  </div>

                  {/* Submit buttons */}
                  <div className={`pt-4 flex ${isAr ? "justify-start flex-row-reverse" : "justify-start"}`}>
                    <button
                      type="submit"
                      disabled={loading}
                      className="group bg-black hover:bg-[#0066FF] text-white disabled:bg-zinc-450 font-mono text-[11px] uppercase tracking-widest px-10 py-5 flex items-center justify-center gap-2 font-black cursor-pointer border border-black hover:border-black transition-all duration-300 w-full sm:w-auto rounded-none"
                    >
                      {loading ? (
                        <span>{t.btnSending}</span>
                      ) : (
                        <>
                          <span>{t.btnSubmit}</span>
                          <Send className="h-3.5 w-3.5" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
