import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from '@remide/ui';
import PortalLayout from './layouts/PortalLayout';

const HomePage = lazy(() => import('./pages/HomePage'));

// INTEL
const ResearchCatalog = lazy(() => import('./pages/intel/ResearchCatalog'));
const PerspectivesCatalog = lazy(() => import('./pages/intel/PerspectivesCatalog'));
const ExplainsCatalog = lazy(() => import('./pages/intel/ExplainsCatalog'));
const LibraryCatalog = lazy(() => import('./pages/intel/LibraryCatalog'));
const ArchivePage = lazy(() => import('./pages/intel/ArchivePage'));
const ContentDetailPage = lazy(() => import('./pages/intel/ContentDetailPage'));
const LibraryDetailPage = lazy(() => import('./pages/intel/LibraryDetailPage'));

// DATA
const DataHub = lazy(() => import('./pages/data/DataHub'));
const EntitiesPage = lazy(() => import('./pages/data/EntitiesPage'));
const EntityDetailPage = lazy(() => import('./pages/data/EntityDetailPage'));
const JurisdictionsPage = lazy(() => import('./pages/data/JurisdictionsPage'));
const JurisdictionDetailPage = lazy(() => import('./pages/data/JurisdictionDetailPage'));
const StablecoinDetailPage = lazy(() => import('./pages/data/StablecoinDetailPage'));
const CbdcDetailPage = lazy(() => import('./pages/data/CbdcDetailPage'));
const IssuerDetailPage = lazy(() => import('./pages/data/IssuerDetailPage'));
const MapPage = lazy(() => import('./pages/data/MapPage'));
const ReportsCatalog = lazy(() => import('./pages/data/ReportsCatalog'));
const CountryReportPage = lazy(() => import('./pages/data/CountryReportPage'));

// REMIDE
const RemiDeHub = lazy(() => import('./pages/remide/RemiDeHub'));
const HowItWorks = lazy(() => import('./pages/remide/HowItWorks'));
const Marketplace = lazy(() => import('./pages/remide/Marketplace'));
const Alternatives = lazy(() => import('./pages/remide/Alternatives'));
const Participants = lazy(() => import('./pages/remide/Participants'));
const Story = lazy(() => import('./pages/remide/Story'));
const Stakeholders = lazy(() => import('./pages/remide/Stakeholders'));
const FAQ = lazy(() => import('./pages/remide/FAQ'));
const Contact = lazy(() => import('./pages/remide/Contact'));

// Auth
const LoginPage = lazy(() => import('./pages/auth/LoginPage'));
const SignupPage = lazy(() => import('./pages/auth/SignupPage'));
const AuthCallbackPage = lazy(() => import('./pages/auth/AuthCallbackPage'));

// UI — Design System
const DesignSystemLayout = lazy(() => import('./pages/ui/DesignSystemLayout'));
const FoundationsPage = lazy(() => import('./pages/ui/FoundationsPage'));
const AtomsIndex = lazy(() => import('./pages/ui/AtomsIndex'));
const AtomPage = lazy(() => import('./pages/ui/AtomPage'));
const AntonsUiPage = lazy(() => import('./pages/ui/AntonsUiPage'));
const CompositionPage = lazy(() => import('./pages/ui/CompositionPage'));
const TemplatesPage = lazy(() => import('./pages/ui/TemplatesPage'));

// Other
const SearchPage = lazy(() => import('./pages/SearchPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function PageLoader() {
  return (
    <div style={{ padding: 'var(--space-12)', textAlign: 'center' }}>
      <div className="st-spinner" />
    </div>
  );
}

function S({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<PageLoader />}>{children}</Suspense>;
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          {/* Design System — outside portal layout (own shell) */}
          <Route path="/ui" element={<S><DesignSystemLayout /></S>}>
            <Route index element={<Navigate to="/ui/foundations" replace />} />
            <Route path="foundations" element={<S><FoundationsPage /></S>} />
            <Route path="atoms" element={<S><AtomsIndex /></S>} />
            <Route path="atoms/:componentId" element={<S><AtomPage /></S>} />
            <Route path="antons-ui" element={<S><AntonsUiPage /></S>} />
            <Route path="composition" element={<S><CompositionPage /></S>} />
            <Route path="templates" element={<S><TemplatesPage /></S>} />
          </Route>

          <Route element={<PortalLayout />}>
            <Route index element={<S><HomePage /></S>} />

            {/* INTEL — Content */}
            <Route path="research">
              <Route index element={<S><ResearchCatalog /></S>} />
              <Route path=":slug" element={<S><ContentDetailPage /></S>} />
            </Route>
            <Route path="perspectives">
              <Route index element={<S><PerspectivesCatalog /></S>} />
              <Route path=":slug" element={<S><ContentDetailPage /></S>} />
            </Route>
            <Route path="explains">
              <Route index element={<S><ExplainsCatalog /></S>} />
              <Route path=":slug" element={<S><ContentDetailPage /></S>} />
            </Route>
            <Route path="library">
              <Route index element={<S><LibraryCatalog /></S>} />
              <Route path=":slug" element={<S><LibraryDetailPage /></S>} />
            </Route>
            <Route path="archive" element={<S><ArchivePage /></S>} />

            {/* DATA — flat /data/... paths (avoids nested Outlet issues in RR v7) */}
            <Route path="data" element={<S><DataHub /></S>} />
            <Route path="data/entities" element={<S><EntitiesPage /></S>} />
            <Route path="data/entities/:id" element={<S><EntityDetailPage /></S>} />
            <Route path="data/jurisdictions" element={<S><JurisdictionsPage /></S>} />
            <Route path="data/jurisdictions/:code" element={<S><JurisdictionDetailPage /></S>} />
            <Route path="data/reports" element={<S><ReportsCatalog /></S>} />
            <Route path="data/jurisdictions/:code/reports/:slug" element={<S><CountryReportPage /></S>} />
            <Route path="data/stablecoins/:id" element={<S><StablecoinDetailPage /></S>} />
            <Route path="data/cbdcs/:id" element={<S><CbdcDetailPage /></S>} />
            <Route path="data/issuers/:slug" element={<S><IssuerDetailPage /></S>} />
            <Route path="data/map" element={<S><MapPage /></S>} />

            {/* REMIDE — Product */}
            <Route path="remide">
              <Route index element={<S><RemiDeHub /></S>} />
              <Route path="how-it-works" element={<S><HowItWorks /></S>} />
              <Route path="marketplace" element={<S><Marketplace /></S>} />
              <Route path="alternatives" element={<S><Alternatives /></S>} />
              <Route path="participants" element={<S><Participants /></S>} />
              <Route path="story" element={<S><Story /></S>} />
              <Route path="stakeholders" element={<S><Stakeholders /></S>} />
              <Route path="faq" element={<S><FAQ /></S>} />
              <Route path="contact" element={<S><Contact /></S>} />
            </Route>

            {/* Auth */}
            <Route path="login" element={<S><LoginPage /></S>} />
            <Route path="signup" element={<S><SignupPage /></S>} />
            <Route path="auth/callback" element={<S><AuthCallbackPage /></S>} />

            {/* Search */}
            <Route path="search" element={<S><SearchPage /></S>} />

            {/* Legacy redirects */}
            <Route path="entities" element={<Navigate to="/data/entities" replace />} />
            <Route path="jurisdictions" element={<Navigate to="/data/jurisdictions" replace />} />
            <Route path="guides" element={<Navigate to="/perspectives" replace />} />
            <Route path="guides/:slug" element={<Navigate to="/perspectives/:slug" replace />} />
            <Route path="topics" element={<Navigate to="/archive" replace />} />
            <Route path="about" element={<Navigate to="/remide/story" replace />} />
            <Route path="subscribe" element={<Navigate to="/" replace />} />

            {/* 404 */}
            <Route path="*" element={<S><NotFoundPage /></S>} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
