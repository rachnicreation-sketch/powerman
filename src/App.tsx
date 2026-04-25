import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import Offres from "./pages/Offres.tsx";
import OffreDetails from "./pages/OffreDetails.tsx";
import AboutPage from "./pages/AboutPage.tsx";
import ServicesPage from "./pages/ServicesPage.tsx";
import ServiceDetails from "./pages/ServiceDetails.tsx";
import ContactPage from "./pages/ContactPage.tsx";
import ObjectifsPage from "./pages/ObjectifsPage.tsx";
import PartenairesPage from "./pages/PartenairesPage.tsx";
import AnnouncementsPage from "./pages/AnnouncementsPage.tsx";
import NotFound from "./pages/NotFound.tsx";
import { ScrollToTop } from "./components/ScrollToTop.tsx";

// Admin Imports
import Login from "./pages/admin/Login.tsx";
import AdminLayout from "./components/AdminLayout.tsx";
import Dashboard from "./pages/admin/Dashboard.tsx";
import ManageJobs from "./pages/admin/ManageJobs.tsx";
import ManageServices from "./pages/admin/ManageServices.tsx";
import ManagePartners from "./pages/admin/ManagePartners.tsx";
import ManageAnnouncements from "./pages/admin/ManageAnnouncements.tsx";
import ManageSettings from "./pages/admin/ManageSettings.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter basename="/powerman">
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/objectifs" element={<ObjectifsPage />} />
          <Route path="/partenaires" element={<PartenairesPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:id" element={<ServiceDetails />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/offres" element={<Offres />} />
          <Route path="/offres/:id" element={<OffreDetails />} />
          <Route path="/annonces" element={<AnnouncementsPage />} />
          
          {/* Admin Routes */}
          <Route path="/admin/login" element={<Login />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="settings" element={<ManageSettings />} />
            <Route path="jobs" element={<ManageJobs />} />
            <Route path="services" element={<ManageServices />} />
            <Route path="partners" element={<ManagePartners />} />
            <Route path="announcements" element={<ManageAnnouncements />} />
          </Route>

          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
