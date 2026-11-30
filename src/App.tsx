import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import type { LandingOverviewData } from '@/types/landing';
import { fetchLandingOverview } from '@/services/landing-api';
import { useLanguage } from '@/i18n/translations';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { HomePage } from '@/pages/HomePage';
import { LegalPage } from '@/pages/LegalPage';

const EMPTY_OVERVIEW: LandingOverviewData = {
  settings: null,
  social: null,
  about: null,
  faqs: [],
  banners: [],
  team: [],
};

export function AppContent(): JSX.Element {
  const { lang, toggleLang, t } = useLanguage();
  const [data, setData] = useState<LandingOverviewData>(EMPTY_OVERVIEW);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    fetchLandingOverview(controller.signal)
      .then((res) => {
        if (!controller.signal.aborted) setData(res);
      })
      .catch(() => {})
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, []);

  const brandName =
    lang === 'ar'
      ? data.settings?.centerNameAr || data.settings?.centerNameEn || t.brandFallback
      : data.settings?.centerNameEn || data.settings?.centerNameAr || t.brandFallback;

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar
        lang={lang}
        onToggleLang={toggleLang}
        logoUrl={data.settings?.navbarLogoUrl}
        brandName={brandName}
      />

      <div className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage lang={lang} data={data} loading={loading} />} />
          <Route
            path="/privacy-policy"
            element={<LegalPage lang={lang} topic="privacy-policy" />}
          />
          <Route path="/terms" element={<LegalPage lang={lang} topic="terms" />} />
          <Route
            path="/refund-policy"
            element={<LegalPage lang={lang} topic="refund-policy" />}
          />
          <Route path="/help" element={<LegalPage lang={lang} topic="help" />} />
          <Route
            path="/account-deletion"
            element={<LegalPage lang={lang} topic="account-deletion" />}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>

      <Footer
        lang={lang}
        logoUrl={data.settings?.footerLogoUrl ?? data.settings?.navbarLogoUrl}
        brandName={brandName}
        socialLinks={data.social?.links ?? []}
      />
    </div>
  );
}

export default function App(): JSX.Element {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
