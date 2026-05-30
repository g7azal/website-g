import { useState, useEffect } from "react";
import { Grid, Lock, LogOut, Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface HeaderProps {
  currentLang: "en" | "ar";
  setLang: (lang: "en" | "ar") => void;
  onAdminClick: () => void;
  isAdminLoggedIn: boolean;
  onLogout: () => void;
  onScrollTo: (section: string) => void;
}

export default function Header({
  currentLang,
  setLang,
  onAdminClick,
  isAdminLoggedIn,
  onLogout,
  onScrollTo,
}: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinksEn = [
    { label: "Portfolio", target: "portfolio" },
    { label: "Services", target: "services" },
    { label: "Process", target: "process" },
    { label: "About", target: "about" },
    { label: "Contact", target: "contact" },
  ];

  const navLinksAr = [
    { label: "أعمالنا", target: "portfolio" },
    { label: "الخدمات", target: "services" },
    { label: "منهجية العمل", target: "process" },
    { label: "من نحن", target: "about" },
    { label: "تواصل معنا", target: "contact" },
  ];

  const navLinks = currentLang === "en" ? navLinksEn : navLinksAr;

  return (
    <header
      id="header_main"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 custom-blur-bg border-b border-black py-4"
          : "bg-white border-b border-black py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12 flex items-center justify-between">
        {/* Logo */}
        <button
          id="header_logo_btn"
          onClick={() => {
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="group flex items-center gap-4 cursor-pointer text-left"
        >
          <div className="h-10 w-10 bg-[#0066FF] text-white flex items-center justify-center font-bold tracking-tighter text-lg transition-transform duration-300 group-hover:scale-105 rounded-none">
            GW
          </div>
          <div className="flex flex-col">
            <span className="font-sans font-black text-lg tracking-tighter uppercase text-black leading-none">
              Ghazal Works Studio
            </span>
            <span className="text-[9px] uppercase tracking-[0.25em] text-zinc-400 font-mono mt-1 font-bold">
              Strategic Branding Systems
            </span>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav id="desktop_nav" className="hidden md:flex items-center gap-10 font-bold text-xs tracking-widest uppercase">
          {navLinks.map((link) => (
            <button
              key={link.target}
              onClick={() => onScrollTo(link.target)}
              className="text-black hover:text-[#0066FF] transition-colors duration-200 cursor-pointer relative py-1"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Actions (Language Toggle, Admin, Mobile Toggle) */}
        <div className="flex items-center gap-4">
          {/* Dual Language Toggler */}
          <div className="flex items-center border border-black p-0.5 rounded-none bg-white">
            <button
              onClick={() => setLang("en")}
              className={`px-3 py-1.5 text-[10px] font-mono rounded-none font-black transition-all cursor-pointer ${
                currentLang === "en"
                  ? "bg-black text-white"
                  : "text-zinc-500 hover:text-black"
              }`}
            >
              EN
            </button>
            <div className="w-[1px] h-4 bg-black"></div>
            <button
              onClick={() => setLang("ar")}
              className={`px-3 py-1.5 text-[10px] font-mono rounded-none font-black transition-all cursor-pointer ${
                currentLang === "ar"
                  ? "bg-black text-white"
                  : "text-zinc-500 hover:text-black"
              }`}
            >
              عربي
            </button>
          </div>

          {/* Secure Admin Portal Action */}
          {isAdminLoggedIn ? (
            <button
              onClick={onLogout}
              className="hidden sm:flex items-center gap-2 border border-black hover:bg-black hover:text-white text-black px-5 py-2.5 rounded-none text-[10px] uppercase tracking-widest font-mono font-black transition-colors duration-200"
              title="Logout from Admin Panel"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out</span>
            </button>
          ) : (
            <button
              onClick={onAdminClick}
              className="hidden sm:flex items-center gap-2 border border-black hover:bg-[#0066FF] hover:text-white hover:border-[#0066FF] text-black px-5 py-2.5 rounded-none text-[10px] uppercase tracking-widest font-mono font-black transition-all duration-200"
              title="Super Admin Portal"
            >
              <Lock className="h-3.5 w-3.5" />
              <span>Studio CMS</span>
            </button>
          )}

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-black hover:text-[#0066FF] focus:outline-none"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-black shadow-none px-6 py-8 flex flex-col gap-6"
          >
            <div className="flex flex-col gap-4 font-bold text-xs tracking-widest uppercase">
              {navLinks.map((link) => (
                <button
                  key={link.target}
                  onClick={() => {
                    setIsMenuOpen(false);
                    onScrollTo(link.target);
                  }}
                  className="text-black hover:text-[#0066FF] py-2 text-left border-b border-zinc-100 cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
            </div>

            <div className="flex flex-col gap-3 pt-4 border-t border-black">
              {isAdminLoggedIn ? (
                <button
                  onClick={() => {
                    setIsMenuOpen(false);
                    onLogout();
                  }}
                  className="flex items-center justify-center gap-2 bg-black text-white hover:bg-zinc-800 py-3.5 rounded-none text-xs uppercase tracking-wider font-mono font-bold"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Logout Admin</span>
                </button>
              ) : (
                <button
                  onClick={() => {
                    setIsMenuOpen(false);
                    onAdminClick();
                  }}
                  className="flex items-center justify-center gap-2 border border-black hover:bg-black hover:text-white py-3.5 rounded-none text-xs uppercase tracking-wider font-mono font-bold"
                >
                  <Lock className="h-4 w-4" />
                  <span>CMS Dashboard</span>
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
