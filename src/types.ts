export interface Project {
  id: string;
  title: string;
  clientName: string;
  category: "Branding" | "Logos" | "Social Media" | "Websites" | "Personal Brands" | string;
  description: string;
  coverImage: string;
  galleryImages: string[];
  deliverables: string[];
  projectDate: string;
  behanceLink: string;
  externalLinks: string[];
  featured: boolean;
  order: number;
}

export interface Testimonial {
  id: string;
  name: string;
  position: string;
  company: string;
  photo: string;
  review: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  bullets: string[];
  icon: string;
  order: number;
}

export interface ProcessStep {
  id: string;
  stepNumber: string;
  title: string;
  description: string;
  order: number;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  projectType: string;
  budgetRange: string;
  message: string;
  submittedAt: string;
  read: boolean;
}

export interface SEOConfig {
  metaTitle: string;
  metaDescription: string;
  openGraphImage: string;
  keywords: string;
}

export interface WebsiteContent {
  hero: {
    headline: string;
    subheadline: string;
  };
  about: {
    title: string;
    description: string;
    founderName: string;
    mission: string;
    values: string[];
    philosophy: string;
  };
  footer: {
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
}

export interface AnalyticsStats {
  visitors: number;
  portfolioViews: number;
  contactSubmissions: number;
  popularProjects: Array<{
    id: string;
    title: string;
    views: number;
  }>;
}
