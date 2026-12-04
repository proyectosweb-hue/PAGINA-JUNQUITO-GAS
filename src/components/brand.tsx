import React from 'react'

// Colores de la marca Junquito Gas (los mismos de --color-* en index.css)
export const DARK = '#251F1F'
export const RED = '#EC2424'
export const YELLOW = '#FCEE02'
export const ORANGE = '#FB900D'
export const ACCENT_GRADIENT = 'linear-gradient(90deg, #F59E0B, #EA580C)'

export function SectionHeading({
  kicker,
  title,
  accent,
  description,
  aside,
}: {
  kicker: string
  title: string
  accent: string
  description?: string
  aside?: React.ReactNode
}) {
  return (
    <div className="mb-8 sm:mb-12 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 sm:gap-6">
      <div className="max-w-3xl">
        <span
          className="flex items-center gap-4 mb-4 sm:mb-5 text-xs sm:text-sm font-bold uppercase tracking-[0.2em]"
          style={{ color: 'var(--text-secondary)' }}
        >
          <span className="w-10 sm:w-14 h-1 rounded-full flex-shrink-0" style={{ backgroundColor: ORANGE }} />
          {kicker}
        </span>
        <h2
          className="text-[2.15rem] sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.05]"
          style={{ color: 'var(--text-primary)' }}
        >
          {title}{' '}
          <span className="text-transparent bg-clip-text sm:whitespace-nowrap" style={{ backgroundImage: ACCENT_GRADIENT }}>
            {accent}
          </span>
        </h2>
        {description && (
          <p className="mt-3 sm:mt-5 text-base sm:text-xl leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {description}
          </p>
        )}
      </div>
      {aside}
    </div>
  )
}

// Fondo de foto desenfocada con oscurecido encima (mismo efecto del tablero de precios)
export function BlurBg({ src, position = 'center' }: { src: string; position?: string }) {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <img
        src={src}
        alt=""
        loading="lazy"
        className="w-full h-full object-cover scale-110 blur-md"
        style={{ objectPosition: position }}
      />
      <div className="absolute inset-0" style={{ backgroundColor: 'rgba(37,31,31,0.62)' }} />
    </div>
  )
}

// Variables de texto claras para usar encima de un fondo oscuro
export const ON_DARK: React.CSSProperties = {
  ['--text-primary' as any]: '#FFFFFF',
  ['--text-secondary' as any]: 'rgba(255,255,255,0.78)',
  ['--text-muted' as any]: 'rgba(255,255,255,0.6)'
}
