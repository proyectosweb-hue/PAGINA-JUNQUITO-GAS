import React from 'react'

// Colores de la marca Junquito Gas (los mismos de --color-* en index.css)
export const DARK = '#251F1F'
export const RED = '#EC2424'
export const YELLOW = '#FCEE02'
export const ORANGE = '#FB900D'
export const ACCENT_GRADIENT = '#EC2424'

export function SectionHeading({
  kicker,
  title,
  accent,
  description,
  aside,
  className = '',
}: {
  kicker: string
  title: string
  accent?: string
  description?: string
  aside?: React.ReactNode
  className?: string
}) {
  return (
    <div className={`mb-10 lg:mb-14 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 ${className}`}>
      <div className="max-w-[720px]">
        <p className="eyebrow">{kicker}</p>
        <h2 className="t-h2 mt-4" style={{ color: 'var(--text-primary)' }}>
          {title}
          {accent ? ` ${accent}` : ''}
        </h2>
        {description && <p className="t-lead mt-4 max-w-text">{description}</p>}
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
