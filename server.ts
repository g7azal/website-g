import express from "express";
import path from "path";
import fs from "fs";
import crypto from "crypto";
import { createServer as createViteServer } from "vite";

const app = express();
const PORT = 3000;

// Body parser limits to support base64 imagery
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

// Paths
const DB_FILE = path.join(process.cwd(), "db.json");
const UPLOADS_DIR = path.join(process.cwd(), "public", "uploads");

// Ensure upload directory exists
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

// Default Data Seed
const DEFAULT_AUTH = {
  email: "mo7amedg7azal@gmail.com",
  // SHA-256 hash for "ghazal2026"
  passwordHash: "7e58fcfd78465201f621439dd943a45d89ffab62c3814f63a86f1513230f8bed",
};

const DEFAULT_SEO = {
  home: {
    metaTitle: "Ghazal Works Studio | Strategic Branding Systems",
    metaDescription: "Visual identity systems and brand architecture designed with strategic precision for startups and visionary CEOs.",
    openGraphImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
    keywords: "branding, identity system, startup design, logo architecture, swiss design, strategy, swiss precision"
  },
  portfolio: {
    metaTitle: "Studio Portfolio | Selected Works by Ghazal Works",
    metaDescription: "Explore our archive of selected strategic branding, website design, and personal identity projects.",
    openGraphImage: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=1200&q=80",
    keywords: "design portfolio, brand design cases, corporate systems, startup websites, minimal identity"
  }
};

const DEFAULT_CONTENT = {
  hero: {
    headline: "Building Brands That Lead Markets.",
    subheadline: "Strategic branding systems designed to help startups and personal brands communicate with clarity, confidence, and authority.",
  },
  about: {
    title: "About Ghazal Works Studio",
    description: "Ghazal Works Studio is a strategic branding studio helping ambitious businesses create structured visual identities that stand out and scale.\n\nWe combine strategy, positioning, design thinking, and visual execution to create brands that communicate value and build trust. Every brand we build is grounded in severe minimalist discipline, structured architecture, and deep market analysis.",
    founderName: "Mohamed Ghazal",
    mission: "To craft comprehensive, structured visual operating systems that empower industry leaders and high-growth startups to express their true competitive value with precision, clarity, and authority.",
    philosophy: "We reject decoration. Design is a structural system. To create a premium brand, you do not add decorative fluff—you uncover the strategic essence and display it with unyielding typographic clarity and Swiss Swiss-inspired structural order.",
    values: [
      "Rigorous Strategy First",
      "Modern Swiss Typographic Precision",
      "Structural Scale and Simplicity",
      "Extreme Executive Presence"
    ]
  },
  footer: {
    logoText: "GHAZAL WORKS",
    description: "A strategic branding and visual operating systems studio for emerging startups and design-conscious leaders.",
    email: "mo7amedg7azal@gmail.com",
    socialLinks: {
      instagram: "https://instagram.com/ghazalworks",
      linkedin: "https://linkedin.com/in/mohamedghazal",
      behance: "https://behance.net/mohamedghazal"
    },
    copyright: "© 2026 Ghazal Works Studio. All rights reserved."
  }
};

const DEFAULT_SERVICES = [
  {
    id: "s1",
    title: "Brand Identity Design",
    description: "Comprehensive visual systems designed to represent your positioning across physical and digital surfaces.",
    bullets: ["Logo Architecture System", "Typographic & Color Rules", "Brand Style Guide Book", "Stationery & Collateral Templates"],
    icon: "Layers",
    order: 1
  },
  {
    id: "s2",
    title: "Brand Strategy & Research",
    description: "Rigorous diagnostic research and positioning workshops to claim an uncontested category leadership space.",
    bullets: ["Competitor & Market Landscape Audit", "Value Proposition Positioning", "Brand Voice & Verbal Tone Guidelines", "Architecture Structuring"],
    icon: "Target",
    order: 2
  },
  {
    id: "s3",
    title: "Social Media Systems",
    description: "Grid-perfect layout templates and visual systems designed for high-end digital publishing on all channels.",
    bullets: ["Aesthetic Layout Frameworks", "Stretched Typographic Systems", "Interactive Story Blueprints", "Motion Directives"],
    icon: "Hexagon",
    order: 3
  },
  {
    id: "s4",
    title: "Personal Branding Identity",
    description: "C-Suite, founder, and executive style consulting and identity frameworks that project intellectual authority.",
    bullets: ["Founder Presence Audit", "Executive Stationary & Assets", "Structured Newsletter Styling", "Aesthetic Profile Architecture"],
    icon: "User",
    order: 4
  },
  {
    id: "s5",
    title: "High-End Website Design",
    description: "Immersive, lightning-fast digital portfolios and strategic landing pages built with extreme editorial care.",
    bullets: ["Figma Design Systems", "Interactive Storyboard Mockups", "Responsive Typography Scaling", "Visual Rhythm Layouts"],
    icon: "AppWindow",
    order: 5
  }
];

const DEFAULT_PROCESS_STEPS = [
  { id: "p1", stepNumber: "01", title: "Research & Audit", description: "Analyzing target demographics, competitor flaws, and market opportunities to define clear operational boundaries.", order: 1 },
  { id: "p2", stepNumber: "02", title: "Strategy Formulation", description: "Mapping out core pillars of the brand mission, defining key visual metrics, and framing your unique strategic hook.", order: 2 },
  { id: "p3", stepNumber: "03", title: "Core Positioning", description: "Crafting the verbal and physical foundation on which the visual operating system resides.", order: 3 },
  { id: "p4", stepNumber: "04", title: "Concept Development", description: "Exploring raw visual routes, typography pairings, and abstract geometric systems under Swiss Design principles.", order: 4 },
  { id: "p5", stepNumber: "05", title: "Visual Operating System", description: "Flesh-out of selected creative path into fully engineered templates, guidelines, color specifications, and hierarchy rules.", order: 5 },
  { id: "p6", stepNumber: "06", title: "Execution & Handoff", description: "Publishing dynamic assets, guidelines, and offering advisory support for onboarding and long-term brand execution.", order: 6 }
];

const DEFAULT_PROJECTS = [
  {
    id: "proj1",
    title: "Aether Capital",
    clientName: "Aether Ventures LLC",
    category: "Branding",
    description: "Complete visual identity and bespoke presentation layout system designed for an early-stage deep tech venture firm managing over $150M. Inspired by pure Swiss Typography, we established an ultra-high contrast grid system using an obsidian black and titanium white primary color palette paired with deep electric blue secondary elements.",
    coverImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=1200&q=80"
    ],
    deliverables: ["Visual Identity System", "Brand Book Design", "Pitch Deck Template", "Corporate Website Layout"],
    projectDate: "March 2026",
    behanceLink: "https://behance.net/gallery/aether",
    externalLinks: ["https://aether.capital"],
    featured: true,
    order: 1
  },
  {
    id: "proj2",
    title: "Chronos AI",
    clientName: "Chronos Labs Inc.",
    category: "Websites",
    description: "High-end product landing page and interactive vector graphical system representing Chronos AI's foundational time-series intelligence models. We created custom procedural grid illustrations and a hyper-minimal responsive web presence celebrating negative space, keeping the layout perfectly crisp at ultra-wide and mobile scales.",
    coverImage: "https://images.unsplash.com/photo-1541462608141-2ff030de4a24?auto=format&fit=crop&w=1200&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80"
    ],
    deliverables: ["Interactive Product Website", "Procedural SVG Assets", "Typography Styling", "Design Token Library"],
    projectDate: "May 2026",
    behanceLink: "https://behance.net/gallery/chronos",
    externalLinks: ["https://chronostempus.ai"],
    featured: true,
    order: 2
  },
  {
    id: "proj3",
    title: "Nora Al-Mansoori",
    clientName: "Nora Executive Advisory",
    category: "Personal Brands",
    description: "A complete personal identity conceptual blueprint and thought-leadership layout design for Nora Al-Mansoori, a prominent corporate restructuring partner based in Dubai. We engineered professional guidelines, business cards in premium letterpress paper, and strategic newsletter designs emphasizing executive stature and visual authority.",
    coverImage: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=1200&q=80",
    galleryImages: [],
    deliverables: ["Personal Branding Book", "Advisory Identity Guidelines", "Premium Letterpress Cards", "Structured Content Templates"],
    projectDate: "April 2026",
    behanceLink: "https://behance.net/gallery/nora-mansoori",
    externalLinks: [],
    featured: false,
    order: 3
  }
];

const DEFAULT_TESTIMONIALS = [
  {
    id: "t1",
    name: "Tariq Al-Sabah",
    position: "Managing Partner",
    company: "Aether Capital",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&h=300&q=80",
    review: "Ghazal Works operates unlike other agencies. They did not show us colors or fluffy slogans; they built a rigid, hyper-functional visual system that fits our strategy like a hand in a glove. Our founders and co-investors immediately took note of our elevated presentation standards."
  },
  {
    id: "t2",
    name: "Sarah Chen",
    position: "VP of Product",
    company: "Chronos Labs Inc.",
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&h=300&q=80",
    review: "Mohamed Ghazal and his team delivered our landing page with absolute perfection. From precise editorial alignments to gorgeous modern typography, the website looks and acts like an award-winning editorial canvas. An absolute blueprint of high-end Swiss engineering."
  }
];

// In-Memory active admin sessions
const ACTIVE_SESSIONS = new Set<string>();

// Data read/write state helper
interface AppDatabase {
  admin: typeof DEFAULT_AUTH;
  seo: typeof DEFAULT_SEO;
  content: typeof DEFAULT_CONTENT;
  services: typeof DEFAULT_SERVICES;
  processSteps: typeof DEFAULT_PROCESS_STEPS;
  projects: typeof DEFAULT_PROJECTS;
  testimonials: typeof DEFAULT_TESTIMONIALS;
  messages: Array<any>;
  analytics: {
    visitors: number;
    portfolioViews: number;
    contactSubmissions: number;
    popularProjects: Record<string, number>;
  };
}

let db: AppDatabase;

function readDB(): AppDatabase {
  try {
    if (fs.existsSync(DB_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(DB_FILE, "utf-8"));
      // Extend or fill missing keys safely
      db = {
        admin: parsed.admin || DEFAULT_AUTH,
        seo: parsed.seo || DEFAULT_SEO,
        content: parsed.content || DEFAULT_CONTENT,
        services: parsed.services || DEFAULT_SERVICES,
        processSteps: parsed.processSteps || DEFAULT_PROCESS_STEPS,
        projects: parsed.projects || DEFAULT_PROJECTS,
        testimonials: parsed.testimonials || DEFAULT_TESTIMONIALS,
        messages: parsed.messages || [],
        analytics: parsed.analytics || { visitors: 0, portfolioViews: 0, contactSubmissions: 0, popularProjects: {} },
      };
    } else {
      db = {
        admin: DEFAULT_AUTH,
        seo: DEFAULT_SEO,
        content: DEFAULT_CONTENT,
        services: DEFAULT_SERVICES,
        processSteps: DEFAULT_PROCESS_STEPS,
        projects: DEFAULT_PROJECTS,
        testimonials: DEFAULT_TESTIMONIALS,
        messages: [],
        analytics: { visitors: 341, portfolioViews: 1205, contactSubmissions: 4, popularProjects: { "proj1": 154, "proj2": 95, "proj3": 44 } },
      };
      writeDB(db);
    }
  } catch (err) {
    console.error("Error reading db.json, falling back", err);
    db = {
      admin: DEFAULT_AUTH,
      seo: DEFAULT_SEO,
      content: DEFAULT_CONTENT,
      services: DEFAULT_SERVICES,
      processSteps: DEFAULT_PROCESS_STEPS,
      projects: DEFAULT_PROJECTS,
      testimonials: DEFAULT_TESTIMONIALS,
      messages: [],
      analytics: { visitors: 341, portfolioViews: 1205, contactSubmissions: 4, popularProjects: { "proj1": 154, "proj2": 95, "proj3": 44 } },
    };
  }
  return db;
}

function writeDB(data: AppDatabase) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), "utf-8");
  } catch (err) {
    console.error("Error writing db.json", err);
  }
}

// Read database at load
readDB();

// Middlewares
const requireAdmin = (req: any, res: any, next: any) => {
  const token = req.headers["x-admin-token"];
  if (token && ACTIVE_SESSIONS.has(token)) {
    next();
  } else {
    res.status(401).json({ error: "Unauthorized access" });
  }
};

// --- API ENDPOINTS ---

// 1. AUTH
app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required" });
  }

  // Hash the incoming password in the same way (SHA-256)
  const incomingHash = crypto.createHash("sha256").update(password).digest("hex");
  const storedAuth = db.admin;

  if (email.toLowerCase() === storedAuth.email.toLowerCase() && incomingHash === storedAuth.passwordHash) {
    const token = crypto.randomBytes(32).toString("hex");
    ACTIVE_SESSIONS.add(token);
    return res.json({ token, email: storedAuth.email, success: true });
  } else {
    return res.status(401).json({ error: "Invalid admin email or password" });
  }
});

app.post("/api/auth/logout", (req, res) => {
  const token = req.headers["x-admin-token"] as string;
  if (token) {
    ACTIVE_SESSIONS.delete(token);
  }
  res.json({ success: true });
});

app.get("/api/auth/session", (req, res) => {
  const token = req.headers["x-admin-token"] as string;
  if (token && ACTIVE_SESSIONS.has(token)) {
    res.json({ authenticated: true, email: db.admin.email });
  } else {
    res.json({ authenticated: false });
  }
});

// 2. SEO
app.get("/api/seo", (req, res) => {
  res.json(db.seo);
});

app.put("/api/seo", requireAdmin, (req, res) => {
  db.seo = { ...db.seo, ...req.body };
  writeDB(db);
  res.json({ success: true, seo: db.seo });
});

// 3. CONTENT
app.get("/api/content", (req, res) => {
  res.json(db.content);
});

app.put("/api/content", requireAdmin, (req, res) => {
  db.content = { ...db.content, ...req.body };
  writeDB(db);
  res.json({ success: true, content: db.content });
});

// 4. SERVICES
app.get("/api/services", (req, res) => {
  res.json(db.services);
});

app.post("/api/services", requireAdmin, (req, res) => {
  const newService = {
    id: `s_${Date.now()}`,
    title: req.body.title || "New Service",
    description: req.body.description || "",
    bullets: Array.isArray(req.body.bullets) ? req.body.bullets : [],
    icon: req.body.icon || "Layers",
    order: db.services.length + 1
  };
  db.services.push(newService);
  writeDB(db);
  res.json({ success: true, service: newService });
});

app.put("/api/services/:id", requireAdmin, (req, res) => {
  const { id } = req.params;
  const index = db.services.findIndex((s) => s.id === id);
  if (index !== -1) {
    db.services[index] = { ...db.services[index], ...req.body, id }; // retain original id
    writeDB(db);
    res.json({ success: true, service: db.services[index] });
  } else {
    res.status(404).json({ error: "Service not found" });
  }
});

app.delete("/api/services/:id", requireAdmin, (req, res) => {
  db.services = db.services.filter((s) => s.id !== req.params.id);
  writeDB(db);
  res.json({ success: true });
});

app.post("/api/services/reorder", requireAdmin, (req, res) => {
  const { orderedIds } = req.body;
  if (Array.isArray(orderedIds)) {
    db.services.forEach((s) => {
      const idx = orderedIds.indexOf(s.id);
      if (idx !== -1) s.order = idx + 1;
    });
    db.services.sort((a, b) => a.order - b.order);
    writeDB(db);
    res.json({ success: true, services: db.services });
  } else {
    res.status(400).json({ error: "Invalid ordered list" });
  }
});

// 5. PROCESS
app.get("/api/process", (req, res) => {
  res.json(db.processSteps);
});

app.put("/api/process", requireAdmin, (req, res) => {
  if (Array.isArray(req.body)) {
    db.processSteps = req.body;
    writeDB(db);
    res.json({ success: true, processSteps: db.processSteps });
  } else {
    res.status(400).json({ error: "Invalid data format" });
  }
});

// 6. PORTFOLIO
app.get("/api/projects", (req, res) => {
  res.json(db.projects);
});

app.post("/api/projects", requireAdmin, (req, res) => {
  const newProject = {
    id: `proj_${Date.now()}`,
    title: req.body.title || "Untitled Project",
    clientName: req.body.clientName || "",
    category: req.body.category || "Branding",
    description: req.body.description || "",
    coverImage: req.body.coverImage || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
    galleryImages: Array.isArray(req.body.galleryImages) ? req.body.galleryImages : [],
    deliverables: Array.isArray(req.body.deliverables) ? req.body.deliverables : [],
    projectDate: req.body.projectDate || "2026",
    behanceLink: req.body.behanceLink || "",
    externalLinks: Array.isArray(req.body.externalLinks) ? req.body.externalLinks : [],
    featured: req.body.featured === true,
    order: db.projects.length + 1
  };
  db.projects.push(newProject);
  writeDB(db);
  res.json({ success: true, project: newProject });
});

app.put("/api/projects/:id", requireAdmin, (req, res) => {
  const { id } = req.params;
  const index = db.projects.findIndex((p) => p.id === id);
  if (index !== -1) {
    db.projects[index] = { ...db.projects[index], ...req.body, id };
    writeDB(db);
    res.json({ success: true, project: db.projects[index] });
  } else {
    res.status(404).json({ error: "Project not found" });
  }
});

app.delete("/api/projects/:id", requireAdmin, (req, res) => {
  db.projects = db.projects.filter((p) => p.id !== req.params.id);
  writeDB(db);
  res.json({ success: true });
});

app.post("/api/projects/reorder", requireAdmin, (req, res) => {
  const { orderedIds } = req.body;
  if (Array.isArray(orderedIds)) {
    db.projects.forEach((p) => {
      const idx = orderedIds.indexOf(p.id);
      if (idx !== -1) p.order = idx + 1;
    });
    db.projects.sort((a, b) => a.order - b.order);
    writeDB(db);
    res.json({ success: true, projects: db.projects });
  } else {
    res.status(400).json({ error: "Invalid ordered list" });
  }
});

// 7. TESTIMONIALS
app.get("/api/testimonials", (req, res) => {
  res.json(db.testimonials);
});

app.post("/api/testimonials", requireAdmin, (req, res) => {
  const newTestimonial = {
    id: `t_${Date.now()}`,
    name: req.body.name || "Anonymous",
    position: req.body.position || "",
    company: req.body.company || "",
    photo: req.body.photo || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&h=300&q=80",
    review: req.body.review || ""
  };
  db.testimonials.push(newTestimonial);
  writeDB(db);
  res.json({ success: true, testimonial: newTestimonial });
});

app.put("/api/testimonials/:id", requireAdmin, (req, res) => {
  const { id } = req.params;
  const index = db.testimonials.findIndex((t) => t.id === id);
  if (index !== -1) {
    db.testimonials[index] = { ...db.testimonials[index], ...req.body, id };
    writeDB(db);
    res.json({ success: true, testimonial: db.testimonials[index] });
  } else {
    res.status(404).json({ error: "Testimonial not found" });
  }
});

app.delete("/api/testimonials/:id", requireAdmin, (req, res) => {
  db.testimonials = db.testimonials.filter((t) => t.id !== req.params.id);
  writeDB(db);
  res.json({ success: true });
});

// 8. CONTACT SUBMISSIONS
app.get("/api/messages", requireAdmin, (req, res) => {
  res.json(db.messages);
});

app.post("/api/messages", (req, res) => {
  const { name, email, phone, projectType, budgetRange, message } = req.body;
  if (!name || !email) {
    return res.status(400).json({ error: "Name and email are required" });
  }

  const newMessage = {
    id: `m_${Date.now()}`,
    name,
    email,
    phone: phone || "",
    projectType: projectType || "Not Specified",
    budgetRange: budgetRange || "Not Specified",
    message: message || "",
    submittedAt: new Date().toISOString(),
    read: false,
  };

  db.messages.unshift(newMessage); // put new submissions first
  db.analytics.contactSubmissions += 1;
  writeDB(db);

  // In a real server this sends an email to mo7amedg7azal@gmail.com
  console.log(`[EMAIL DISPATCH] sending submission from ${name} to mo7amedg7azal@gmail.com`);

  res.json({ success: true, message: newMessage });
});

app.put("/api/messages/:id/read", requireAdmin, (req, res) => {
  const { id } = req.params;
  const { read } = req.body;
  const index = db.messages.findIndex((m) => m.id === id);
  if (index !== -1) {
    db.messages[index].read = read === true;
    writeDB(db);
    res.json({ success: true, message: db.messages[index] });
  } else {
    res.status(404).json({ error: "Message not found" });
  }
});

app.delete("/api/messages/:id", requireAdmin, (req, res) => {
  db.messages = db.messages.filter((m) => m.id !== req.params.id);
  writeDB(db);
  res.json({ success: true });
});

// 9. ANALYTICS & TRACKING
app.get("/api/analytics", requireAdmin, (req, res) => {
  res.json({
    visitors: db.analytics.visitors,
    portfolioViews: db.analytics.portfolioViews,
    contactSubmissions: db.analytics.contactSubmissions,
    popularProjects: Object.entries(db.analytics.popularProjects || {}).map(([id, views]) => {
      const proj = db.projects.find((p) => p.id === id);
      return {
        id,
        title: proj ? proj.title : "Unknown Project",
        views,
      };
    }).sort((a, b) => b.views - a.views),
  });
});

app.post("/api/analytics/track", (req, res) => {
  const { type, projectId } = req.body;
  if (type === "visitor") {
    db.analytics.visitors += 1;
  } else if (type === "portfolio_view") {
    db.analytics.portfolioViews += 1;
    if (projectId) {
      if (!db.analytics.popularProjects) {
        db.analytics.popularProjects = {};
      }
      db.analytics.popularProjects[projectId] = (db.analytics.popularProjects[projectId] || 0) + 1;
    }
  }
  writeDB(db);
  res.json({ success: true });
});

// 10. MEDIA LIBRARY - UPLOAD, VIEW, DELETE
app.get("/api/media", requireAdmin, (req, res) => {
  try {
    const files = fs.readdirSync(UPLOADS_DIR);
    const list = files.map((file) => {
      const stats = fs.statSync(path.join(UPLOADS_DIR, file));
      return {
        name: file,
        url: `/uploads/${file}`,
        size: stats.size,
        createdAt: stats.birthtime.toISOString(),
      };
    });
    res.json(list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
  } catch (err) {
    res.status(500).json({ error: "Failed to load media assets" });
  }
});

app.post("/api/media/upload", requireAdmin, (req, res) => {
  const { name, data } = req.body; // e.g. { name: "design.png", data: "data:image/png;base64,..." }
  if (!name || !data) {
    return res.status(400).json({ error: "File name and base64 data are required" });
  }

  try {
    const base64Data = data.replace(/^data:image\/\w+;base64,/, "");
    const buffer = Buffer.from(base64Data, "base64");

    // Clean filename to prevent path traversal
    const fileExt = path.extname(name) || ".png";
    const baseName = path.basename(name, fileExt).replace(/[^a-zA-Z0-9_-]/g, "_");
    const uniqueName = `${baseName}_${Date.now()}${fileExt}`;
    const filePath = path.join(UPLOADS_DIR, uniqueName);

    fs.writeFileSync(filePath, buffer);
    res.json({ success: true, url: `/uploads/${uniqueName}`, name: uniqueName });
  } catch (err) {
    console.error("Failed to upload image", err);
    res.status(450).json({ error: "Failed to write media file to disk" });
  }
});

app.delete("/api/media/:name", requireAdmin, (req, res) => {
  const { name } = req.params;
  const filePath = path.join(UPLOADS_DIR, name);
  try {
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
      res.json({ success: true });
    } else {
      res.status(404).json({ error: "Media file not found" });
    }
  } catch (err) {
    res.status(500).json({ error: "Failed to delete media file" });
  }
});


// Serve built web-app in production, compile assets in dev
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    // Serve our uploads statically in production
    app.use("/uploads", express.static(UPLOADS_DIR));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Ghazal Works Studio container active on http://0.0.0.0:${PORT}`);
  });
}

startServer();
