import React, { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import { ViewRoute } from './types';
import { CartProvider } from './context/CartContext';
import { MarketplaceDataProvider } from './context/MarketplaceDataContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { NewsletterPopup } from './components/NewsletterPopup';
import { SiteAnnouncement } from './components/SiteAnnouncement';
import { CartDrawer } from './components/CartDrawer';
import { SearchModal } from './components/SearchModal';
import { SEOHead } from './components/SEOHead';
import { PageTransition } from './components/PageTransition';
import { ComingSoon } from './components/ComingSoon';

const AdminDashboard = lazy(() => import('./pages/AdminDashboard').then((module) => ({ default: module.AdminDashboard })));
const HomePage = lazy(() => import('./pages/HomePage').then((module) => ({ default: module.HomePage })));
const MarketplacePage = lazy(() => import('./pages/MarketplacePage').then((module) => ({ default: module.MarketplacePage })));
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage').then((module) => ({ default: module.ProductDetailPage })));
const CollectionsPage = lazy(() => import('./pages/CollectionsPage').then((module) => ({ default: module.CollectionsPage })));
const MakersDirectoryPage = lazy(() => import('./pages/MakersDirectoryPage').then((module) => ({ default: module.MakersDirectoryPage })));
const MakerDetailPage = lazy(() => import('./pages/MakerDetailPage').then((module) => ({ default: module.MakerDetailPage })));
const CheckoutPage = lazy(() => import('./pages/CheckoutPage').then((module) => ({ default: module.CheckoutPage })));
const ProjectPage = lazy(() => import('./pages/ProjectPage').then((module) => ({ default: module.ProjectPage })));
const LegacyYearPage = lazy(() => import('./pages/LegacyYearPage').then((module) => ({ default: module.LegacyYearPage })));
const FestivalPage = lazy(() => import('./pages/FestivalPage').then((module) => ({ default: module.FestivalPage })));
const IncubatorPage = lazy(() => import('./pages/IncubatorPage').then((module) => ({ default: module.IncubatorPage })));
const GetInvolvedPage = lazy(() => import('./pages/GetInvolvedPage').then((module) => ({ default: module.GetInvolvedPage })));
const RaffiaPage = lazy(() => import('./pages/RaffiaPage').then((module) => ({ default: module.RaffiaPage })));
const ExplorePage = lazy(() => import('./pages/ExplorePage').then((module) => ({ default: module.ExplorePage })));
const JournalPage = lazy(() => import('./pages/JournalPage').then((module) => ({ default: module.JournalPage })));

const comingSoon = (title: string, subtitle?: string): ViewRoute => ({
  type: 'coming_soon',
  title,
  subtitle: subtitle || 'This section is currently being prepared for the upcoming launch.',
});

function routeFromHash(hash: string): ViewRoute {
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  if (pathname === '/journal') return { type: 'journal' };
  if (pathname.startsWith('/journal/')) return { type: 'journal', slug: decodeURIComponent(pathname.slice('/journal/'.length)) };
  if (new URLSearchParams(window.location.search).get('auth') === 'recovery') return { type: 'admin' } as ViewRoute;
  if (hash.startsWith('#/admin')) return { type: 'admin' } as ViewRoute;
  if (hash.startsWith('#/marketplace/')) {
    const slug = hash.replace('#/marketplace/', '');
    if (slug) return { type: 'product', slug };
  }
  if (hash === '#/marketplace') return { type: 'marketplace' };
  if (hash.startsWith('#/checkout')) return { type: 'checkout' };
  if (hash.startsWith('#/collections/')) {
    const slug = hash.replace('#/collections/', '');
    return { type: 'collections', slug };
  }
  if (hash === '#/collections') return { type: 'collections' };
  if (hash.startsWith('#/makers/')) {
    const slug = hash.replace('#/makers/', '');
    if (slug) return { type: 'maker_detail', slug };
  }
  if (hash === '#/makers') return { type: 'makers' };
  if (hash.startsWith('#/project')) {
    const section = hash.replace('#/project', '').replace(/^\//, '') as 'about' | 'vision' | 'legacy-year' | 'programmes' | 'impact' | 'partners' | '';
    const validSections = ['about', 'vision', 'legacy-year', 'programmes', 'impact', 'partners'];
    return { type: 'project', section: validSections.includes(section) ? section as any : 'about' };
  }
  if (hash.startsWith('#/get-involved')) {
    const section = hash.replace('#/get-involved', '').replace(/^\//, '') as any;
    const validSections = ['partner','sponsor','donate','volunteer','maker','schools','young-people','creatives','businesses','media'];
    return { type: 'get_involved', section: validSections.includes(section) ? section : 'partner' };
  }
  if (hash.startsWith('#/legacy-year')) {
    return { type: 'legacy_year' };
  }
  if (hash.startsWith('#/journal/')) return { type: 'journal', slug: decodeURIComponent(hash.replace('#/journal/', '')) };
  if (hash === '#/journal') return { type: 'journal' };
  if (hash.startsWith('#/explore')) {
    const section = hash.replace('#/explore', '').replace(/^\//, '') || undefined;
    return { type: 'explore', section };
  }
  if (hash.startsWith('#/raffia')) {
    const topicSlug = hash.replace('#/raffia', '').replace(/^\//, '') || undefined;
    return { type: 'raffia', topicSlug };
  }
  if (hash.startsWith('#/incubator')) return { type: 'incubator' };
  if (hash.startsWith('#/festival')) {
    return { type: 'festival' };
  }
  return { type: 'home' };
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<ViewRoute>(() => routeFromHash(window.location.hash));
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentRoute(routeFromHash(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    window.addEventListener('popstate', onHashChange);
    return () => { window.removeEventListener('hashchange', onHashChange); window.removeEventListener('popstate', onHashChange); };
  }, []);

  const navigateTo = (route: ViewRoute) => {
    if (route.type !== 'journal' && window.location.pathname.startsWith('/journal')) {
      window.history.replaceState({}, '', '/');
    }
    setCurrentRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (route.type === 'home') window.location.hash = '#/';
    else if (route.type === 'marketplace') window.location.hash = '#/marketplace';
    else if (route.type === 'admin') window.location.hash = '#/admin';
    else if (route.type === 'product') window.location.hash = `#/marketplace/${route.slug}`;
    else if (route.type === 'checkout') window.location.hash = '#/checkout';
    else if (route.type === 'collections') window.location.hash = route.slug ? `#/collections/${route.slug}` : '#/collections';
    else if (route.type === 'makers') window.location.hash = '#/makers';
    else if (route.type === 'maker_detail') window.location.hash = `#/makers/${route.slug}`;
    else if (route.type === 'festival') window.location.hash = '#/festival';
    else if (route.type === 'incubator') window.location.hash = '#/incubator';
    else if (route.type === 'legacy_year') window.location.hash = '#/legacy-year';
    else if (route.type === 'get_involved') window.location.hash = route.section ? `#/get-involved/${route.section}` : '#/get-involved';
    else if (route.type === 'raffia') window.location.hash = route.topicSlug ? `#/raffia/${route.topicSlug}` : '#/raffia';
    else if (route.type === 'explore') window.location.hash = route.section ? `#/explore/${route.section}` : '#/explore';
    else if (route.type === 'journal') window.history.pushState({}, '', route.slug ? `/journal/${encodeURIComponent(route.slug)}` : '/journal');
    else if (route.type === 'project') window.location.hash = route.section ? `#/project/${route.section}` : '#/project';
    else if (route.type === 'coming_soon') {
      window.history.replaceState({}, '', window.location.pathname + '#/coming-soon');
    }
  };

  const routeKey = useMemo(() => {
    if (currentRoute.type === 'product') return `product-${currentRoute.slug}`;
    if (currentRoute.type === 'collections') return `collections-${currentRoute.slug || 'all'}`;
    if (currentRoute.type === 'maker_detail') return `maker-${currentRoute.slug}`;
    if (currentRoute.type === 'project') return `project-${currentRoute.section || 'about'}`;
    if (currentRoute.type === 'raffia') return `raffia-${currentRoute.topicSlug || 'all'}`;
    if (currentRoute.type === 'explore') return `explore-${currentRoute.section || 'all'}`;
    if (currentRoute.type === 'journal') return `journal-${currentRoute.slug || 'all'}`;
    if (currentRoute.type === 'get_involved') return `get-involved-${currentRoute.section || 'partner'}`;
    if (currentRoute.type === 'coming_soon') return `coming-soon-${currentRoute.title}`;
    return currentRoute.type;
  }, [currentRoute]);

  // GA4 virtual page views for this hash-routed single-page application.
  useEffect(() => {
    const gtag = (window as any).gtag;
    if (typeof gtag === 'function') {
      gtag('event', 'page_view', {
        page_title: document.title,
        page_location: window.location.href,
        page_path: window.location.pathname + window.location.hash,
      });
    }
  }, [routeKey]);

  if (currentRoute.type === 'admin') {
    return (
      <MarketplaceDataProvider>
        <Suspense fallback={<div className="min-h-screen grid place-items-center bg-[#F3EBDD] text-[#241A14] text-sm">Loading dashboard…</div>}><AdminDashboard onNavigate={navigateTo} /></Suspense>
      </MarketplaceDataProvider>
    );
  }

  return (
    <CartProvider>
      <MarketplaceDataProvider>
        <SEOHead route={currentRoute} />
        <div className="app-shell">
          <Navbar currentRoute={currentRoute} onNavigate={navigateTo} onOpenSearch={() => setIsSearchOpen(true)} />
          <SiteAnnouncement />
          <main className="app-main">
            <Suspense fallback={<div className="min-h-[60vh] grid place-items-center bg-[#F3EBDD] text-[#241A14] text-sm">Loading experience…</div>}><PageTransition routeKey={routeKey}>
              {currentRoute.type === 'home' && (
                <HomePage
                  onNavigate={navigateTo}
                  onSelectProduct={(slug) => navigateTo({ type: 'product', slug })}
                />
              )}
              {currentRoute.type === 'marketplace' && (
                <MarketplacePage
                  initialCategory={currentRoute.category || 'ALL'}
                  initialCollection={currentRoute.collection}
                  onNavigate={navigateTo}
                  onSelectProduct={(slug) => navigateTo({ type: 'product', slug })}
                />
              )}
              {currentRoute.type === 'product' && (
                <ProductDetailPage
                  slug={currentRoute.slug}
                  onNavigate={navigateTo}
                  onSelectProduct={(slug) => navigateTo({ type: 'product', slug })}
                />
              )}
              {currentRoute.type === 'collections' && (
                <CollectionsPage
                  initialSlug={currentRoute.slug}
                  onNavigate={navigateTo}
                  onSelectProduct={(slug) => navigateTo({ type: 'product', slug })}
                />
              )}
              {currentRoute.type === 'makers' && (
                <MakersDirectoryPage
                  onNavigate={navigateTo}
                  onSelectMaker={(slug) => navigateTo({ type: 'maker_detail', slug })}
                />
              )}
              {currentRoute.type === 'maker_detail' && (
                <MakerDetailPage
                  slug={currentRoute.slug}
                  onNavigate={navigateTo}
                  onSelectProduct={(slug) => navigateTo({ type: 'product', slug })}
                />
              )}
              {currentRoute.type === 'checkout' && (
                <CheckoutPage onNavigate={navigateTo} />
              )}
              {currentRoute.type === 'project' && (
                <ProjectPage initialSection={currentRoute.section || 'about'} onNavigate={navigateTo} />
              )}
              {currentRoute.type === 'get_involved' && (
                <GetInvolvedPage initialSection={currentRoute.section} onNavigate={navigateTo} />
              )}
              {currentRoute.type === 'incubator' && (
                <IncubatorPage onNavigate={navigateTo} />
              )}
              {currentRoute.type === 'festival' && (
                <FestivalPage onNavigate={navigateTo} />
              )}
              {currentRoute.type === 'legacy_year' && (
                <LegacyYearPage onNavigate={navigateTo} />
              )}
              {currentRoute.type === 'raffia' && (
                <RaffiaPage topicSlug={currentRoute.topicSlug} onNavigate={navigateTo} />
              )}
              {currentRoute.type === 'explore' && (
                <ExplorePage section={currentRoute.section} onNavigate={navigateTo} />
              )}
              {currentRoute.type === 'journal' && (
                <JournalPage slug={currentRoute.slug} onNavigate={navigateTo} />
              )}
              {currentRoute.type !== 'home' &&
                currentRoute.type !== 'marketplace' &&
                currentRoute.type !== 'product' &&
                currentRoute.type !== 'collections' &&
                currentRoute.type !== 'makers' &&
                currentRoute.type !== 'maker_detail' &&
                currentRoute.type !== 'checkout' &&
                currentRoute.type !== 'project' &&
                currentRoute.type !== 'get_involved' &&
                currentRoute.type !== 'festival' &&
                currentRoute.type !== 'incubator' &&
                currentRoute.type !== 'legacy_year' &&
                currentRoute.type !== 'raffia' &&
                currentRoute.type !== 'explore' &&
                currentRoute.type !== 'journal' && (
                  <ComingSoon
                    title={('title' in currentRoute && currentRoute.title) || 'The Project'}
                    subtitle={('subtitle' in currentRoute && currentRoute.subtitle) || 'This section is currently being prepared for the upcoming launch.'}
                    onNavigate={navigateTo}
                  />
                )}
            </PageTransition></Suspense>
          </main>
          <CartDrawer
            onNavigateToProduct={(slug) => navigateTo({ type: 'product', slug })}
            onNavigateToCheckout={() => navigateTo({ type: 'checkout' })}
          />
          <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} onNavigate={navigateTo} />
          <NewsletterPopup />
          <Footer onNavigate={navigateTo} />
        </div>
      </MarketplaceDataProvider>
    </CartProvider>
  );
}
