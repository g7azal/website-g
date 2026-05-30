import React, { useState, useEffect, useRef, ChangeEvent } from "react";
import { api } from "../lib/api";
import { Project, Testimonial, Service, ProcessStep, ContactMessage, WebsiteContent, SEOConfig, AnalyticsStats } from "../types";
import {
  Activity, Settings, Layers, Calendar, MessageSquare, Image, Shield, Save, CheckCircle2,
  Trash2, Plus, Edit3, Lock, Check, X, RefreshCw, Eye, EyeOff, LayoutTemplate, Sliders, ChevronDown
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface AdminDashboardProps {
  onClose: () => void;
  onRefreshData: () => void;
  projects: Project[];
  services: Service[];
  processSteps: ProcessStep[];
  testimonials: Testimonial[];
  websiteContent: WebsiteContent;
}

export default function AdminDashboard({
  onClose,
  onRefreshData,
  projects,
  services,
  processSteps,
  testimonials,
  websiteContent,
}: AdminDashboardProps) {
  // Tabs: analytics, content, services, process, portfolio, media, marketing, messages
  const [activeTab, setActiveTab] = useState<string>("analytics");
  const [analytics, setAnalytics] = useState<AnalyticsStats | null>(null);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [media, setMedia] = useState<Array<{ name: string; url: string; size: number; createdAt: string }>>([]);

  // CMS States (Copy states)
  const [cmsHero, setCmsHero] = useState(websiteContent.hero);
  const [cmsAbout, setCmsAbout] = useState(websiteContent.about);
  const [cmsFooter, setCmsFooter] = useState(websiteContent.footer);

  // SEO config state
  const [seoConfig, setSeoConfig] = useState<Record<string, SEOConfig>>({
    home: { metaTitle: "", metaDescription: "", openGraphImage: "", keywords: "" },
    portfolio: { metaTitle: "", metaDescription: "", openGraphImage: "", keywords: "" }
  });

  // Services State Custom Model Form
  const [newService, setNewService] = useState({ title: "", description: "", bullets: "", icon: "Layers" });
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);

  // Process Steps Editable Model Array
  const [localSteps, setLocalSteps] = useState<ProcessStep[]>([]);

  // Project Drawer / Creator State Form
  const [projForm, setProjForm] = useState({
    title: "", clientName: "", category: "Branding", description: "",
    coverImage: "", galleryImagesRaw: "", deliverablesRaw: "",
    projectDate: "", behanceLink: "", externalLinksRaw: "", featured: false
  });
  const [editingProjId, setEditingProjId] = useState<string | null>(null);

  // Message Detail inspection Modal overlay
  const [activeMsg, setActiveMsg] = useState<ContactMessage | null>(null);

  // UI state feedback indicators
  const [saveStatus, setSaveStatus] = useState<string | null>(null);
  const [loadingAction, setLoadingAction] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Populate form data
    setLocalSteps(processSteps);
    setCmsHero(websiteContent.hero);
    setCmsAbout(websiteContent.about);
    setCmsFooter(websiteContent.footer);

    // Fetch Analytics data, SEO, and Messages
    fetchSEOConfig();
    fetchAnalyticsData();
    fetchMessages();
    fetchMediaData();
  }, [processSteps, websiteContent]);

  const fetchSEOConfig = async () => {
    try {
      const seo = await api.getSEO();
      if (seo) setSeoConfig(seo);
    } catch {}
  };

  const fetchAnalyticsData = async () => {
    try {
      const stats = await api.getAnalytics();
      setAnalytics(stats);
    } catch {}
  };

  const fetchMessages = async () => {
    try {
      const list = await api.getMessages();
      setMessages(list);
    } catch {}
  };

  const fetchMediaData = async () => {
    try {
      const list = await api.getMedia();
      setMedia(list);
    } catch {}
  };

  const triggerSaveNotification = (msg: string) => {
    setSaveStatus(msg);
    setTimeout(() => setSaveStatus(null), 3000);
  };

  // 1. SAVE GENERAL CMS CORE TEXTS
  const handleSaveCMS = async (e: any) => {
    e.preventDefault();
    setLoadingAction(true);
    try {
      await api.updateContent({
        hero: cmsHero,
        about: cmsAbout,
        footer: cmsFooter,
      });
      triggerSaveNotification("Branding Content Saved Successfully!");
      onRefreshData();
    } catch {
      alert("Failed to save content copy blocks.");
    } finally {
      setLoadingAction(false);
    }
  };

  // 2. SAVE SEO SCHEMAS
  const handleSaveSEO = async (e: any) => {
    e.preventDefault();
    setLoadingAction(true);
    try {
      await api.updateSEO(seoConfig);
      triggerSaveNotification("SEO Metadata Configurations Published!");
    } catch {
      alert("Failed to save SEO Meta config");
    } finally {
      setLoadingAction(false);
    }
  };

  // 3. CREATE OR UPDATE EXPERTISE SERVICES CARD
  const handleSaveService = async (e: any) => {
    e.preventDefault();
    setLoadingAction(true);
    try {
      const payload = {
        title: newService.title,
        description: newService.description,
        bullets: newService.bullets.split(",").map((b) => b.trim()).filter(Boolean),
        icon: newService.icon,
      };

      if (editingServiceId) {
        await api.updateService(editingServiceId, payload);
        triggerSaveNotification("Service expertise card updated!");
      } else {
        await api.createService(payload);
        triggerSaveNotification("New core service expertise created!");
      }

      setNewService({ title: "", description: "", bullets: "", icon: "Layers" });
      setEditingServiceId(null);
      onRefreshData();
    } catch {
      alert("Failed to save service block");
    } finally {
      setLoadingAction(false);
    }
  };

  const startEditService = (service: Service) => {
    setEditingServiceId(service.id);
    setNewService({
      title: service.title,
      description: service.description,
      bullets: service.bullets.join(", "),
      icon: service.icon || "Layers",
    });
  };

  const handleDeleteService = async (id: string) => {
    if (!confirm("Are you sure you want to delete this service card?")) return;
    try {
      await api.deleteService(id);
      triggerSaveNotification("Service card removed!");
      onRefreshData();
    } catch {}
  };

  // 4. SAVE 6 CHRONO PROCESS STEPS
  const handleSaveProcessSteps = async () => {
    setLoadingAction(true);
    try {
      await api.updateProcess(localSteps);
      triggerSaveNotification("Chrono timeline steps finalized!");
      onRefreshData();
    } catch {
      alert("Failed to save process steps");
    } finally {
      setLoadingAction(false);
    }
  };

  const handleStepTitleChange = (id: string, text: string) => {
    setLocalSteps((prev) =>
      prev.map((step) => (step.id === id ? { ...step, title: text } : step))
    );
  };

  const handleStepDescChange = (id: string, text: string) => {
    setLocalSteps((prev) =>
      prev.map((step) => (step.id === id ? { ...step, description: text } : step))
    );
  };

  // 5. SECURE MEDIA VAULT UPLOAD
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      const base64 = event.target?.result as string;
      if (!base64) return;

      setLoadingAction(true);
      try {
        const uploadResult = await api.uploadMedia(file.name, base64);
        triggerSaveNotification(`Uploaded file: ${uploadResult.name}`);
        fetchMediaData();
      } catch (err: any) {
        alert(err.message || "Failed to upload image file");
      } finally {
        setLoadingAction(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDeleteMediaFile = async (name: string) => {
    if (!confirm(`Delete ${name} permanently from system storage?`)) return;
    try {
      await api.deleteMedia(name);
      triggerSaveNotification("Media asset file deleted.");
      fetchMediaData();
    } catch {}
  };

  // 6. PORTFOLIO WORK PROJECT SAVE
  const handleSaveProject = async (e: any) => {
    e.preventDefault();
    setLoadingAction(true);
    try {
      const payload = {
        title: projForm.title,
        clientName: projForm.clientName,
        category: projForm.category,
        description: projForm.description,
        coverImage: projForm.coverImage,
        galleryImages: projForm.galleryImagesRaw.split("\n").map((g) => g.trim()).filter(Boolean),
        deliverables: projForm.deliverablesRaw.split(",").map((d) => d.trim()).filter(Boolean),
        projectDate: projForm.projectDate,
        behanceLink: projForm.behanceLink,
        externalLinks: projForm.externalLinksRaw.split(",").map((l) => l.trim()).filter(Boolean),
        featured: projForm.featured,
      };

      if (editingProjId) {
        await api.updateProject(editingProjId, payload);
        triggerSaveNotification("Portfolio Project catalog item updated!");
      } else {
        await api.createProject(payload);
        triggerSaveNotification("New design case project added to catalog!");
      }

      // Reset project builder states
      setProjForm({
        title: "", clientName: "", category: "Branding", description: "",
        coverImage: "", galleryImagesRaw: "", deliverablesRaw: "",
        projectDate: "", behanceLink: "", externalLinksRaw: "", featured: false
      });
      setEditingProjId(null);
      onRefreshData();
    } catch {
      alert("Failed to save project records.");
    } finally {
      setLoadingAction(false);
    }
  };

  const startEditProject = (proj: Project) => {
    setEditingProjId(proj.id);
    setProjForm({
      title: proj.title,
      clientName: proj.clientName,
      category: proj.category,
      description: proj.description,
      coverImage: proj.coverImage,
      galleryImagesRaw: proj.galleryImages ? proj.galleryImages.join("\n") : "",
      deliverablesRaw: proj.deliverables ? proj.deliverables.join(", ") : "",
      projectDate: proj.projectDate,
      behanceLink: proj.behanceLink || "",
      externalLinksRaw: proj.externalLinks ? proj.externalLinks.join(", ") : "",
      featured: proj.featured === true,
    });
  };

  const handleDeleteProject = async (id: string) => {
    if (!confirm("Are you sure you want to delete this design case project?")) return;
    try {
      await api.deleteProject(id);
      triggerSaveNotification("Project catalog record erased.");
      onRefreshData();
    } catch {}
  };

  // 7. CLIENT MESSAGES READ/DELETE ACTIONS
  const toggleMessageRead = async (id: string, readStatus: boolean) => {
    try {
      await api.markMessageRead(id, !readStatus);
      fetchMessages();
      fetchAnalyticsData(); // refresh count
    } catch {}
  };

  const handleDeleteMessage = async (id: string) => {
    if (!confirm("Are you sure you want to delete this form submission?")) return;
    try {
      await api.deleteMessage(id);
      triggerSaveNotification("Submission record deleted.");
      fetchMessages();
      fetchAnalyticsData();
    } catch {}
  };

  return (
    <div id="cms_dashboard_bg" className="fixed inset-0 bg-white z-50 overflow-hidden flex flex-col font-sans text-black">
      
      {/* Top Main Status Bar */}
      <div className="bg-black text-white px-6 sm:px-8 py-4 flex items-center justify-between border-b border-zinc-800 shrink-0">
        <div className="flex items-center gap-3">
          <div className="bg-electric h-3.5 w-3.5 rounded-full animate-pulse"></div>
          <div>
            <h1 className="text-sm font-black tracking-[0.2em] font-mono text-white flex items-center gap-1">
              <Shield className="h-4 w-4 text-electric" />
              <span>GHAZAL CABINET // CMS</span>
            </h1>
            <p className="text-[9px] text-zinc-400 font-mono tracking-widest uppercase">
              Mohamed Ghazal (Super Admin Portal)
            </p>
          </div>
        </div>

        {/* Action controllers */}
        <div className="flex items-center gap-4">
          <button
            onClick={onRefreshData}
            className="p-1 text-zinc-400 hover:text-white rounded focus:outline-none"
            title="Refresh active state from local DB"
          >
            <RefreshCw className="h-4 w-4" />
          </button>
          
          <button
            onClick={onClose}
            className="bg-zinc-900 border border-zinc-800 hover:bg-zinc-100 hover:text-black hover:border-white text-zinc-400 font-mono text-[10px] tracking-widest px-4 py-2 font-black transition-all cursor-pointer"
          >
            CLOSE DASHBOARD
          </button>
        </div>
      </div>

      {/* Save Success Banner Notification */}
      <AnimatePresence>
        {saveStatus && (
          <motion.div
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            className="absolute top-20 right-8 z-50 bg-green-50 text-green-800 border border-green-200 px-6 py-3 shadow-lg flex items-center gap-2 font-semibold text-xs"
          >
            <CheckCircle2 className="h-4 w-4 text-green-600" />
            <span>{saveStatus}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Core Editorial Layout */}
      <div className="flex-grow flex flex-col md:flex-row h-full overflow-hidden">
        
        {/* Sidebar Nav buttons */}
        <div className="w-full md:w-64 bg-zinc-50 border-r border-zinc-200 p-6 flex flex-col gap-1 shrink-0 overflow-y-auto">
          <span className="font-mono text-[9px] tracking-widest text-zinc-400 font-bold uppercase mb-4 block">
            Core Operations
          </span>
          
          <button
            onClick={() => setActiveTab("analytics")}
            className={`flex items-center gap-2.5 px-4 py-3 text-xs uppercase tracking-wider font-mono font-bold border-l-2 text-left cursor-pointer transition-all ${
              activeTab === "analytics"
                ? "bg-white border-electric text-black shadow-sm"
                : "border-transparent text-zinc-500 hover:text-black hover:bg-zinc-100"
            }`}
          >
            <Activity className="h-4 w-4" />
            <span>Analytics Grid</span>
          </button>

          <button
            onClick={() => setActiveTab("content")}
            className={`flex items-center gap-2.5 px-4 py-3 text-xs uppercase tracking-wider font-mono font-bold border-l-2 text-left cursor-pointer transition-all ${
              activeTab === "content"
                ? "bg-white border-electric text-black shadow-sm"
                : "border-transparent text-zinc-500 hover:text-black hover:bg-zinc-100"
            }`}
          >
            <LayoutTemplate className="h-4 w-4" />
            <span>Homepage CMS</span>
          </button>

          <button
            onClick={() => setActiveTab("portfolio")}
            className={`flex items-center gap-2.5 px-4 py-3 text-xs uppercase tracking-wider font-mono font-bold border-l-2 text-left cursor-pointer transition-all ${
              activeTab === "portfolio"
                ? "bg-white border-electric text-black shadow-sm"
                : "border-transparent text-zinc-500 hover:text-black hover:bg-zinc-100"
            }`}
          >
            <Calendar className="h-4 w-4" />
            <span>Portfolio catalog</span>
          </button>

          <button
            onClick={() => setActiveTab("services")}
            className={`flex items-center gap-2.5 px-4 py-3 text-xs uppercase tracking-wider font-mono font-bold border-l-2 text-left cursor-pointer transition-all ${
              activeTab === "services"
                ? "bg-white border-electric text-black shadow-sm"
                : "border-transparent text-zinc-500 hover:text-black hover:bg-zinc-100"
            }`}
          >
            <Layers className="h-4 w-4" />
            <span>Expertise Services</span>
          </button>

          <button
            onClick={() => setActiveTab("process")}
            className={`flex items-center gap-2.5 px-4 py-3 text-xs uppercase tracking-wider font-mono font-bold border-l-2 text-left cursor-pointer transition-all ${
              activeTab === "process"
                ? "bg-white border-electric text-black shadow-sm"
                : "border-transparent text-zinc-500 hover:text-black hover:bg-zinc-100"
            }`}
          >
            <Sliders className="h-4 w-4" />
            <span>Workflow Chrono</span>
          </button>

          <button
            onClick={() => setActiveTab("media")}
            className={`flex items-center gap-2.5 px-4 py-3 text-xs uppercase tracking-wider font-mono font-bold border-l-2 text-left cursor-pointer transition-all ${
              activeTab === "media"
                ? "bg-white border-electric text-black shadow-sm"
                : "border-transparent text-zinc-500 hover:text-black hover:bg-zinc-100"
            }`}
          >
            <Image className="h-4 w-4" />
            <span>Storage vault</span>
          </button>

          <button
            onClick={() => setActiveTab("marketing")}
            className={`flex items-center gap-2.5 px-4 py-3 text-xs uppercase tracking-wider font-mono font-bold border-l-2 text-left cursor-pointer transition-all ${
              activeTab === "marketing"
                ? "bg-white border-electric text-black shadow-sm"
                : "border-transparent text-zinc-500 hover:text-black hover:bg-zinc-100"
            }`}
          >
            <Settings className="h-4 w-4" />
            <span>SEO Configurations</span>
          </button>

          <button
            onClick={() => setActiveTab("messages")}
            className={`flex items-center gap-2.5 px-4 py-3 text-xs uppercase tracking-wider font-mono font-bold border-l-2 text-left cursor-pointer transition-all relative ${
              activeTab === "messages"
                ? "bg-white border-electric text-black shadow-sm"
                : "border-transparent text-zinc-500 hover:text-black hover:bg-zinc-100"
            }`}
          >
            <MessageSquare className="h-4 w-4" />
            <span>Inbound Briefs</span>
            {messages.filter((m) => !m.read).length > 0 && (
              <span className="absolute right-4 bg-electric text-white text-[9px] font-mono h-4 w-4 rounded-full flex items-center justify-center font-bold">
                {messages.filter((m) => !m.read).length}
              </span>
            )}
          </button>
        </div>

        {/* Tab display viewport contents */}
        <div id="cms_viewport" className="flex-grow p-6 sm:p-10 overflow-y-auto bg-white mb-12 md:mb-0">
          
          {/* TAB 1: REAL-TIME ANALYTICS GRID */}
          {activeTab === "analytics" && (
            <div className="space-y-10">
              <div className="border-b border-zinc-100 pb-4">
                <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight">BRAND OPERATING DIAGNOSTIC</h2>
                <p className="text-xs font-semibold text-zinc-500 font-mono uppercase mt-1">Real-time Visitor Statures and Project Views</p>
              </div>

              {/* KPI indicators */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="bg-zinc-50 border border-zinc-200 p-8">
                  <span className="text-[10px] font-mono tracking-widest text-[#71717A] uppercase font-bold">ACCUMULATED VISITORS</span>
                  <div className="text-4xl font-extrabold text-black tracking-tight mt-3">
                    {analytics?.visitors || 0}
                  </div>
                  <span className="text-[9px] font-mono text-zinc-400 font-bold uppercase mt-2 block">✓ Up-to-date tracking stream</span>
                </div>

                <div className="bg-zinc-50 border border-zinc-200 p-8">
                  <span className="text-[10px] font-mono tracking-widest text-[#71717A] uppercase font-bold">SELECTED CASE VIEWS</span>
                  <div className="text-4xl font-extrabold text-black tracking-tight mt-3">
                    {analytics?.portfolioViews || 0}
                  </div>
                  <span className="text-[9px] font-mono text-zinc-400 font-bold uppercase mt-2 block">✓ Clicks registered in live browser</span>
                </div>

                <div className="bg-zinc-50 border border-zinc-200 p-8">
                  <span className="text-[10px] font-mono tracking-widest text-[#71717A] uppercase font-bold">INBOUND MESSAGE BRIEFS</span>
                  <div className="text-4xl font-extrabold text-black tracking-tight mt-3">
                    {analytics?.contactSubmissions || 0}
                  </div>
                  <span className="text-[9px] font-mono text-zinc-400 font-bold uppercase mt-2 block">✓ Outgoing dispatch target intact</span>
                </div>
              </div>

              {/* Popular Projects viewed chart */}
              <div className="bg-zinc-50 border border-zinc-200 p-6 sm:p-8">
                <h3 className="font-mono text-xs tracking-wider text-black font-extrabold uppercase mb-6">
                  Selected Work Popularity Index
                </h3>
                {analytics?.popularProjects && analytics.popularProjects.length > 0 ? (
                  <div className="space-y-4">
                    {analytics.popularProjects.map((proj, i) => (
                      <div key={proj.id} className="flex flex-col gap-2">
                        <div className="flex items-center justify-between text-xs font-mono font-bold uppercase tracking-wide">
                          <span>{proj.title}</span>
                          <span className="text-zinc-500">{proj.views} VIEWS</span>
                        </div>
                        {/* Progress visual bar */}
                        <div className="h-2 bg-zinc-200 w-full rounded-sm overflow-hidden">
                          <div 
                            className="bg-black h-full"
                            style={{ 
                              width: `${Math.min(100, (proj.views / (analytics?.portfolioViews || 1)) * 100)}%` 
                            }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-10">
                    <p className="text-zinc-400 text-xs font-mono">No project views tracked yet. Open case studies inside the gallery stream!</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: HOMEPAGE CMS */}
          {activeTab === "content" && (
            <div className="space-y-10">
              <div className="border-b border-zinc-100 pb-4">
                <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight">HOMEPAGE TEXT MODULE CMS</h2>
                <p className="text-xs font-semibold text-zinc-500 font-mono uppercase mt-1">Directly Edit Landing Texts, Mission, Values and Bio specs.</p>
              </div>

              <form onSubmit={handleSaveCMS} className="space-y-8">
                {/* Hero section edits */}
                <div className="bg-zinc-50 border border-zinc-200 p-6 space-y-4">
                  <h3 className="font-mono text-xs tracking-wider font-extrabold text-[#71717A] uppercase pb-2 border-b border-zinc-200">
                    Hero Presentation
                  </h3>
                  <div>
                    <label className="block text-[10px] font-mono text-zinc-400 uppercase font-black mb-1">Headline Accent</label>
                    <input
                      type="text"
                      className="w-full bg-white border border-zinc-300 text-black px-4 py-2.5 text-sm outline-none outline-offset-0 focus:border-black rounded-sm"
                      value={cmsHero.headline}
                      onChange={(e) => setCmsHero({ ...cmsHero, headline: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-zinc-400 uppercase font-black mb-1">Subheadline Statement</label>
                    <textarea
                      rows={3}
                      className="w-full bg-white border border-zinc-300 text-black px-4 py-2.5 text-sm outline-none focus:border-black rounded-sm resize-none"
                      value={cmsHero.subheadline}
                      onChange={(e) => setCmsHero({ ...cmsHero, subheadline: e.target.value })}
                      required
                    />
                  </div>
                </div>

                {/* About section edits */}
                <div className="bg-zinc-50 border border-zinc-200 p-6 space-y-4">
                  <h3 className="font-mono text-xs tracking-wider font-extrabold text-[#71717A] uppercase pb-2 border-b border-zinc-200">
                    About Studio Manifesto
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono text-zinc-400 uppercase font-black mb-1">Title</label>
                      <input
                        type="text"
                        className="w-full bg-white border border-zinc-300 text-black px-4 py-2.5 text-sm outline-none focus:border-black rounded-sm"
                        value={cmsAbout.title}
                        onChange={(e) => setCmsAbout({ ...cmsAbout, title: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono text-zinc-400 uppercase font-black mb-1">Founder full Name</label>
                      <input
                        type="text"
                        className="w-full bg-white border border-zinc-300 text-black px-4 py-2.5 text-sm outline-none focus:border-black rounded-sm"
                        value={cmsAbout.founderName}
                        onChange={(e) => setCmsAbout({ ...cmsAbout, founderName: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono text-zinc-400 uppercase font-black mb-1">Description Paragraph</label>
                    <textarea
                      rows={4}
                      className="w-full bg-white border border-zinc-300 text-black px-4 py-2.5 text-sm outline-none focus:border-black rounded-sm resize-none"
                      value={cmsAbout.description}
                      onChange={(e) => setCmsAbout({ ...cmsAbout, description: e.target.value })}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono text-zinc-400 uppercase font-black mb-1">Studio Mission</label>
                      <textarea
                        rows={3}
                        className="w-full bg-white border border-zinc-300 text-black px-4 py-2.5 text-sm outline-none focus:border-black rounded-sm resize-none"
                        value={cmsAbout.mission}
                        onChange={(e) => setCmsAbout({ ...cmsAbout, mission: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono text-zinc-400 uppercase font-black mb-1">Branding Philosophy Statement</label>
                      <textarea
                        rows={3}
                        className="w-full bg-white border border-zinc-300 text-black px-4 py-2.5 text-sm outline-none focus:border-black rounded-sm resize-none"
                        value={cmsAbout.philosophy}
                        onChange={(e) => setCmsAbout({ ...cmsAbout, philosophy: e.target.value })}
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={loadingAction}
                    className="bg-black hover:bg-zinc-800 text-white font-mono text-xs uppercase tracking-widest px-8 py-4 font-bold flex items-center gap-1.5 cursor-pointer disabled:bg-zinc-600"
                  >
                    <Save className="h-4 w-4" />
                    <span>Save Copy Changes</span>
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* TAB 3: PORTFOLIO WORKS CMS */}
          {activeTab === "portfolio" && (
            <div className="space-y-10">
              <div className="border-b border-zinc-100 pb-4">
                <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight">PORTFOLIO CABINET</h2>
                <p className="text-xs font-semibold text-zinc-500 font-mono uppercase mt-1">Construct Design Case Studies, Edit Deliverables & Gallery assets.</p>
              </div>

              {/* Form to Create/Edit */}
              <div className="bg-zinc-50 border border-zinc-200 p-6 sm:p-8 space-y-6">
                <h3 className="font-mono text-xs tracking-wider text-black font-extrabold uppercase pb-2 border-b border-zinc-200">
                  {editingProjId ? "EDIT PORTFOLIO CASE STUDY" : "ADD WORK CASE STUDY TO CATALOG"}
                </h3>

                <form onSubmit={handleSaveProject} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono text-zinc-400 uppercase font-black mb-1">Project Title</label>
                      <input
                        type="text"
                        className="w-full bg-white border border-zinc-300 text-black px-4 py-2.5 text-sm focus:border-black rounded-sm outline-none"
                        placeholder="Aether Ventures"
                        value={projForm.title}
                        onChange={(e) => setProjForm({ ...projForm, title: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono text-zinc-400 uppercase font-black mb-1">Client Name</label>
                      <input
                        type="text"
                        className="w-full bg-white border border-zinc-300 text-black px-4 py-2.5 text-sm focus:border-black rounded-sm outline-none"
                        placeholder="Aether LLC"
                        value={projForm.clientName}
                        onChange={(e) => setProjForm({ ...projForm, clientName: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono text-zinc-400 uppercase font-black mb-1">Category</label>
                      <select
                        className="w-full bg-white border border-zinc-300 text-black px-4 py-2.5 text-sm focus:border-black rounded-sm outline-none cursor-pointer"
                        value={projForm.category}
                        onChange={(e) => setProjForm({ ...projForm, category: e.target.value })}
                      >
                        <option value="Branding">Branding</option>
                        <option value="Logos">Logos</option>
                        <option value="Social Media">Social Media</option>
                        <option value="Websites">Websites</option>
                        <option value="Personal Brands">Personal Brands</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono text-zinc-400 uppercase font-black mb-1">Date Specification</label>
                      <input
                        type="text"
                        className="w-full bg-white border border-zinc-300 text-black px-4 py-2.5 text-sm focus:border-black rounded-sm outline-none"
                        placeholder="May 2026"
                        value={projForm.projectDate}
                        onChange={(e) => setProjForm({ ...projForm, projectDate: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono text-zinc-400 uppercase font-black mb-1 font-extrabold text-[#71717A]">Featured showcase</label>
                      <div className="flex items-center gap-2 mt-3 pl-2">
                        <input
                          type="checkbox"
                          className="h-4 w-4 bg-white border-zinc-300 rounded text-black focus:ring-0 cursor-pointer"
                          checked={projForm.featured}
                          onChange={(e) => setProjForm({ ...projForm, featured: e.target.checked })}
                        />
                        <span className="text-[11px] font-mono font-bold text-black uppercase">Feature On Feed</span>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <div>
                    <label className="block text-[10px] font-mono text-zinc-400 uppercase font-black mb-1">Comprehensive Case description</label>
                    <textarea
                      rows={4}
                      className="w-full bg-white border border-zinc-300 text-black px-4 py-2.5 text-sm focus:border-black rounded-sm outline-none resize-none"
                      placeholder="Add case strategy notes..."
                      value={projForm.description}
                      onChange={(e) => setProjForm({ ...projForm, description: e.target.value })}
                      required
                    />
                  </div>

                  {/* Covers & deliverables comma separated */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono text-zinc-400 uppercase font-black mb-1">Cover Image URL / Storage Path</label>
                      <input
                        type="text"
                        className="w-full bg-white border border-zinc-300 text-black px-4 py-2.5 text-sm focus:border-black rounded-sm outline-none"
                        placeholder="/uploads/example.png or Unsplash URL"
                        value={projForm.coverImage}
                        onChange={(e) => setProjForm({ ...projForm, coverImage: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono text-zinc-400 uppercase font-black mb-1">Deliverables (Comma separated)</label>
                      <input
                        type="text"
                        className="w-full bg-white border border-zinc-300 text-black px-4 py-2.5 text-sm focus:border-black rounded-sm outline-none"
                        placeholder="Brand Book, Logo system, Typographic guidelines"
                        value={projForm.deliverablesRaw}
                        onChange={(e) => setProjForm({ ...projForm, deliverablesRaw: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  {/* Gallery and Behance links */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono text-zinc-400 uppercase font-black mb-1">Gallery Details URLs (one link per line)</label>
                      <textarea
                        rows={3}
                        className="w-full bg-white border border-zinc-300 text-black px-4 py-2.5 text-xs focus:border-black rounded-sm outline-none resize-none font-mono"
                        placeholder="/uploads/art1.jpg&#10;/uploads/art2.jpg"
                        value={projForm.galleryImagesRaw}
                        onChange={(e) => setProjForm({ ...projForm, galleryImagesRaw: e.target.value })}
                      />
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-[10px] font-mono text-zinc-400 uppercase font-black mb-1">Behance Case Link</label>
                        <input
                          type="url"
                          className="w-full bg-white border border-zinc-300 text-black px-4 py-2.5 text-sm focus:border-black rounded-sm outline-none"
                          placeholder="https://behance.net/gallery/..."
                          value={projForm.behanceLink}
                          onChange={(e) => setProjForm({ ...projForm, behanceLink: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono text-zinc-400 uppercase font-black mb-1 font-extrabold text-[#71717A]">Project URLs (Comma separated)</label>
                        <input
                          type="text"
                          className="w-full bg-white border border-zinc-300 text-black px-4 py-2.5 text-sm focus:border-black rounded-sm outline-none"
                          placeholder="https://client-site.com"
                          value={projForm.externalLinksRaw}
                          onChange={(e) => setProjForm({ ...projForm, externalLinksRaw: e.target.value })}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Creator Form Button selectors */}
                  <div className="flex gap-3 justify-end pt-4">
                    {editingProjId && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditingProjId(null);
                          setProjForm({
                            title: "", clientName: "", category: "Branding", description: "",
                            coverImage: "", galleryImagesRaw: "", deliverablesRaw: "",
                            projectDate: "", behanceLink: "", externalLinksRaw: "", featured: false
                          });
                        }}
                        className="border border-zinc-300 text-black font-mono text-xs uppercase px-6 py-3 font-semibold cursor-pointer"
                      >
                        Cancel
                      </button>
                    )}
                    <button
                      type="submit"
                      disabled={loadingAction}
                      className="bg-black hover:bg-zinc-800 text-white font-mono text-xs uppercase tracking-widest px-8 py-3.5 font-bold flex items-center gap-1 cursor-pointer"
                    >
                      <Save className="h-4 w-4" />
                      <span>{editingProjId ? "Save Case Settings" : "Publish Project"}</span>
                    </button>
                  </div>
                </form>
              </div>

              {/* Registered Projects Catalog details list */}
              <div className="space-y-4">
                <h3 className="font-mono text-xs tracking-wider text-black font-extrabold uppercase mb-4">Active Projects List</h3>
                <div className="border border-zinc-200 divide-y divide-zinc-200">
                  {projects.map((proj) => (
                    <div key={proj.id} className="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-zinc-50 hover:bg-zinc-100/50">
                      <div className="flex items-center gap-4">
                        <img 
                          src={proj.coverImage} 
                          alt="preview" 
                          className="h-12 w-16 object-cover bg-zinc-200 border border-zinc-300 shrink-0 select-none"
                          referrerPolicy="no-referrer"
                        />
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-sm text-black">{proj.title}</span>
                            <span className="text-[9px] font-mono bg-zinc-200 px-1.5 py-0.5 uppercase tracking-wider text-zinc-600 font-extrabold">{proj.category}</span>
                            {proj.featured && <span className="bg-electric text-white text-[8px] font-mono tracking-wide py-0.5 px-1.5 font-black uppercase">Featured</span>}
                          </div>
                          <p className="text-[10px] font-mono text-zinc-400 mt-0.5">Date: {proj.projectDate} | Client: {proj.clientName}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => startEditProject(proj)}
                          className="p-1.5 text-zinc-500 hover:text-black hover:bg-zinc-200 rounded cursor-pointer"
                          title="Edit this project"
                        >
                          <Edit3 className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteProject(proj.id)}
                          className="p-1.5 text-red-500 hover:text-red-700 hover:bg-red-50 rounded cursor-pointer"
                          title="Delete Project catalog entry"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: SERVICES EDIT CABINET */}
          {activeTab === "services" && (
            <div className="space-y-10">
              <div className="border-b border-zinc-100 pb-4">
                <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight">EXPERTISE CORE SERVICES CMS</h2>
                <p className="text-xs font-semibold text-zinc-500 font-mono uppercase mt-1">Configure capability grids, item specs and custom Lucide vector icons.</p>
              </div>

              {/* Add/Edit form */}
              <div className="bg-zinc-50 border border-zinc-200 p-6 space-y-4">
                <h3 className="font-mono text-xs tracking-wider font-extrabold uppercase text-[#71717A] pb-2 border-b border-zinc-200">
                  {editingServiceId ? "Edit Core Expertise Node" : "Publish New Brand Capability"}
                </h3>
                <form onSubmit={handleSaveService} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono text-zinc-400 uppercase font-black mb-1">Service Title</label>
                      <input
                        type="text"
                        className="w-full bg-white border border-zinc-300 text-black px-4 py-2.5 text-sm focus:border-black outline-none rounded-sm"
                        placeholder="Brand Identity Design"
                        value={newService.title}
                        onChange={(e) => setNewService({ ...newService, title: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono text-[#D4D4D8] uppercase font-bold mb-1 col">Vector Icon name (Lucide Icon family)</label>
                      <select
                        className="w-full bg-white border border-zinc-300 text-black px-4 py-2.5 text-sm focus:border-black outline-none cursor-pointer rounded-sm font-mono"
                        value={newService.icon}
                        onChange={(e) => setNewService({ ...newService, icon: e.target.value })}
                      >
                        <option value="Layers">Layers</option>
                        <option value="Target">Target</option>
                        <option value="Hexagon">Hexagon</option>
                        <option value="User">User</option>
                        <option value="AppWindow">AppWindow</option>
                        <option value="Compass">Compass</option>
                        <option value="Activity">Activity</option>
                        <option value="Settings">Settings</option>
                        <option value="Briefcase">Briefcase</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono text-zinc-400 uppercase font-black mb-1">Short Capacity Description</label>
                    <textarea
                      rows={2}
                      className="w-full bg-white border border-zinc-300 text-black px-4 py-2.5 text-sm focus:border-black outline-none rounded-sm resize-none"
                      placeholder="High fidelity design services designed to..."
                      value={newService.description}
                      onChange={(e) => setNewService({ ...newService, description: e.target.value })}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono text-zinc-400 uppercase font-black mb-1">Bullets lists deliverables (comma separated)</label>
                    <input
                      type="text"
                      className="w-full bg-white border border-zinc-300 text-black px-4 py-2.5 text-sm focus:border-black outline-none rounded-sm"
                      placeholder="Logo systems, Identity guidelines, Brand presentations"
                      value={newService.bullets}
                      onChange={(e) => setNewService({ ...newService, bullets: e.target.value })}
                      required
                    />
                  </div>

                  <div className="flex gap-2 justify-end pt-2">
                    {editingServiceId && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditingServiceId(null);
                          setNewService({ title: "", description: "", bullets: "", icon: "Layers" });
                        }}
                        className="border border-zinc-300 text-black font-mono text-xs uppercase px-6 py-2.5 font-bold cursor-pointer"
                      >
                        Cancel
                      </button>
                    )}
                    <button
                      type="submit"
                      disabled={loadingAction}
                      className="bg-black hover:bg-zinc-800 text-white font-mono text-xs uppercase px-6 py-2.5 font-bold cursor-pointer"
                    >
                      {editingServiceId ? "Save Service Node" : "Publish Expertise"}
                    </button>
                  </div>
                </form>
              </div>

              {/* Active list grids */}
              <div className="space-y-4">
                <h3 className="font-mono text-xs tracking-wider text-black font-extrabold uppercase mb-4">Current Available Capabilities</h3>
                <div className="border border-zinc-200 divide-y divide-zinc-200">
                  {services.map((item) => (
                    <div key={item.id} className="p-4 flex items-center justify-between gap-4 bg-zinc-50">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm text-black">{item.title}</span>
                          <span className="text-[10px] bg-zinc-200 font-mono px-2 py-0.5 uppercase tracking-widest text-[#71717A] rounded-sm font-semibold">{item.icon}</span>
                        </div>
                        <p className="text-xs text-zinc-500 mt-1 max-w-xl">{item.description}</p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => startEditService(item)}
                          className="p-1.5 text-zinc-500 hover:text-black hover:bg-zinc-200 rounded cursor-pointer"
                          title="Edit capability parameters"
                        >
                          <Edit3 className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteService(item.id)}
                          className="p-1.5 text-red-500 hover:text-red-700 hover:bg-red-50 rounded cursor-pointer"
                          title="Delete capability card"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: CHRONO PROCESS STEPS */}
          {activeTab === "process" && (
            <div className="space-y-10">
              <div className="border-b border-zinc-100 pb-4">
                <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight">WORKFLOW CHRONO TIMELINE CMS</h2>
                <p className="text-xs font-semibold text-zinc-500 font-mono uppercase mt-1">Refine and edit the descriptions of the 6 key brand operating milestones.</p>
              </div>

              <div id="chrono_step_cabinet" className="space-y-6">
                {localSteps.map((step) => (
                  <div key={step.id} className="bg-zinc-50 border border-zinc-200 p-4 sm:p-6 rounded-sm flex items-start gap-4">
                    {/* Circle number */}
                    <div className="h-10 w-10 bg-black text-white rounded-full font-mono text-xs font-black shrink-0 flex items-center justify-center">
                      {step.stepNumber}
                    </div>

                    <div className="flex-grow space-y-3">
                      <div>
                        <label className="block text-[8px] font-mono tracking-wider font-extrabold text-[#71717A] uppercase mb-1">Step Milestone Label</label>
                        <input
                          type="text"
                          className="w-full bg-white border border-zinc-300 text-black px-4 py-2 text-sm focus:border-black outline-none rounded-sm font-semibold"
                          value={step.title}
                          onChange={(e) => handleStepTitleChange(step.id, e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="block text-[8px] font-mono tracking-wider font-extrabold text-[#71717A] uppercase mb-1">Chrono Description summary</label>
                        <textarea
                          rows={2}
                          className="w-full bg-white border border-zinc-300 text-black px-4 py-2 text-xs focus:border-black outline-none rounded-sm resize-none"
                          value={step.description}
                          onChange={(e) => handleStepDescChange(step.id, e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                ))}

                <div className="flex justify-end pt-4">
                  <button
                    onClick={handleSaveProcessSteps}
                    disabled={loadingAction}
                    className="bg-black hover:bg-zinc-800 text-white font-mono text-xs uppercase px-8 py-3.5 font-bold flex items-center gap-1.5 cursor-pointer disabled:bg-zinc-600"
                  >
                    <Save className="h-4 w-4" />
                    <span>Save Process Timeline</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: PHOTO STORAGE VAULT CARD */}
          {activeTab === "media" && (
            <div className="space-y-10">
              <div className="border-b border-zinc-100 pb-4">
                <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight">STORAGE ASSET VAULT</h2>
                <p className="text-xs font-semibold text-zinc-500 font-mono uppercase mt-1">Upload and store static PNG/JPG/SVG files, copy static URLs to paste in cover inputs.</p>
              </div>

              {/* Upload block */}
              <div className="border-2 border-dashed border-zinc-300 bg-zinc-50 rounded-sm p-10 text-center flex flex-col items-center justify-center">
                <Image className="h-10 w-10 text-zinc-400 mb-3" />
                <h3 className="text-sm font-extrabold text-black uppercase tracking-wider">Drag and drop, or upload files</h3>
                <p className="text-xs text-zinc-500 mt-1 mb-6">Supports direct PNG, JPG, JPEG upload, base64 conversion and writes onto sandbox disk.</p>
                <input
                  type="file"
                  id="media_upload"
                  className="hidden"
                  accept="image/*"
                  ref={fileInputRef}
                  onChange={handleFileUpload}
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="bg-black hover:bg-zinc-800 hover:text-white text-white font-mono text-[10px] uppercase tracking-widest font-extrabold px-6 py-2.5 cursor-pointer"
                >
                  SELECT ASSET FILE
                </button>
              </div>

              {/* Visual gallery map */}
              <div className="space-y-4">
                <h3 className="font-mono text-xs tracking-wider text-black font-extrabold uppercase mb-4">Saved Sandbox Assets</h3>
                {media.length > 0 ? (
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                    {media.map((file) => (
                      <div key={file.name} className="border border-zinc-200 bg-zinc-50 p-2 text-center rounded-sm">
                        <div className="aspect-square bg-white border border-zinc-200 overflow-hidden relative mb-2 flex items-center justify-center">
                          <img 
                            src={file.url} 
                            alt={file.name} 
                            className="max-h-full max-w-full object-contain select-none"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="px-1 text-left">
                          <span className="block text-[10px] font-bold text-zinc-800 truncate" title={file.name}>{file.name}</span>
                          <span className="block text-[9px] font-mono text-[#A1A1AA] mt-0.5">size: {(file.size / 1024).toFixed(1)} KB</span>
                        </div>

                        {/* Copy Url command */}
                        <div className="mt-3 flex gap-1 bg-white border-t border-zinc-100 p-1">
                          <button
                            onClick={() => {
                              navigator.clipboard.writeText(file.url);
                              alert(`Copied path: ${file.url}\nPaste this in the project cover input!`);
                            }}
                            className="bg-zinc-100 hover:bg-zinc-200 text-black py-1 px-1.5 text-[8px] font-mono font-bold uppercase rounded-sm w-full cursor-pointer"
                          >
                            Copy url
                          </button>
                          <button
                            onClick={() => handleDeleteMediaFile(file.name)}
                            className="bg-red-50 text-red-600 hover:bg-red-100 p-1 rounded-sm cursor-pointer"
                            title="Delete file"
                          >
                            <Trash2 className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-10 bg-zinc-50 border border-zinc-100">
                    <p className="text-zinc-400 text-xs font-mono">Vault folder is empty. Upload your first branding shot assets!</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 7: SEO MANAGEMENT */}
          {activeTab === "marketing" && (
            <div className="space-y-10">
              <div className="border-b border-zinc-100 pb-4">
                <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight">SEO CONFIGURATIONS</h2>
                <p className="text-xs font-semibold text-zinc-500 font-mono uppercase mt-1">Manage Search Engine indexing metadata, title formulations, and OG images.</p>
              </div>

              <form onSubmit={handleSaveSEO} className="space-y-8">
                {/* Home Page SEO */}
                <div className="bg-zinc-50 border border-zinc-200 p-6 space-y-4">
                  <h3 className="font-mono text-xs tracking-wider font-extrabold text-[#71717A] uppercase pb-2 border-b border-zinc-200">
                    Home Page Index SEO
                  </h3>
                  <div>
                    <label className="block text-[10px] font-mono text-zinc-400 uppercase font-black mb-1">Meta Title Tag</label>
                    <input
                      type="text"
                      className="w-full bg-white border border-zinc-300 text-black px-4 py-2.5 text-sm focus:border-black outline-none rounded-sm"
                      value={seoConfig.home?.metaTitle || ""}
                      onChange={(e) => setSeoConfig({
                        ...seoConfig,
                        home: { ...seoConfig.home, metaTitle: e.target.value }
                      })}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-zinc-400 uppercase font-black mb-1">Meta Description</label>
                    <textarea
                      rows={2}
                      className="w-full bg-white border border-zinc-300 text-black px-4 py-2.5 text-sm focus:border-black outline-none rounded-sm resize-none"
                      value={seoConfig.home?.metaDescription || ""}
                      onChange={(e) => setSeoConfig({
                        ...seoConfig,
                        home: { ...seoConfig.home, metaDescription: e.target.value }
                      })}
                      required
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono text-zinc-400 uppercase font-black mb-1">Open Graph Image (Social Cover)</label>
                      <input
                        type="text"
                        className="w-full bg-white border border-zinc-300 text-black px-4 py-2.5 text-xs focus:border-black outline-none rounded-sm font-mono"
                        value={seoConfig.home?.openGraphImage || ""}
                        onChange={(e) => setSeoConfig({
                          ...seoConfig,
                          home: { ...seoConfig.home, openGraphImage: e.target.value }
                        })}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono text-zinc-400 uppercase font-black mb-1">Keywords Tags (Comma separated)</label>
                      <input
                        type="text"
                        className="w-full bg-white border border-zinc-300 text-black px-4 py-2.5 text-xs focus:border-black outline-none rounded-sm font-mono"
                        value={seoConfig.home?.keywords || ""}
                        onChange={(e) => setSeoConfig({
                          ...seoConfig,
                          home: { ...seoConfig.home, keywords: e.target.value }
                        })}
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={loadingAction}
                    className="bg-black hover:bg-zinc-800 text-white font-mono text-xs uppercase tracking-widest px-8 py-4 font-bold flex items-center gap-1.5 cursor-pointer disabled:bg-zinc-600"
                  >
                    <Save className="h-4 w-4" />
                    <span>Publish Meta Settings</span>
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* TAB 8: INBOUND CLIENT BRIEF MESSAGES */}
          {activeTab === "messages" && (
            <div className="space-y-10">
              <div className="border-b border-zinc-100 pb-4">
                <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight">INBOUND CLIENT BRIEF INBOX</h2>
                <p className="text-xs font-semibold text-zinc-500 font-mono uppercase mt-1">Review contact requests, toggle read tags, inspect budgets and project objectives.</p>
              </div>

              {messages.length > 0 ? (
                <div className="border border-zinc-200 bg-zinc-50 divide-y divide-zinc-200">
                  {messages.map((msg) => (
                    <div 
                      key={msg.id} 
                      className={`p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all ${
                        msg.read ? "bg-white opacity-70" : "bg-electric/5 border-l-4 border-l-electric"
                      }`}
                    >
                      <div className="space-y-1.5 flex-grow truncate">
                        <div className="flex items-center gap-2 flex-wrap">
                          <strong className="text-sm font-extrabold text-black">{msg.name}</strong>
                          <span className="text-[10px] font-mono bg-zinc-100 px-2 py-0.5 border border-zinc-200 rounded-sm font-semibold">{msg.projectType}</span>
                          <span className="text-[10px] font-mono bg-zinc-100 text-electric font-semibold px-2 py-0.5 border border-zinc-200 rounded-sm">{msg.budgetRange}</span>
                        </div>
                        <p className="text-xs text-zinc-500 font-medium font-mono">Mail: <a href={`mailto:${msg.email}`} className="underline hover:text-electric">{msg.email}</a> | Tel: {msg.phone || "None"}</p>
                        <p className="text-xs text-zinc-600 truncate max-w-xl italic mt-1 font-normal">"{msg.message || "No notes provided"}"</p>
                      </div>

                      {/* Msg actions */}
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          onClick={() => setActiveMsg(msg)}
                          className="bg-black text-white hover:bg-zinc-800 text-[10px] font-mono font-bold uppercase tracking-wider py-1.5 px-3 rounded-sm cursor-pointer"
                        >
                          View details
                        </button>
                        <button
                          onClick={() => toggleMessageRead(msg.id, msg.read)}
                          className={`p-1.5 rounded cursor-pointer ${
                            msg.read ? "text-zinc-400 hover:text-black hover:bg-zinc-200" : "text-electric hover:bg-electric/10"
                          }`}
                          title={msg.read ? "Mark Unread" : "Mark Read"}
                        >
                          <Check className="h-4 w-4 stroke-[3]" />
                        </button>
                        <button
                          onClick={() => handleDeleteMessage(msg.id)}
                          className="p-1.5 text-red-500 hover:text-red-700 hover:bg-red-50 rounded cursor-pointer"
                          title="Delete message"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 bg-zinc-50 border border-zinc-100 rounded-sm">
                  <MessageSquare className="h-8 w-8 text-zinc-300 mx-auto mb-4" />
                  <h3 className="text-sm font-bold text-black uppercase tracking-wider">Inboxes Clear</h3>
                  <p className="text-xs text-zinc-500 mt-1">No project audits requested as of this moment.</p>
                </div>
              )}
            </div>
          )}

        </div>
      </div>

      {/* INDIVIDUAL CLIENT MESSAGE VIEW OVERLAY MODAL */}
      <AnimatePresence>
        {activeMsg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 p-4 flex items-center justify-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white text-black max-w-xl w-full p-8 rounded-sm shadow-2xl relative"
            >
              <button
                onClick={() => setActiveMsg(null)}
                className="absolute top-6 right-6 text-zinc-400 hover:text-black cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <h3 className="text-lg font-black tracking-tight uppercase border-b border-zinc-100 pb-4 mb-6">Client Brief Diagnostic</h3>
              
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-xs font-mono">
                  <div>
                    <span className="text-[9px] text-[#A1A1AA] font-bold block uppercase">Sender</span>
                    <strong className="text-black text-sm block mt-1 font-semibold">{activeMsg.name}</strong>
                  </div>
                  <div>
                    <span className="text-[9px] text-[#A1A1AA] font-bold block uppercase">Submitted</span>
                    <span className="text-zinc-600 block mt-1 font-semibold">{new Date(activeMsg.submittedAt).toLocaleString()}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs font-mono">
                  <div>
                    <span className="text-[9px] text-[#A1A1AA] font-bold block uppercase">Email</span>
                    <a href={`mailto:${activeMsg.email}`} className="text-zinc-600 underline hover:text-electric block mt-1 font-semibold break-all">{activeMsg.email}</a>
                  </div>
                  <div>
                    <span className="text-[9px] text-[#A1A1AA] font-bold block uppercase">Phone</span>
                    <span className="text-zinc-600 block mt-1 font-semibold">{activeMsg.phone || "Not specified"}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs font-mono border-t border-zinc-100 pt-4">
                  <div>
                    <span className="text-[9px] text-[#A1A1AA] font-bold block uppercase">Project Type</span>
                    <span className="inline-block bg-zinc-100 px-2 py-0.5 border text-black font-semibold uppercase font-mono tracking-wider mt-1 rounded-sm">{activeMsg.projectType}</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-[#A1A1AA] font-bold block uppercase">Budget Scope</span>
                    <span className="inline-block bg-zinc-100 px-2 py-0.5 border text-electric font-semibold uppercase font-mono tracking-wider mt-1 rounded-sm">{activeMsg.budgetRange}</span>
                  </div>
                </div>

                <div className="border-t border-zinc-100 pt-4">
                  <span className="text-[9px] text-[#A1A1AA] font-bold block uppercase mb-2">Project Vision Notes</span>
                  <p className="text-zinc-700 bg-zinc-50 border border-zinc-100 p-4 font-mono text-xs leading-relaxed max-h-40 overflow-y-auto whitespace-pre-line text-left">
                    {activeMsg.message || "No custom vision notes entered."}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex justify-end">
                <button
                  onClick={() => setActiveMsg(null)}
                  className="bg-black hover:bg-zinc-800 text-white font-mono text-[10px] uppercase tracking-widest px-6 py-3 font-extrabold cursor-pointer"
                >
                  Close Inspection
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
