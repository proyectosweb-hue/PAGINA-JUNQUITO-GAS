import React from 'react'
import { Link, useLocation } from 'react-router-dom'

const WA_PATH =
  'M16.04 3C9.4 3 4 8.36 4 14.96c0 2.3.66 4.45 1.8 6.27L4 29l7.97-1.75a12.1 12.1 0 0 0 4.07.7C22.67 27.95 28 22.6 28 16S22.67 3 16.04 3Zm0 22.83c-1.3 0-2.58-.24-3.78-.7l-.27-.1-4.73 1.04 1.06-4.58-.18-.29a9.85 9.85 0 0 1-1.6-5.24c0-5.42 4.5-9.83 9.5-9.83 5.46 0 9.9 4.41 9.9 9.83 0 5.47-4.44 9.87-9.9 9.87Zm5.44-7.36c-.3-.15-1.76-.86-2.03-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.78-1.49-1.75-1.66-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.6-.92-2.2-.24-.57-.48-.5-.67-.5h-.57c-.2 0-.52.08-.79.37-.27.3-1.04 1.01-1.04 2.47 0 1.45 1.06 2.86 1.21 3.06.15.2 2.09 3.18 5.07 4.46.71.3 1.26.48 1.69.62.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z'

export const waLink = (text: string) =>
  'https://wa.me/18092472104?text=' + encodeURIComponent(text)

const WA_URL = waLink('Hola Junquito Gas, quisiera información.')

export function WhatsAppIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="currentColor" aria-hidden="true">
      <path d={WA_PATH} />
    </svg>
  )
}

export function WhatsAppButton() {
  return (
    <a
      href={WA_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      title="Escríbenos por WhatsApp"
      className={`group fixed z-40 bottom-5 right-5 sm:bottom-6 sm:right-6 hidden lg:flex items-center gap-3 rounded-full text-white shadow-xl transition-transform duration-200 hover:-translate-y-0.5`}
      style={{ backgroundColor: '#25D366', boxShadow: '0 14px 30px -10px rgba(37,211,102,0.7)' }}
    >
      <span className="w-14 h-14 flex items-center justify-center">
        <svg viewBox="0 0 32 32" className="w-7 h-7" fill="currentColor" aria-hidden="true">
          <path d={WA_PATH} />
        </svg>
      </span>
      <span className="hidden lg:block pr-6 -ml-2 text-sm font-bold whitespace-nowrap">Escríbenos</span>
    </a>
  )
}

// Barra fija abajo en celular y tableta: pedir desde cualquier parte de la página
export function MobileActionBar() {
  const { pathname } = useLocation()
  const onSolicitar = pathname === '/solicitar'
  const btn = 'flex-1 flex flex-col items-center justify-center gap-0.5 rounded-xl py-2 text-[11px] font-black uppercase tracking-wider'
  return (
    <nav
      aria-label="Acciones rápidas"
      className="lg:hidden fixed inset-x-0 bottom-0 z-40 border-t px-2 pt-2 flex gap-2"
      style={{
        backgroundColor: 'var(--card-bg)',
        borderColor: 'var(--border-color)',
        boxShadow: '0 -10px 30px -12px rgba(0,0,0,0.25)',
        paddingBottom: 'calc(0.5rem + env(safe-area-inset-bottom))',
      }}
    >
      <a href={WA_URL} target="_blank" rel="noopener noreferrer" className={btn} style={{ backgroundColor: '#25D366', color: '#fff' }}>
        <svg viewBox="0 0 32 32" className="w-5 h-5" fill="currentColor" aria-hidden="true"><path d={WA_PATH} /></svg>
        WhatsApp
      </a>
      <a href="tel:+18092472104" className={btn} style={{ backgroundColor: 'var(--panel-dark)', color: '#fff' }}>
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
        Llamar
      </a>
      {!onSolicitar && (
        <Link to="/solicitar" onClick={() => window.scrollTo(0, 0)} className={btn} style={{ backgroundColor: '#EC2424', color: '#fff' }}>
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M9 11l3 3L22 4" /><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
          </svg>
          Solicitar
        </Link>
      )}
    </nav>
  )
}
