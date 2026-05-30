import { ArrowUp, Instagram, Linkedin, Bookmark } from "lucide-react";

interface FooterProps {
  data: {
    logoText: string;
    description: string;
    email: string;
    socialLinks: {
      instagram: string;
      linkedin: string;
      behance: string;
    };
    copyright: string;
  };
  currentLang: "en" | "ar";
}

export default function Footer({ data, currentLang }: FooterProps) {
  const isAr = currentLang === "ar";

  const t = {
    backToTop: isAr ? "الرجوع للأعلى" : "Back to top",
    socials: isAr ? "تابعنا على" : "Channels",
    mailLabel: isAr ? "مراسلة الاستوديو" : "Direct Inquiries",
  };

  const displayDescription = isAr && data.description.startsWith("A strategic branding and")
    ? "استوديو هندسة هويات بصرية وأنظمة تصميم متجردة للشركات الناشئة الطموحة والقياديين المؤمنين بقوة التصميم وسلطته الإستراتيجية."
    : data.description;

  return (
    <footer 
      id="footer_sect" 
      className="bg-black text-[#F4F4F5] border-t-2 border-black pt-20 pb-12 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        
        {/* Top Segment layout */}
        <div className={`grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-zinc-800 ${isAr ? "text-right" : "text-left"}`}>
          
          {/* Logo & Manifesto Description */}
          <div className="md:col-span-6 flex flex-col items-start gap-4 justify-between h-full">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className={`group flex items-center gap-2 cursor-pointer ${isAr ? "ml-auto" : "mr-auto"}`}
            >
              <div className="h-8 w-8 bg-[#0066FF] text-white flex items-center justify-center font-black tracking-tighter text-xs rounded-none border-none">
                GW
              </div>
              <div className="flex flex-col text-left">
                <span className="font-sans font-black text-sm tracking-widest text-white">
                  {data.logoText || "GHAZAL WORKS"}
                </span>
                <span className="text-[8px] uppercase tracking-widest text-[#C8B6FF] font-mono font-black">
                  BRANDING OPERATING SYSTEMS
                </span>
              </div>
            </button>

            <p className="text-[#A1A1AA] text-xs sm:text-sm leading-relaxed max-w-sm font-normal mt-4">
              {displayDescription}
            </p>
          </div>

          {/* Social Links channels */}
          <div className="md:col-span-3">
            <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-[#71717A] font-black block mb-4">
              {t.socials}
            </span>
            <div className={`flex flex-col gap-3 font-mono text-[10px] tracking-widest text-[#D4D4D8] uppercase font-bold ${isAr ? "items-start md:items-end" : "items-start"}`}>
              {data.socialLinks.instagram && (
                <a
                  href={data.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C8B6FF] transition-colors flex items-center gap-1.5"
                >
                  <Instagram className="h-3.5 w-3.5" />
                  <span>Instagram</span>
                </a>
              )}
              {data.socialLinks.linkedin && (
                <a
                  href={data.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C8B6FF] transition-colors flex items-center gap-1.5"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  <span>Linkedin</span>
                </a>
              )}
              {data.socialLinks.behance && (
                <a
                  href={data.socialLinks.behance}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C8B6FF] transition-colors flex items-center gap-1.5"
                >
                  <Bookmark className="h-3.5 w-3.5" />
                  <span>Behance</span>
                </a>
              )}
            </div>
          </div>

          {/* Direct Address & email */}
          <div className="md:col-span-3">
            <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-[#71717A] font-black block mb-4">
              {t.mailLabel}
            </span>
            <a
              href={`mailto:${data.email || "mo7amedg7azal@gmail.com"}`}
              className="text-[#F4F4F5] hover:text-[#C8B6FF] transition-all break-all font-mono text-xs font-black leading-relaxed block"
            >
              {data.email || "mo7amedg7azal@gmail.com"}
            </a>
            
            {/* Tiny Location */}
            <span className="font-mono text-[9px] text-[#71717A] font-black block mt-3 uppercase tracking-widest">
              Available Remote & On-Site
            </span>
          </div>

        </div>

        {/* Bottom Credits copyright */}
        <div className={`pt-8 flex flex-col sm:flex-row items-center justify-between gap-6 font-mono text-[9px] tracking-wider text-[#71717A] font-black`}>
          <div>
            <span>{data.copyright || "© 2026 Ghazal Works Studio. All rights reserved."}</span>
          </div>

          {/* Direct Back to elevation button */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer uppercase font-extrabold"
          >
            <span>{t.backToTop}</span>
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>

      </div>
    </footer>
  );
}
