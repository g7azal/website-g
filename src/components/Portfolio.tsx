import { useState, useEffect } from "react";
import { Project } from "../types";
import { api } from "../lib/api";
import { ArrowUpRight, ChevronLeft, ChevronRight, X, ExternalLink, Calendar, Compass, Layers } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface PortfolioProps {
  projects: Project[];
  currentLang: "en" | "ar";
}

export default function Portfolio({ projects, currentLang }: PortfolioProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState<number>(0);
  const isAr = currentLang === "ar";

  const categories = [
    { label: isAr ? "الكل" : "All", value: "All" },
    { label: isAr ? "الهويات البصرية" : "Branding", value: "Branding" },
    { label: isAr ? "الشعارات" : "Logos", value: "Logos" },
    { label: isAr ? "صناعة المحتوى" : "Social Media", value: "Social Media" },
    { label: isAr ? "المواقع الإلكترونية" : "Websites", value: "Websites" },
    { label: isAr ? "الهوية الشخصية" : "Personal Brands", value: "Personal Brands" },
  ];

  const t = {
    sectionTitle: isAr ? "أرشيف الأعمال" : "Selected Commissions",
    title: isAr ? "أنظمة بصرية قادت الأسواق" : "Designed to Command Authority",
    client: isAr ? "العميل" : "Client",
    date: isAr ? "التاريخ" : "Date",
    deliverables: isAr ? "مخرجات المشروع" : "Deliverables & Artifacts",
    links: isAr ? "روابط العمل" : "Case Presentation",
    visitSite: isAr ? "زيارة الموقع" : "Launch Project",
    behance: isAr ? "عرض دراسة الحالة على بيهانس" : "View Case on Behance",
    close: isAr ? "إغلاق" : "Close",
    prev: isAr ? "السابق" : "Previous",
    next: isAr ? "التالي" : "Next",
    featured: isAr ? "أعمال مميزة" : "FEATURED CASE",
    backToGallery: isAr ? "الرجوع للمعرض" : "Back to Gallery",
  };

  // Track portfolio view on open
  const handleOpenProject = (project: Project) => {
    setActiveProject(project);
    setActiveGalleryIndex(0);
    // Track stats
    api.trackAction("portfolio_view", project.id);
  };

  // Filter project lists
  const filteredProjects = projects.filter((project) => {
    if (selectedCategory === "All") return true;
    return project.category.toLowerCase() === selectedCategory.toLowerCase();
  });

  // Sort projects: Featured first, then order sequence
  const sortedProjects = [...filteredProjects].sort((a, b) => {
    if (a.featured && !b.featured) return -1;
    if (!a.featured && b.featured) return 1;
    return (a.order || 0) - (b.order || 0);
  });

  const getTranslateData = (proj: Project) => {
    if (!isAr) return { title: proj.title, description: proj.description, deliverables: proj.deliverables, clientName: proj.clientName };

    // Arabic fallbacks for default projects
    if (proj.title === "Aether Capital") {
      return {
        title: "إيثر كابيتال استثمار",
        description: "تصميم متكامل للهوية البصرية وأنظمة عروض التقديم الفاخرة لشركة رأس مال استثماري تدير أكثر من ١٥٠ مليون دولار. مستوحى من الدقة البصرية السويسرية الصارمة للتفاعل مع كبار المدراء والمستشارين.",
        deliverables: ["أنظمة الهوية البصرية الصارمة", "تصميم كتيب معايير العلامة", "نماذج مستندات التمويل والمؤشرات", "تصميم موقع الويب المؤسسي"],
        clientName: "مجموعة إيثر فينتشرز"
      };
    }
    if (proj.title === "Chronos AI") {
      return {
        title: "كرونوس للذكاء الاصطناعي",
        description: "موقع تفاعلي حديث ونظام تصميم هندسي متقدم ومجرد يمثل نماذج لذكاء السلاسل الزمنية المتطورة. قمنا بهندسة النماذج والتنقل للاحتفال بقيمة المساحات السلبية ونقاوة الرؤية المطبعية.",
        deliverables: ["موقع ويب تفاعلي سريع", "أصول رسومية هندسية متطورة", "تبويب الخطوط والقياسات", "مكتبة رموز التصميم الكاملة"],
        clientName: "شركة كرونوس لعلوم الحاسب"
      };
    }
    if (proj.title === "Nora Al-Mansoori") {
      return {
        title: "نورا المنصوري",
        description: "بناء الهوية الشخصية ومخطط المحتوى الرقمي الموجه للتواصل المهني الرفيع للأستاذة نورا المنصوري، شريكة إعادة هيكلة المؤسسات في دبي وتقديم الاستشارات الفاخرة.",
        deliverables: ["دليل سمات الهوية الشخصية", "بطاقات وقرطاسية طباعة حرارية فاخرة", "بناء قوالب النشرات الدورية المنسقة", "هندسة واجهة النشر الرقمي"],
        clientName: "المكتب الاستشاري للمستشارة نورا"
      };
    }

    return { title: proj.title, description: proj.description, deliverables: proj.deliverables, clientName: proj.clientName };
  };

  return (
    <section 
      id="portfolio" 
      className="py-24 sm:py-32 bg-white border-b border-black relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        
        {/* Section Header */}
        <div id="portfolio_header" className={`mb-12 md:mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-8 ${isAr ? "text-right flex-row-reverse" : "text-left"}`}>
          <div>
            <span className="font-mono text-[10px] tracking-[0.25em] text-[#0066FF] font-black uppercase block mb-3">
              {t.sectionTitle}
            </span>
            <h2 className="text-3xl sm:text-5xl font-sans font-black tracking-tight text-black max-w-xl">
              {t.title}
            </h2>
          </div>

          {/* Category Filter Pills (Scrollable on small mobile) */}
          <div className="flex flex-wrap gap-2 overflow-x-auto pb-2 -mx-6 px-6 sm:mx-0 sm:px-0 scrollbar-none justify-start md:justify-end">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setSelectedCategory(cat.value)}
                className={`py-2.5 px-5 text-[10px] uppercase font-mono font-black tracking-wider rounded-none transition-all duration-200 cursor-pointer border ${
                  selectedCategory === cat.value
                    ? "bg-[#0066FF] text-white border-black"
                    : "bg-white text-zinc-600 border-black hover:bg-black hover:text-white"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Premium Grid Layout */}
        <div id="portfolio_grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {sortedProjects.map((project) => {
              const display = getTranslateData(project);
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                  key={project.id}
                  id={`project_tile_${project.id}`}
                  onClick={() => handleOpenProject(project)}
                  className="group cursor-pointer border-2 border-black p-5 bg-white hover:bg-zinc-50 transition-all duration-300 relative flex flex-col justify-between rounded-none"
                >
                  {/* Photo Container */}
                  <div className="aspect-[4/3] bg-zinc-50 overflow-hidden relative mb-6 border border-black">
                    <img
                      src={project.coverImage || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80"}
                      alt={project.title}
                      className="h-full w-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                    />
                    
                    {/* Featured / Category tag */}
                    <div className={`absolute top-4 ${isAr ? "right-4" : "left-4"} flex items-center gap-2`}>
                      {project.featured && (
                        <span className="bg-black text-white text-[8px] tracking-[0.15em] font-mono font-black py-1.5 px-3 rounded-none">
                          {t.featured}
                        </span>
                      )}
                      <span className="bg-white border border-black text-[8px] text-black tracking-[0.15em] font-mono font-black py-1.5 px-3 uppercase rounded-none">
                        {project.category}
                      </span>
                    </div>

                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300"></div>
                  </div>

                  {/* Info Header */}
                  <div className={`flex items-start justify-between gap-4 ${isAr ? "flex-row-reverse text-right" : "text-left"}`}>
                    <div>
                      <span className="font-mono text-[9px] text-[#0066FF] font-black tracking-wider uppercase">
                        {display.clientName}
                      </span>
                      <h3 className="text-xl font-black text-black tracking-tight mt-1 group-hover:text-[#0066FF] transition-colors duration-200">
                        {display.title}
                      </h3>
                    </div>
                    <div className="h-8 w-8 rounded-none border border-black text-black group-hover:bg-[#0066FF] group-hover:text-white group-hover:border-black flex items-center justify-center shrink-0 transition-all duration-300">
                      <ArrowUpRight className="h-4 w-4" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Empty status */}
        {sortedProjects.length === 0 && (
          <div className="text-center py-20 border-2 border-black rounded-none bg-zinc-50">
            <Compass className="h-8 w-8 text-[#0066FF] mx-auto mb-4 animate-spin-none" />
            <h3 className="text-sm font-black text-black uppercase tracking-wider">No Projects Found</h3>
            <p className="text-xs text-zinc-500 mt-1">Check back later or change filters</p>
          </div>
        )}
      </div>

      {/* Case Study Details Modal Overlay */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 overflow-y-auto px-4 py-8 sm:p-10 flex justify-center items-start"
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              transition={{ delay: 0.1, duration: 0.3 }}
              className="bg-white text-black max-w-5xl w-full border-2 border-black rounded-none shadow-none relative overflow-hidden my-auto"
            >
              {/* Top Banner Control Header */}
              <div className="bg-[#C8B6FF]/30 border-b-2 border-black py-4 px-6 sm:px-8 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-none bg-[#0066FF]"></span>
                  <span className="text-[10px] font-mono tracking-widest text-black uppercase font-black">
                    SYSTEM CASE OVERVIEW // {activeProject.category}
                  </span>
                </div>
                <button
                  onClick={() => setActiveProject(null)}
                  className="p-1 border border-black hover:bg-black hover:text-white text-black rounded-none focus:outline-none cursor-pointer duration-200"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Grid content */}
              <div className="p-6 sm:p-8 lg:p-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                  
                  {/* Left Column info details */}
                  <div className={`lg:col-span-4 flex flex-col gap-8 ${isAr ? "text-right lg:order-2" : "text-left"}`}>
                    <div>
                      <span className="text-[10px] font-mono tracking-widest text-[#0066FF] uppercase font-black">
                        {t.client}
                      </span>
                      <h4 className="text-lg font-black text-black mt-1">
                        {getTranslateData(activeProject).clientName}
                      </h4>
                    </div>

                    <div>
                      <span className="text-[10px] font-mono tracking-widest text-[#0066FF] uppercase font-black">
                        {t.date}
                      </span>
                      <div className="flex items-center gap-1.5 text-zinc-900 text-sm mt-1 font-bold">
                        <Calendar className="h-3.5 w-3.5 text-black" />
                        <span>{activeProject.projectDate}</span>
                      </div>
                    </div>

                    <div>
                      <span className="text-[10px] font-mono tracking-widest text-[#0066FF] uppercase font-black">
                        CATEGORY
                      </span>
                      <span className="inline-block mt-2 bg-[#C8B6FF]/20 text-black font-black text-[10px] uppercase font-mono px-3 py-1 border border-black/10 rounded-none">
                        {activeProject.category}
                      </span>
                    </div>

                    {/* Deliverables list */}
                    <div className="pt-6 border-t border-black">
                      <span className="text-[10px] font-mono tracking-widest text-[#0066FF] uppercase font-black block mb-4">
                        {t.deliverables}
                      </span>
                      <ul className="space-y-2.5">
                        {getTranslateData(activeProject).deliverables.map((item, idx) => (
                          <li key={idx} className="text-xs text-zinc-800 font-bold flex items-center gap-2">
                            <span className="h-1.5 w-1.5 bg-[#0066FF] shrink-0"></span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* External presentation links */}
                    {(activeProject.behanceLink || (activeProject.externalLinks && activeProject.externalLinks.length > 0)) && (
                      <div className="pt-6 border-t border-black flex flex-col gap-3">
                        <span className="text-[10px] font-mono tracking-widest text-[#0066FF] uppercase font-black">
                          {t.links}
                        </span>
                        {activeProject.behanceLink && (
                          <a
                            href={activeProject.behanceLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-[#0066FF] text-white hover:bg-black text-[10px] uppercase font-mono tracking-wider px-4 py-3 border border-black flex items-center justify-between text-center font-bold rounded-none transition-colors"
                          >
                            <span>{t.behance}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                        {activeProject.externalLinks && activeProject.externalLinks.map((link, idx) => (
                          <a
                            key={idx}
                            href={link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="border border-black hover:bg-zinc-100 text-black text-[10px] uppercase font-mono tracking-wider px-4 py-3 flex items-center justify-between text-center font-bold rounded-none transition-colors"
                          >
                            <span>{t.visitSite}</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Right Column Project description & Slider images gallery */}
                  <div className={`lg:col-span-8 flex flex-col gap-6 ${isAr ? "text-right lg:order-1" : "text-left"}`}>
                    <h3 className="text-3xl sm:text-4xl font-sans font-black tracking-tight text-black leading-none">
                      {getTranslateData(activeProject).title}
                    </h3>
                    <p className="text-sm sm:text-base text-zinc-700 leading-relaxed max-w-2xl font-normal">
                      {getTranslateData(activeProject).description}
                    </p>

                    {/* Media Slider Showcase */}
                    <div className="mt-4 border-2 border-black p-1 bg-zinc-50 rounded-none">
                      <div className="aspect-[16/10] bg-white overflow-hidden relative border border-zinc-200">
                        {/* Display Active Photo */}
                        <img
                          src={
                            activeProject.galleryImages && activeProject.galleryImages.length > 0
                              ? activeProject.galleryImages[activeGalleryIndex]
                              : activeProject.coverImage
                          }
                          alt={`${activeProject.title} detail`}
                          className="w-full h-full object-cover transition-opacity duration-300"
                          referrerPolicy="no-referrer"
                        />

                        {/* Navigation Arrows for slide view */}
                        {activeProject.galleryImages && activeProject.galleryImages.length > 1 && (
                          <div className="absolute inset-x-4 bottom-4 flex justify-between items-center pointer-events-none">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setActiveGalleryIndex((prev) =>
                                  prev === 0 ? activeProject.galleryImages.length - 1 : prev - 1
                                );
                              }}
                              className="h-9 w-9 rounded-none border border-black bg-white/95 text-black flex items-center justify-center hover:bg-[#0066FF] hover:text-white transition-all shadow-none pointer-events-auto cursor-pointer"
                              title={t.prev}
                            >
                              <ChevronLeft className="h-5 w-5" />
                            </button>
                            
                            {/* Dot paging tags */}
                            <span className="bg-black text-white font-mono text-[9px] px-3.5 py-1.5 rounded-none shadow-none pointer-events-auto font-bold tracking-wider">
                              {activeGalleryIndex + 1} / {activeProject.galleryImages.length}
                            </span>

                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setActiveGalleryIndex((prev) =>
                                  prev === activeProject.galleryImages.length - 1 ? 0 : prev + 1
                                );
                              }}
                              className="h-9 w-9 rounded-none border border-black bg-white/95 text-black flex items-center justify-center hover:bg-[#0066FF] hover:text-white transition-all shadow-none pointer-events-auto cursor-pointer"
                              title={t.next}
                            >
                              <ChevronRight className="h-5 w-5" />
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Small visual dot navigators below slider */}
                      {activeProject.galleryImages && activeProject.galleryImages.length > 1 && (
                        <div className="flex gap-2 justify-center py-2.5 bg-zinc-50 border-t border-black overflow-x-auto">
                          {activeProject.galleryImages.map((img, idx) => (
                            <button
                              key={idx}
                              onClick={() => setActiveGalleryIndex(idx)}
                              className={`h-2 transition-all cursor-pointer rounded-none ${
                                activeGalleryIndex === idx ? "bg-[#0066FF] w-6" : "bg-zinc-300 hover:bg-zinc-400 w-2"
                              }`}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                </div>
              </div>

              {/* Close panel trigger */}
              <div className="bg-zinc-50 border-t border-black py-4 px-6 flex justify-end gap-3">
                <button
                  onClick={() => setActiveProject(null)}
                  className="bg-black hover:bg-[#0066FF] text-white font-mono text-[10px] uppercase tracking-widest pl-10 pr-10 pt-4 pb-4 font-bold text-center cursor-pointer rounded-none transition-colors duration-200 border border-black"
                >
                  {t.backToGallery}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
