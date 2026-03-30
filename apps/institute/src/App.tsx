import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';

const HomePage = lazy(() => import('./pages/HomePage'));

// INTEL
const ResearchCatalog = lazy(() => import('./pages/intel/ResearchCatalog'));
const PerspectivesCatalog = lazy(() => import('./pages/intel/PerspectivesCatalog'));
const ExplainsCatalog = lazy(() => import('./pages/intel/ExplainsCatalog'));
const LibraryCatalog = lazy(() => import('./pages/intel/LibraryCatalog'));
const ArchivePage = lazy(() => import('./pages/intel/ArchivePage'));
const ContentDetailPage = lazy(() => import('./pages/intel/ContentDetailPage'));
const LibraryDetailPage = lazy(() => import('./pages/intel/LibraryDetailPage'));

// DATA (absorbed tracker)
const DataHub = lazy(() => import('./pages/data/DataHub'));
const EntitiesPage = lazy(() => import('./pages/data/EntitiesPage'));
const EntityDetailPage = lazy(() => import('./pages/data/EntityDetailPage'));
const JurisdictionsPage = lazy(() => import('./pages/data/JurisdictionsPage'));
const JurisdictionDetailPage = lazy(() => import('./pages/data/JurisdictionDetailPage'));
const StablecoinDetailPage = lazy(() => import('./pages/data/StablecoinDetailPage'));
const CbdcDetailPage = lazy(() => import('./pages/data/CbdcDetailPage'));
const IssuerDetailPage = lazy(() => import('./pages/data/IssuerDetailPage'));
const MapPage = lazy(() => import('./pages/data/MapPage'));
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

// Other
const SearchPage = lazy(() => import('./pages/SearchPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

// Dev-only — token review page (tree-shaken from production build)
const UIReviewPage = import.meta.env.DEV
  ? lazy(() => import('./pages/ui-review/UIReviewPage'))
  : null;

function PageLoader() {
  return <div className="st-page-loader">Loading...</div>;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={
            <Suspense fallback={<PageLoader />}><HomePage /></Suspense>
          } />

          {/* INTEL — Content */}
          <Route path="research">
            <Route index element={<Suspense fallback={<PageLoader />}><ResearchCatalog /></Suspense>} />
            <Route path=":slug" element={<Suspense fallback={<PageLoader />}><ContentDetailPage kind="research" /></Suspense>} />
          </Route>
          <Route path="perspectives">
            <Route index element={<Suspense fallback={<PageLoader />}><PerspectivesCatalog /></Suspense>} />
            <Route path=":slug" element={<Suspense fallback={<PageLoader />}><ContentDetailPage kind="perspective" /></Suspense>} />
          </Route>
          <Route path="explains">
            <Route index element={<Suspense fallback={<PageLoader />}><ExplainsCatalog /></Suspense>} />
            <Route path=":slug" element={<Suspense fallback={<PageLoader />}><ContentDetailPage kind="explains" /></Suspense>} />
          </Route>
          <Route path="library">
            <Route index element={<Suspense fallback={<PageLoader />}><LibraryCatalog /></Suspense>} />
            <Route path=":slug" element={<Suspense fallback={<PageLoader />}><LibraryDetailPage /></Suspense>} />
          </Route>
          <Route path="archive" element={<Suspense fallback={<PageLoader />}><ArchivePage /></Suspense>} />

          {/* DATA — flat paths under /data/... (nested Outlet under path="data" is unreliable in RR v7) */}
          <Route path="data" element={<Suspense fallback={<PageLoader />}><DataHub /></Suspense>} />
          <Route path="data/entities" element={<Suspense fallback={<PageLoader />}><EntitiesPage /></Suspense>} />
          <Route path="data/entities/:id" element={<Suspense fallback={<PageLoader />}><EntityDetailPage /></Suspense>} />
          <Route path="data/jurisdictions" element={<Suspense fallback={<PageLoader />}><JurisdictionsPage /></Suspense>} />
          <Route path="data/jurisdictions/:code" element={<Suspense fallback={<PageLoader />}><JurisdictionDetailPage /></Suspense>} />
          <Route path="data/jurisdictions/:code/reports/:slug" element={<Suspense fallback={<PageLoader />}><CountryReportPage /></Suspense>} />
          <Route path="data/stablecoins/:id" element={<Suspense fallback={<PageLoader />}><StablecoinDetailPage /></Suspense>} />
          <Route path="data/cbdcs/:id" element={<Suspense fallback={<PageLoader />}><CbdcDetailPage /></Suspense>} />
          <Route path="data/issuers/:slug" element={<Suspense fallback={<PageLoader />}><IssuerDetailPage /></Suspense>} />
          <Route path="data/map" element={<Suspense fallback={<PageLoader />}><MapPage /></Suspense>} />

          {/* REMIDE — Product */}
          <Route path="remide">
            <Route index element={<Suspense fallback={<PageLoader />}><RemiDeHub /></Suspense>} />
            <Route path="how-it-works" element={<Suspense fallback={<PageLoader />}><HowItWorks /></Suspense>} />
            <Route path="marketplace" element={<Suspense fallback={<PageLoader />}><Marketplace /></Suspense>} />
            <Route path="alternatives" element={<Suspense fallback={<PageLoader />}><Alternatives /></Suspense>} />
            <Route path="participants" element={<Suspense fallback={<PageLoader />}><Participants /></Suspense>} />
            <Route path="story" element={<Suspense fallback={<PageLoader />}><Story /></Suspense>} />
            <Route path="stakeholders" element={<Suspense fallback={<PageLoader />}><Stakeholders /></Suspense>} />
            <Route path="faq" element={<Suspense fallback={<PageLoader />}><FAQ /></Suspense>} />
            <Route path="contact" element={<Suspense fallback={<PageLoader />}><Contact /></Suspense>} />
          </Route>

          {/* Auth */}
          <Route path="login" element={<Suspense fallback={<PageLoader />}><LoginPage /></Suspense>} />
          <Route path="signup" element={<Suspense fallback={<PageLoader />}><SignupPage /></Suspense>} />
          <Route path="auth/callback" element={<Suspense fallback={<PageLoader />}><AuthCallbackPage /></Suspense>} />

          {/* Search */}
          <Route path="search" element={<Suspense fallback={<PageLoader />}><SearchPage /></Suspense>} />

          {/* Dev-only: token review page for Sasha / Alex */}
          {import.meta.env.DEV && UIReviewPage && (
            <Route path="ui-for-review" element={
              <Suspense fallback={<PageLoader />}><UIReviewPage /></Suspense>
            } />
          )}

          {/* Redirects from legacy tracker URLs */}
          <Route path="entities" element={<Navigate to="/data/entities" replace />} />
          <Route path="jurisdictions" element={<Navigate to="/data/jurisdictions" replace />} />
          <Route path="guides" element={<Navigate to="/perspectives" replace />} />
          <Route path="guides/:slug" element={<Navigate to="/perspectives/:slug" replace />} />
          <Route path="topics" element={<Navigate to="/archive" replace />} />
          <Route path="about" element={<Navigate to="/remide/story" replace />} />
          <Route path="subscribe" element={<Navigate to="/" replace />} />

          {/* 404 */}
          <Route path="*" element={<Suspense fallback={<PageLoader />}><NotFoundPage /></Suspense>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
