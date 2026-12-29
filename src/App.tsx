import { useEffect } from "react";
import { Routes, Route, useLocation, Outlet } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import ScrollToTopButton from "./components/ScrollToTopButton";
import WhatsAppFab from "./components/WhatsAppFab";
import CookieConsent from "./components/CookieConsent";
import Canonical from "./components/Canonical";
import { Toaster } from "@/components/ui/sonner";
import { useReveal } from "@/hooks/use-reveal";
import { captureReferral } from "@/lib/referral";

import HeroSection from "./components/HeroSection";
import TestimonialsSection from "./components/TestimonialsSection";
import PainSection from "./components/PainSection";
import ServicesSection from "./components/ServicesSection";
import SolutionsSection from "./components/SolutionsSection";
import ProcessSection from "./components/ProcessSection";
import InfraSection from "./components/InfraSection";
import FAQSection from "./components/FAQSection";
import CEOSection from "./components/CEOSection";
import ContactForm from "./components/ContactForm";

import WhatsUpLeadsPage from "./pages/WhatsUpLeadsPage";
import FigchatPage from "./pages/FigchatPage";
import ProductFeaturesPage from "./pages/ProductFeaturesPage";
// Portal S4A: página mantida em src/pages/PortalS4APage.tsx, fora do ar por enquanto.
// Para recolocar: importar a página, adicionar <Route path="/portal-s4a" .../> e o link no Footer.
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage";
import TermsOfUsePage from "./pages/TermsOfUsePage";
import PartnerPage from "./pages/PartnerPage";
import AdminReferralsPage from "./pages/AdminReferralsPage";
import NotFound from "./pages/NotFound";

const MainLayout = () => (
  <>
    <a
      href="#conteudo"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:text-ink"
    >
      Pular para o conteúdo
    </a>
    <Navbar />
    <main id="conteudo">
      <Outlet />
    </main>
    <Footer />
    <ScrollToTopButton />
    <WhatsAppFab />
  </>
);

const Home = () => {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;
    const element = document.getElementById(location.hash.substring(1));
    if (element) element.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [location]);

  return (
    <>
      <HeroSection />
      <TestimonialsSection />
      <PainSection />
      <ServicesSection />
      <SolutionsSection />
      <ProcessSection />
      <InfraSection />
      <FAQSection />
      <CEOSection />
      <ContactForm />
    </>
  );
};

function App() {
  const location = useLocation();
  useReveal(`${location.pathname}${location.hash}`);

  useEffect(() => {
    captureReferral(location.search);
  }, [location.search]);

  useEffect(() => {
    if (location.hash) return;
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [location.pathname, location.hash]);

  return (
    <>
      <ScrollToTop />
      <Canonical />
      <CookieConsent />
      <Toaster
        richColors
        position="top-right"
        toastOptions={{ classNames: { success: "bg-signal text-white border-signal-dark" } }}
      />
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/whatsupleads" element={<WhatsUpLeadsPage />} />
          <Route path="/figchat" element={<FigchatPage />} />
          <Route
            path="/figchat/funcionalidades"
            element={<ProductFeaturesPage product="figchat" />}
          />
          <Route
            path="/whatsupleads/funcionalidades"
            element={<ProductFeaturesPage product="whatsupleads" />}
          />
          <Route path="/parceiro" element={<PartnerPage />} />
          <Route path="/admin/indicacoes" element={<AdminReferralsPage />} />
          <Route path="/termos-de-uso" element={<TermsOfUsePage />} />
          <Route path="/politica-de-privacidade" element={<PrivacyPolicyPage />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
