import React, { useEffect, useState } from 'react';
import {
  Routes,
  Route,
  useNavigate,
  useLocation } from
'react-router-dom';
import { HeroSection } from './components/HeroSection';
import { StatsGrid } from './components/StatsGrid';
import { ServicesSection } from './components/ServicesSection';
import { PricesSection } from './components/PricesSection';
import { StationsSection } from './components/StationsSection';
import { CareersSection } from './components/CareersSection';
import { Footer } from './components/Footer';
import { WhatsAppButton, MobileActionBar } from './components/WhatsAppButton';
import { PAGES } from './seo';
import { scrollToId } from './scroll';
import { DeliveryBar, DeliverySection } from './components/DeliverySection';
import { CreditBanner } from './components/CreditBanner';
import { SolicitarPage } from './pages/SolicitarPage';
import { ContactoPage } from './pages/ContactoPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PrivacidadPage, TerminosPage } from './pages/LegalPage';
import { Sun, Moon, Menu, X, ArrowRight } from 'lucide-react';
const scrollNavItems = [
{
  label: 'Nosotros',
  id: 'nosotros'
},
{
  label: 'Estaciones',
  id: 'estaciones'
},
{
  label: 'Carreras',
  id: 'carreras'
}];

const routeNavItems = [
{
  label: 'Contacto',
  route: '/contacto'
}];

function useTheme() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  useEffect(() => {
    const apply = (t: 'light' | 'dark') => {
      setTheme(t);
      document.documentElement.setAttribute('data-theme', t);
      document.documentElement.classList.toggle('dark', t === 'dark');
    };
    let saved: string | null = null;
    try { saved = localStorage.getItem('theme'); } catch {}
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    apply(saved === 'light' || saved === 'dark' ? saved : mq.matches ? 'dark' : 'light');
    // Si el visitante no ha elegido, seguimos al sistema cuando cambie
    const onChange = (e: MediaQueryListEvent) => {
      let s: string | null = null;
      try { s = localStorage.getItem('theme'); } catch {}
      if (s !== 'light' && s !== 'dark') apply(e.matches ? 'dark' : 'light');
    };
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);
  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    try { localStorage.setItem('theme', newTheme); } catch {}
    document.documentElement.setAttribute('data-theme', newTheme);
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };
  return {
    theme,
    toggleTheme
  };
}
function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);
  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/#' + id);
    } else {
      window.history.replaceState(null, '', '#' + id);
      setTimeout(() => scrollToId(id), 50);
    }
  };
  const goToRoute = (route: string) => {
    setMobileMenuOpen(false);
    navigate(route);
    window.scrollTo(0, 0);
  };
  const allNavItems = [
  ...scrollNavItems.map((item) => ({
    ...item,
    type: 'scroll' as const
  })),
  ...routeNavItems.map((item) => ({
    ...item,
    type: 'route' as const,
    id: item.route
  }))];

  return (
    <>
      <nav
        className="fixed top-0 left-0 w-full z-50 backdrop-blur-md border-b-2 border-[#FCEE02] shadow-lg transition-colors duration-300"
        style={{
          backgroundColor: 'var(--bg-nav)'
        }}>
        
        <div className="container mx-auto px-4 sm:px-6 md:px-12 max-w-screen-2xl h-20 sm:h-28 flex items-center justify-between">
          <div
            className="flex items-center cursor-pointer"
            onClick={() => {
              navigate('/');
              window.scrollTo(0, 0);
            }}>
            
            <img
              src="/logo-junquito-gas.webp"
              alt="Junquito Gas"
              width={600}
              height={320}
              className="h-12 sm:h-16 w-auto object-contain" />
            <span className="hidden sm:block w-px h-10 mx-4" style={{ backgroundColor: 'var(--border-color-strong)' }} />
            <span
              className="hidden sm:block text-2xl xl:text-3xl font-black tracking-tight whitespace-nowrap"
              style={{ color: 'var(--text-primary)' }}>
              Junquito{' '}
              <span
                className="text-transparent bg-clip-text"
                style={{ backgroundImage: 'linear-gradient(90deg, #F59E0B, #EA580C)' }}>
                Gas
              </span>
            </span>
            
          </div>

          {/* Desktop Nav */}
          <div className="hidden xl:flex items-center gap-2">
            {scrollNavItems.map((item) =>
            <a
              key={item.id}
              href={`/#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(item.id);
              }}
              className="text-sm font-bold uppercase tracking-widest hover:text-[#FCEE02] transition-colors relative group px-3 py-2 border-2 border-transparent hover:border-[#FCEE02] rounded-lg"
              style={{
                color: 'var(--text-primary)'
              }}>
              
                {item.label}
              </a>
            )}
            {routeNavItems.map((item) =>
            <a
              key={item.route}
              href={item.route}
              onClick={(e) => {
                e.preventDefault();
                goToRoute(item.route);
              }}
              className="text-sm font-bold uppercase tracking-widest hover:text-[#FCEE02] transition-colors relative group px-3 py-2 border-2 border-transparent hover:border-[#FCEE02] rounded-lg"
              style={{
                color: 'var(--text-primary)'
              }}>
              
                {item.label}
              </a>
            )}
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-black/5 transition-colors"
              aria-label="Toggle theme">
              
              {theme === 'light' ?
              <Moon className="w-5 h-5 sm:w-6 sm:h-6 text-gray-700" /> :

              <Sun className="w-5 h-5 sm:w-6 sm:h-6 text-[#FCEE02]" />
              }
            </button>

            <a
              href="/solicitar"
              onClick={(e) => {
                e.preventDefault();
                goToRoute('/solicitar');
              }}
              className="hidden md:inline-flex items-center gap-2 px-6 py-3 text-white font-black uppercase text-sm tracking-wider rounded-xl transition-transform duration-200 hover:-translate-y-0.5"
              style={{
                backgroundColor: '#EC2424',
                boxShadow: '0 12px 24px -12px rgba(236,36,36,0.8)'
              }}>
              
              Solicitar servicio
              <ArrowRight className="w-4 h-4" />
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded-lg transition-colors"
              style={{
                color: 'var(--text-primary)'
              }}
              aria-label="Toggle menu">
              
              {mobileMenuOpen ?
              <X className="w-6 h-6" /> :

              <Menu className="w-6 h-6" />
              }
            </button>
          </div>
        </div>
      </nav>

      {/* MOBILE MENU OVERLAY */}
      <div
        className={`fixed inset-0 z-40 xl:hidden transition-all duration-300 ${mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        
        <div
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          onClick={() => setMobileMenuOpen(false)} />
        

        <div
          className="absolute top-20 sm:top-28 right-0 w-full sm:w-80 h-[calc(100vh-5rem)] sm:h-[calc(100vh-7rem)] border-l-2 border-[#FCEE02] overflow-y-auto transition-transform duration-300 sm:rounded-bl-2xl"
          style={{
            backgroundColor: 'var(--bg-primary)',
            transform: mobileMenuOpen ? 'translateX(0)' : 'translateX(100%)'
          }}>
          
          <div className="p-6 space-y-2">
            {allNavItems.map((item, index) =>
            <a
              key={item.id}
              href={item.type === 'scroll' ? `/#${item.id}` : (item as any).route}
              onClick={(e) => {
                e.preventDefault();
                item.type === 'scroll' ?
                scrollToSection(item.id) :
                goToRoute((item as any).route);
              }}
              className="block w-full text-left px-4 py-4 font-bold uppercase tracking-widest text-base border-b transition-all duration-200 hover:pl-6 hover:text-[#FCEE02] rounded-lg"
              style={{
                color: 'var(--text-primary)',
                borderColor: 'var(--border-color)',
                opacity: mobileMenuOpen ? 1 : 0,
                transform: mobileMenuOpen ?
                'translateX(0)' :
                'translateX(20px)',
                transition: `all 0.3s ease ${index * 0.05 + 0.1}s`
              }}>
              
                {item.type === 'scroll' ? item.label : (item as any).label}
              </a>
            )}

            <a
              href="/solicitar"
              onClick={(e) => {
                e.preventDefault();
                goToRoute('/solicitar');
              }}
              className="block w-full mt-6 px-6 py-4 text-white font-black uppercase tracking-wider text-center rounded-xl"
              style={{
                backgroundColor: '#EC2424',
                opacity: mobileMenuOpen ? 1 : 0,
                transition: 'all 0.3s ease 0.4s'
              }}>
              
              Solicitar Servicio
            </a>
          </div>
        </div>
      </div>
    </>);

}
function HomePage() {
  return (
    <main className="pt-20 sm:pt-28">
      <DeliveryBar />
      <section id="nosotros">
        <HeroSection />
      </section>

      <section id="domicilio">
        <DeliverySection />
      </section>

      <section id="credito">
        <CreditBanner />
      </section>

      <StatsGrid />

      <section id="servicios">
        <ServicesSection />
      </section>

      <section id="precios">
        <PricesSection />
      </section>

      <section id="estaciones">
        <StationsSection />
      </section>

      <section id="carreras">
        <CareersSection />
      </section>

      <Footer />
    </main>);

}

// Título de la pestaña según la página y salto a #sección
function PageTitle() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const id = decodeURIComponent(hash.slice(1));
    const run = () => scrollToId(id, false);
    if (document.readyState === 'complete') setTimeout(run, 60);
    else window.addEventListener('load', run, { once: true });
  }, [pathname, hash]);
  useEffect(() => {
    const onHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (id) scrollToId(id);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  useEffect(() => {
    document.title = (PAGES[pathname] ?? PAGES['/404']).title;
  }, [pathname]);
  return null;
}

export function App() {
  return (
    <>
      <PageTitle />
      <div className="min-h-screen font-sans selection:bg-[#FCEE02] selection:text-[#251F1F] transition-colors duration-300 bg-[var(--bg-primary)]">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/solicitar" element={<SolicitarPage />} />
          <Route path="/contacto" element={<ContactoPage />} />
          <Route path="/privacidad" element={<PrivacidadPage />} />
          <Route path="/terminos" element={<TerminosPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        <WhatsAppButton />
        <MobileActionBar />
        <div className="h-[76px] lg:hidden" style={{ backgroundColor: '#251F1F' }} aria-hidden="true" />
      </div>
    </>);

}