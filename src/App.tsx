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
import { WhatsAppButton, MobileActionBar, WA_URL } from './components/WhatsAppButton';
import { fuels } from './components/PricesSection';
import { PAGES } from './seo';
import { scrollToId } from './scroll';
import { DeliverySection } from './components/DeliverySection';
import { CreditBanner } from './components/CreditBanner';
import { ReviewsSection } from './components/ReviewsSection';
import { SolicitarPage } from './pages/SolicitarPage';
import { ContactoPage } from './pages/ContactoPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PrivacidadPage, TerminosPage } from './pages/LegalPage';
import { Sun, Moon, Menu, X, ArrowRight } from 'lucide-react';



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
const NAV = [
{ label: 'A domicilio', id: 'domicilio' },
{ label: 'Empresas', id: 'credito' },
{ label: 'Precios', id: 'precios' },
{ label: 'Estaciones', id: 'estaciones' },
{ label: 'Empleos', id: 'carreras' },
{ label: 'Contacto', route: '/contacto' }] as const;

function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const glp = fuels[0];
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {document.body.style.overflow = '';};
  }, [open]);
  useEffect(() => setOpen(false), [location.pathname]);
  const scrollToSection = (id: string) => {
    setOpen(false);
    if (location.pathname !== '/') navigate('/#' + id);else
    {
      window.history.replaceState(null, '', '#' + id);
      setTimeout(() => scrollToId(id), 50);
    }
  };
  const goToRoute = (route: string) => {
    setOpen(false);
    navigate(route);
    window.scrollTo(0, 0);
  };
  const linkProps = (item: (typeof NAV)[number]) =>
  'route' in item ?
  { href: item.route, onClick: (e: React.MouseEvent) => {e.preventDefault();goToRoute(item.route);} } :
  { href: `/#${item.id}`, onClick: (e: React.MouseEvent) => {e.preventDefault();scrollToSection(item.id);} };

  return (
    <header id="site-header" className="fixed inset-x-0 top-0 z-50">
      {/* Barra de servicio: precio del día y contacto directo */}
      <div className="hidden md:block bg-[#251F1F] text-white/80 text-[13px]">
        <div className="wrap h-9 flex items-center justify-between">
          <p className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-[#FCEE02]" aria-hidden="true" />
            GLP y gasoil a domicilio en todo el país
          </p>
          <div className="flex items-center gap-6">
            <a href="/#precios" onClick={(e) => {e.preventDefault();scrollToSection('precios');}} className="hover:text-white transition-colors">
              GLP hoy <strong className="text-white font-semibold tabular-nums">RD$ {glp.price}</strong>/gal
            </a>
            <span className="w-px h-3.5 bg-white/20" aria-hidden="true" />
            <a href="tel:+18092472104" className="hover:text-white transition-colors">809-247-2104</a>
            <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">WhatsApp</a>
          </div>
        </div>
      </div>

      <nav aria-label="Principal" className="border-b transition-colors" style={{ backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border-color)' }}>
        <div className="wrap h-16 lg:h-20 flex items-center gap-6">
          <a href="/" onClick={(e) => {e.preventDefault();goToRoute('/');}} className="flex-shrink-0" aria-label="Junquito Gas, inicio">
            <img src="/logo-junquito-gas.webp" alt="Junquito Gas" width={600} height={320} className="h-10 lg:h-12 w-auto" />
          </a>

          <ul className="hidden xl:flex items-center gap-1 ml-6">
            {NAV.map((item) =>
            <li key={item.label}>
                <a {...linkProps(item)} className="relative px-3 py-2 text-[15px] font-semibold transition-colors after:absolute after:left-3 after:right-3 after:-bottom-0.5 after:h-0.5 after:bg-[#EC2424] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200" style={{ color: 'var(--text-primary)' }}>
                  {item.label}
                </a>
              </li>
            )}
          </ul>

          <div className="ml-auto flex items-center gap-2">
            <button onClick={toggleTheme} className="w-10 h-10 inline-flex items-center justify-center rounded-sm transition-colors hover:bg-[var(--card-bg-hover)]" aria-label={theme === 'light' ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro'} style={{ color: 'var(--text-primary)' }}>
              {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </button>
            <a href="/solicitar" onClick={(e) => {e.preventDefault();goToRoute('/solicitar');}} className="btn-primary btn-sm hidden md:inline-flex">
              Solicitar servicio
            </a>
            <button onClick={() => setOpen(!open)} className="xl:hidden w-10 h-10 inline-flex items-center justify-center rounded-sm" style={{ color: 'var(--text-primary)' }} aria-label={open ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={open}>
              {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Menú en celular y tableta */}
      <div className={`xl:hidden fixed inset-x-0 bottom-0 top-16 md:top-[100px] lg:top-[116px] transition-opacity duration-200 ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`} style={{ backgroundColor: 'var(--bg-primary)' }}>
        <div className="wrap h-full flex flex-col pt-2 pb-28 overflow-y-auto">
          <ul>
            {NAV.map((item) =>
            <li key={item.label} className="border-b rule">
                <a {...linkProps(item)} className="flex items-center justify-between py-4 text-xl font-bold tracking-[-0.01em]" style={{ color: 'var(--text-primary)' }}>
                  {item.label}
                  <ArrowRight className="w-5 h-5 opacity-40" />
                </a>
              </li>
            )}
          </ul>
          <a href="/solicitar" onClick={(e) => {e.preventDefault();goToRoute('/solicitar');}} className="btn-primary mt-8 w-full">Solicitar servicio</a>
          <div className="mt-8 grid grid-cols-2 gap-px rule border" style={{ backgroundColor: 'var(--border-color)' }}>
            <div className="p-4" style={{ backgroundColor: 'var(--bg-primary)' }}>
              <p className="t-small">GLP esta semana</p>
              <p className="mt-1 text-lg font-bold tabular-nums" style={{ color: 'var(--text-primary)' }}>RD$ {glp.price}</p>
            </div>
            <a href="tel:+18092472104" className="p-4" style={{ backgroundColor: 'var(--bg-primary)' }}>
              <p className="t-small">Llámanos</p>
              <p className="mt-1 text-lg font-bold" style={{ color: 'var(--text-primary)' }}>809-247-2104</p>
            </a>
          </div>
        </div>
      </div>
    </header>);

}
function HomePage() {
  return (
    <main className="pt-16 md:pt-[100px] lg:pt-[116px]">
      <section id="nosotros">
        <HeroSection />
      </section>

      <section id="domicilio">
        <DeliverySection />
      </section>

      <StatsGrid />

      <section id="credito">
        <CreditBanner />
      </section>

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

      <section id="opiniones">
        <ReviewsSection />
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
        <div className="h-[72px] lg:hidden" style={{ backgroundColor: '#1C1717' }} aria-hidden="true" />
      </div>
    </>);

}