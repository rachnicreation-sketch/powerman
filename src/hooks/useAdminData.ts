import { useState, useEffect } from "react";
import { initialJobs, Job } from "@/data/jobs";
import { initialServices, Service } from "@/data/services";
import { initialAnnouncements, Announcement } from "@/data/announcements";
import { partners as initialPartners, Partner } from "@/data/partners";
import { initialSettings, SiteSettings } from "@/data/settings";

const STORAGE_KEYS = {
  JOBS: "powerman_jobs_v3",
  SERVICES: "powerman_services_v3",
  PARTNERS: "powerman_partners_v3",
  ANNOUNCEMENTS: "powerman_announcements_v3",
  SETTINGS: "powerman_settings_v3",
};

export const useAdminData = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [partners, setPartners] = useState<Partner[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [settings, setSettings] = useState<SiteSettings>(initialSettings);

  // Load data from localStorage or initial data
  useEffect(() => {
    const storedJobs = localStorage.getItem(STORAGE_KEYS.JOBS);
    const storedServices = localStorage.getItem(STORAGE_KEYS.SERVICES);
    const storedPartners = localStorage.getItem(STORAGE_KEYS.PARTNERS);
    const storedAnnouncements = localStorage.getItem(STORAGE_KEYS.ANNOUNCEMENTS);
    const storedSettings = localStorage.getItem(STORAGE_KEYS.SETTINGS);

    setJobs(storedJobs ? JSON.parse(storedJobs) : initialJobs);
    setServices(storedServices ? JSON.parse(storedServices) : initialServices);
    setPartners(storedPartners ? JSON.parse(storedPartners) : initialPartners);
    setAnnouncements(storedAnnouncements ? JSON.parse(storedAnnouncements) : initialAnnouncements);
    if (storedSettings) setSettings(JSON.parse(storedSettings));
  }, []);

  // Sync to localStorage
  useEffect(() => {
    if (jobs.length > 0) localStorage.setItem(STORAGE_KEYS.JOBS, JSON.stringify(jobs));
  }, [jobs]);

  useEffect(() => {
    if (services.length > 0) localStorage.setItem(STORAGE_KEYS.SERVICES, JSON.stringify(services));
  }, [services]);

  useEffect(() => {
    if (partners.length > 0) localStorage.setItem(STORAGE_KEYS.PARTNERS, JSON.stringify(partners));
  }, [partners]);

  useEffect(() => {
    if (announcements.length > 0) localStorage.setItem(STORAGE_KEYS.ANNOUNCEMENTS, JSON.stringify(announcements));
  }, [announcements]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  }, [settings]);

  // CRUD Operations
  const updateSettings = (newSettings: SiteSettings) => setSettings(newSettings);
  const addJob = (job: Job) => setJobs([job, ...jobs]);
  const removeJob = (id: string) => setJobs(jobs.filter((j) => j.id !== id));

  const updateService = (updatedService: Service) => {
    setServices(services.map((s) => (s.id === updatedService.id ? updatedService : s)));
  };

  const addService = (service: Service) => setServices([...services, service]);
  const removeService = (id: string) => setServices(services.filter((s) => s.id !== id));

  const addPartner = (partner: Partner) => setPartners([...partners, partner]);
  const removePartner = (id: string) => setPartners(partners.filter((p) => p.id !== id));

  const addAnnouncement = (announcement: Announcement) => setAnnouncements([announcement, ...announcements]);
  const removeAnnouncement = (id: string) => setAnnouncements(announcements.filter((a) => a.id !== id));
  const toggleAnnouncement = (id: string) => {
    setAnnouncements(announcements.map(a => a.id === id ? { ...a, isActive: !a.isActive } : a));
  };

  return {
    jobs,
    addJob,
    removeJob,
    services,
    updateService,
    addService,
    removeService,
    partners,
    addPartner,
    removePartner,
    announcements,
    addAnnouncement,
    removeAnnouncement,
    toggleAnnouncement,
    settings,
    updateSettings,
  };
};
