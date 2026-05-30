import { useState, useEffect } from "react";
import { api } from "./lib/api";
import { Project, Testimonial, Service, ProcessStep, WebsiteContent } from "./types";
import { Lock, AlertCircle, X, Shield, Eye, EyeOff } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Components
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Process from "./components/Process";
import Portfolio from "./components/Portfolio";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import AdminDashboard from "./components/AdminDashboard";

export default function App() {
  const [lang, setLang] = useState<"en" | "ar">("en");
  
  // Data states
  const [projects, setProjects] = useState<Project[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [processSteps, setProcessSteps] = useState<ProcessStep[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [content, setContent] = useState<WebsiteContent | null>(null);

  // Auth & Admin panels states
  const [adminLoggedIn, setAdminLoggedIn] = useState<boolean>(false);
  const [loginModalOpen, setLoginModalOpen] = useState<boolean>(false);
  const [dashboardOpen, setDashboardOpen] = useState<boolean>(false);

  // Administrative login form credentials
  const [adminForm, setAdminForm] = useState({ email: "", password: "" });
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loginLoading, setLoginLoading] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState<boolean>(false);

  // Initial Boot Data Loading
  useEffect(() => {
    // Increment general visitors count
    api.trackAction("visitor");
    loadAllWebsiteData();
    checkAdminAuthState();
  }, []);

  const loadAllWebsiteData = async () => {
    try {
      const [resContent, resProjects, resServices, resProcess, resTestimonials] = await Promise.all([
        api.getContent(),
        api.getProjects(),
        api.getServices(),
        api.getProcess(),
        api.getTestimonials(),
      ]);

      setContent(resContent);
      setProjects(resProjects);
      setServices(resServices);
      setProcessSteps(resProcess);
      setTestimonials(resTestimonials);
    } catch (err) {
      console.error("Failed to boot applet database elements", err);
    }
  };

  const checkAdminAuthState = async () => {
    try {
      const auth = await api.checkSession();
      if (auth.authenticated) {
        setAdminLoggedIn(true);
      }
    } catch {}
  };

  const handleAdminLogin = async (e: any) => {
    e.preventDefault();
    setLoginError(null);
    setLoginLoading(true);

    try {
      const res = await api.login({
        email: adminForm.email,
        password: adminForm.password,
      });

      if (res.success) {
        setAdminLoggedIn(true);
        setLoginModalOpen(false);
        setDashboardOpen(true); // Auto-open beautiful dashboard on logging in!
        setAdminForm({ email: "", password: "" });
      } else {
        setLoginError("Invalid combination of administrator credentials.");
      }
    } catch (err: any) {
      setLoginError(err.message || "Invalid combination of administrator credentials.");
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = async () => {
    await api.logout();
    setAdminLoggedIn(false);
    setDashboardOpen(false);
  };

  // Smooth scroll helper
  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -80; // height offset of sticky header main
      const yPosition = el.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: yPosition, behavior: "smooth" });
    }
  };

  // Handle SEO Meta Injection at Runtime client-side
  useEffect(() => {
    if (!content) return;
    // Set dynamic page title
    const tLabel = lang === "ar" ? "استوديو غزال ووركس | أنظمة تصميم إستراتيجية" : "Ghazal Works Studio | Strategic Branding Systems";
    document.title = tLabel;
  }, [lang, content]);

  if (!content) {
    // Premium Swiss Minimalist Splash Loading Screen
    return (
      <div className="min-h-screen bg-white text-black flex items-center justify-center font-sans">
        <div className="text-center space-y-4">
          <div className="h-10 w-10 bg-black text-white font-bold flex items-center justify-center mx-auto text-sm animate-spin select-none">
            GW
          </div>
          <span className="font-mono text-[9px] tracking-[0.3em] uppercase text-zinc-400 font-bold block">
            Ghazal Works Operating System Booting...
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-white text-black ${lang === "ar" ? "font-arabic" : "font-sans"}`} style={{ direction: lang === "ar" ? "rtl" : "ltr" }}>
      
      {/* Header element */}
      <Header
        currentLang={lang}
        setLang={setLang}
        onAdminClick={() => {
          if (adminLoggedIn) {
            setDashboardOpen(true);
          } else {
            setLoginModalOpen(true);
          }
        }}
        isAdminLoggedIn={adminLoggedIn}
        onLogout={handleLogout}
        onScrollTo={handleScrollToSection}
      />

      {/* Hero Section */}
      <Hero
        headline={content.hero.headline}
        subheadline={content.hero.subheadline}
        currentLang={lang}
        onScrollTo={handleScrollToSection}
      />

      {/* Selected Portfolio Gallery Section */}
      <div id="portfolio_wrapper">
        <Portfolio projects={projects} currentLang={lang} />
      </div>

      {/* Services Capability module Section */}
      <div id="services_wrapper">
        <Services services={services} currentLang={lang} />
      </div>

      {/* Process Milestones Roadmap timeline */}
      <div id="process_wrapper">
        <Process steps={processSteps} currentLang={lang} />
      </div>

      {/* About Biography pillars */}
      <div id="about_wrapper">
        <About data={content.about} currentLang={lang} />
      </div>

      {/* Testimonials Endorsements */}
      <div id="testimonials_wrapper">
        <Testimonials testimonials={testimonials} currentLang={lang} />
      </div>

      {/* Contact Project Brief form Section */}
      <div id="contact_wrapper">
        <Contact currentLang={lang} />
      </div>

      {/* Footer Branding Signature block */}
      <Footer data={content.footer} currentLang={lang} />


      {/* ADMIN SECURE LOGIN POPUP MODAL OVERLAY */}
      <AnimatePresence>
        {loginModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 p-4 flex items-center justify-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="bg-white border border-zinc-100 p-8 sm:p-10 max-w-md w-full relative group rounded-sm text-black"
            >
              {/* Close Button tag */}
              <button
                onClick={() => setLoginModalOpen(false)}
                className="absolute top-6 right-6 text-zinc-400 hover:text-black cursor-pointer bg-transparent focus:outline-none"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="text-center mb-8">
                <div className="h-12 w-12 bg-black text-white font-extrabold flex items-center justify-center mx-auto text-base select-none mb-4 shadow">
                  MG
                </div>
                <h3 className="text-lg font-black tracking-widest uppercase font-mono text-black">
                  CMS ADMINISTRATIVE ACCESS
                </h3>
                <p className="text-[10px] text-zinc-400 tracking-wider font-mono uppercase mt-1">
                  Secure Super Admin Credentials Required
                </p>
              </div>

              {/* Login error banners */}
              {loginError && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 text-xs rounded-sm flex items-center gap-2">
                  <AlertCircle className="h-4.5 w-4.5 shrink-0 stroke-[2.5]" />
                  <span>{loginError}</span>
                </div>
              )}

              {/* Form entries */}
              <form onSubmit={handleAdminLogin} className="space-y-5">
                <div>
                  <label className="block text-[9px] font-mono tracking-widest text-[#71717A] uppercase font-black mb-1.5">
                    Admin Primary Email
                  </label>
                  <input
                    type="email"
                    required
                    value={adminForm.email}
                    onChange={(e) => setAdminForm({ ...adminForm, email: e.target.value })}
                    className="w-full bg-white border border-zinc-200 focus:border-black rounded-sm px-4 py-3 text-sm text-black placeholder-zinc-300 outline-none transition-colors"
                    placeholder="mo7amedg7azal@gmail.com"
                  />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="block text-[9px] font-mono tracking-widest text-[#71717A] uppercase font-black">
                      Super Admin Code
                    </label>
                    <span className="text-[8px] font-mono text-zinc-300 font-bold">Hint: ghazal2026</span>
                  </div>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      required
                      value={adminForm.password}
                      onChange={(e) => setAdminForm({ ...adminForm, password: e.target.value })}
                      className="w-full bg-white border border-zinc-200 focus:border-black rounded-sm pl-4 pr-10 py-3 text-sm text-black placeholder-zinc-300 outline-none transition-colors"
                      placeholder="••••••••"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute top-1/2 right-3 -translate-y-1/2 text-zinc-400 hover:text-black cursor-pointer bg-transparent focus:outline-none"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={loginLoading}
                    className="w-full bg-black hover:bg-zinc-800 text-white font-mono text-xs uppercase tracking-widest font-black py-4 transition-all flex items-center justify-center gap-1 cursor-pointer disabled:bg-zinc-600 shadow"
                  >
                    <Lock className="h-3.5 w-3.5 mr-1" />
                    <span>{loginLoading ? "Authorizing Access Token..." : "UNLOCK CABINET"}</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>


      {/* FULL CMS SUPER ADMIN DASHBOARD VIEW PANEL */}
      <AnimatePresence>
        {dashboardOpen && adminLoggedIn && (
          <AdminDashboard
            onClose={() => setDashboardOpen(false)}
            onRefreshData={loadAllWebsiteData}
            projects={projects}
            services={services}
            processSteps={processSteps}
            testimonials={testimonials}
            websiteContent={content}
          />
        )}
      </AnimatePresence>

    </div>
  );
}
