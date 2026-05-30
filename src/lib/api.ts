import { Project, Testimonial, Service, ProcessStep, ContactMessage, WebsiteContent, AnalyticsStats, SEOConfig } from "../types";

// Dynamic API caller targeting local server routes
const getHeaders = () => {
  const token = localStorage.getItem("ghazal_admin_token") || "";
  return {
    "Content-Type": "application/json",
    "x-admin-token": token,
  };
};

export const api = {
  // Auth
  async login(formData: any) {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || "Authentication failed");
    }
    const data = await res.json();
    if (data.token) {
      localStorage.setItem("ghazal_admin_token", data.token);
    }
    return data;
  },

  async logout() {
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
        headers: getHeaders(),
      });
    } catch {}
    localStorage.removeItem("ghazal_admin_token");
  },

  async checkSession() {
    const token = localStorage.getItem("ghazal_admin_token");
    if (!token) return { authenticated: false };
    try {
      const res = await fetch("/api/auth/session", {
        headers: getHeaders(),
      });
      return await res.json();
    } catch {
      return { authenticated: false };
    }
  },

  // SEO
  async getSEO(): Promise<Record<string, SEOConfig>> {
    const res = await fetch("/api/seo");
    return res.json();
  },

  async updateSEO(data: Record<string, SEOConfig>) {
    const res = await fetch("/api/seo", {
      method: "PUT",
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return res.json();
  },

  // Content (Hero, About, Footer)
  async getContent(): Promise<WebsiteContent> {
    const res = await fetch("/api/content");
    return res.json();
  },

  async updateContent(data: any) {
    const res = await fetch("/api/content", {
      method: "PUT",
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return res.json();
  },

  // Services
  async getServices(): Promise<Service[]> {
    const res = await fetch("/api/services");
    return res.json();
  },

  async createService(data: any): Promise<Service> {
    const res = await fetch("/api/services", {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    const result = await res.json();
    return result.service;
  },

  async updateService(id: string, data: any): Promise<Service> {
    const res = await fetch(`/api/services/${id}`, {
      method: "PUT",
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    const result = await res.json();
    return result.service;
  },

  async deleteService(id: string) {
    const res = await fetch(`/api/services/${id}`, {
      method: "DELETE",
      headers: getHeaders(),
    });
    return res.json();
  },

  async reorderServices(orderedIds: string[]): Promise<Service[]> {
    const res = await fetch("/api/services/reorder", {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify({ orderedIds }),
    });
    const result = await res.json();
    return result.services;
  },

  // Process
  async getProcess(): Promise<ProcessStep[]> {
    const res = await fetch("/api/process");
    return res.json();
  },

  async updateProcess(steps: ProcessStep[]): Promise<ProcessStep[]> {
    const res = await fetch("/api/process", {
      method: "PUT",
      headers: getHeaders(),
      body: JSON.stringify(steps),
    });
    const result = await res.json();
    return result.processSteps;
  },

  // Projects
  async getProjects(): Promise<Project[]> {
    const res = await fetch("/api/projects");
    return res.json();
  },

  async createProject(data: any): Promise<Project> {
    const res = await fetch("/api/projects", {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    const result = await res.json();
    return result.project;
  },

  async updateProject(id: string, data: any): Promise<Project> {
    const res = await fetch(`/api/projects/${id}`, {
      method: "PUT",
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    const result = await res.json();
    return result.project;
  },

  async deleteProject(id: string) {
    const res = await fetch(`/api/projects/${id}`, {
      method: "DELETE",
      headers: getHeaders(),
    });
    return res.json();
  },

  async reorderProjects(orderedIds: string[]): Promise<Project[]> {
    const res = await fetch("/api/projects/reorder", {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify({ orderedIds }),
    });
    const result = await res.json();
    return result.projects;
  },

  // Testimonials
  async getTestimonials(): Promise<Testimonial[]> {
    const res = await fetch("/api/testimonials");
    return res.json();
  },

  async createTestimonial(data: any): Promise<Testimonial> {
    const res = await fetch("/api/testimonials", {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    const result = await res.json();
    return result.testimonial;
  },

  async updateTestimonial(id: string, data: any): Promise<Testimonial> {
    const res = await fetch(`/api/testimonials/${id}`, {
      method: "PUT",
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    const result = await res.json();
    return result.testimonial;
  },

  async deleteTestimonial(id: string) {
    const res = await fetch(`/api/testimonials/${id}`, {
      method: "DELETE",
      headers: getHeaders(),
    });
    return res.json();
  },

  // Messages
  async getMessages(): Promise<ContactMessage[]> {
    const res = await fetch("/api/messages", {
      headers: getHeaders(),
    });
    return res.json();
  },

  async submitMessage(data: any) {
    const res = await fetch("/api/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return res.json();
  },

  async markMessageRead(id: string, read: boolean) {
    const res = await fetch(`/api/messages/${id}/read`, {
      method: "PUT",
      headers: getHeaders(),
      body: JSON.stringify({ read }),
    });
    return res.json();
  },

  async deleteMessage(id: string) {
    const res = await fetch(`/api/messages/${id}`, {
      method: "DELETE",
      headers: getHeaders(),
    });
    return res.json();
  },

  // Analytics
  async getAnalytics(): Promise<AnalyticsStats> {
    const res = await fetch("/api/analytics", {
      headers: getHeaders(),
    });
    return res.json();
  },

  async trackAction(type: "visitor" | "portfolio_view", projectId?: string) {
    try {
      await fetch("/api/analytics/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, projectId }),
      });
    } catch {}
  },

  // Media API
  async getMedia(): Promise<Array<{ name: string; url: string; size: number; createdAt: string }>> {
    const res = await fetch("/api/media", {
      headers: getHeaders(),
    });
    return res.json();
  },

  async uploadMedia(name: string, base64Data: string): Promise<{ success: boolean; url: string; name: string }> {
    const res = await fetch("/api/media/upload", {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify({ name, data: base64Data }),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || "Upload failed");
    }
    return res.json();
  },

  async deleteMedia(name: string) {
    const res = await fetch(`/api/media/${name}`, {
      method: "DELETE",
      headers: getHeaders(),
    });
    return res.json();
  },
};
