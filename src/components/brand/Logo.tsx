import { MSIKA, APHUNZI } from '../../content/site'
import type { ProductKey } from '../../content/nav'
import { useId } from 'react'

interface MarkProps {
  className?: string
  title?: string
}

/** The two overlapping circles: red left, blue right, purple where they overlap. */
export function LogoMark({ className, title }: MarkProps) {
  const id = useId().replace(/:/g, '')
  return (
    <svg
      viewBox="0 0 56 36"
      className={className}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <defs>
        <clipPath id={`${id}-red`}>
          <circle cx="18" cy="18" r="16" />
        </clipPath>
      </defs>
      <circle cx="18" cy="18" r="16" fill="#FC1817" />
      <circle cx="38" cy="18" r="16" fill="#0075E2" />
      <circle cx="38" cy="18" r="16" fill="#A81E7D" clipPath={`url(#${id}-red)`} />
    </svg>
  )
}

interface LogoProps {
  className?: string
}

/** Full lockup: mark + "Meco Innova" wordmark with the gold dot. Sits directly on dark backgrounds. */
export function Logo({ className = '' }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark className="h-6 w-auto shrink-0" />
      <span className="text-[17px] font-semibold leading-none tracking-[-0.02em] text-fg">
        Meco Innova<span className="text-gold">.</span>
      </span>
    </span>
  )
}

/** Zed CRM lockup: blue rounded square with a white zigzag Z. */
export function ZedMark({ className }: MarkProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect width="24" height="24" rx="6" fill="#2563EB" />
      <polyline
        points="7,7.5 17,7.5 7,16.5 17,16.5"
        fill="none"
        stroke="#fff"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

const ZED_SIZES = {
  sm: { mark: 'h-6 w-6', text: 'text-[16px]', by: 'text-[12px]' },
  md: { mark: 'h-9 w-9', text: 'text-[28px]', by: 'text-[13px]' },
  lg: { mark: 'h-11 w-11', text: 'text-[32px] sm:text-[40px]', by: 'text-[13px]' },
} as const

interface ZedLogoProps extends LogoProps {
  size?: keyof typeof ZED_SIZES
  /** Small muted "by Meco Innova" endorsement after the lockup (default on). */
  endorsed?: boolean
}

/** Zed CRM lockup. Carries a "by Meco Innova" endorsement so the product never reads as the company. */
export function ZedLogo({ className = '', size = 'sm', endorsed = true }: ZedLogoProps) {
  const s = ZED_SIZES[size]
  return (
    <span className={`inline-flex flex-wrap items-center gap-x-2 gap-y-1 ${className}`}>
      <ZedMark className={`${s.mark} shrink-0`} />
      <span className={`${s.text} font-semibold leading-none tracking-[-0.02em] text-fg`}>Zed CRM</span>
      {endorsed && <span className={`${s.by} font-normal leading-none tracking-normal text-muted`}>by Meco Innova</span>}
    </span>
  )
}

// ── Msika ──────────────────────────────────────────────────────────────────────────
// The owner's logo files, in public/brand/msika/.

/** Msika icon: map pin with a striped-awning stall on a cream tile. */
export function MsikaMark({ className }: MarkProps) {
  return <img src={MSIKA.logo.icon} alt="" aria-hidden="true" width={512} height={512} className={className} />
}

/** Horizontal logo heights (612×192 artwork, so width follows). */
const MSIKA_SIZES = {
  sm: { logo: 'h-7', by: 'text-[12px]' },
  md: { logo: 'h-10', by: 'text-[13px]' },
  lg: { logo: 'h-14 sm:h-16', by: 'text-[13px]' },
} as const

/** Msika lockup (on-dark variant: the ink wordmark recoloured to Msika cream) + "by Meco Innova". */
export function MsikaLogo({ className = '', size = 'sm', endorsed = true }: ZedLogoProps) {
  const s = MSIKA_SIZES[size]
  return (
    <span className={`inline-flex flex-wrap items-center gap-x-2 gap-y-1 ${className}`}>
      <img src={MSIKA.logo.horizontalOnDark} alt="Msika" width={612} height={192} className={`${s.logo} w-auto`} />
      {endorsed && <span className={`${s.by} font-normal leading-none tracking-normal text-muted`}>by Meco Innova</span>}
    </span>
  )
}

// ── Aphunzi ────────────────────────────────────────────────────────────────────────
// Icon from aphunzi.com (public/brand/aphunzi/) + lowercase "aphunzi" wordmark, Nunito 800.

export function AphunziMark({ className }: MarkProps) {
  return <img src={APHUNZI.logo.icon} alt="" aria-hidden="true" width={512} height={512} className={className} />
}

export function AphunziLogo({ className = '', size = 'sm', endorsed = true }: ZedLogoProps) {
  const s = ZED_SIZES[size]
  return (
    <span className={`inline-flex flex-wrap items-center gap-x-2 gap-y-1 ${className}`}>
      <AphunziMark className={`${s.mark} shrink-0 rounded-[22%]`} />
      <span className={`${s.text} font-aphunzi font-extrabold leading-none tracking-normal text-aphunzi`}>
        <span aria-hidden="true">aphunzi</span>
        <span className="sr-only">Aphunzi</span>
      </span>
      {endorsed && <span className={`${s.by} font-normal leading-none tracking-normal text-muted`}>by Meco Innova</span>}
    </span>
  )
}

/** The product's mark (small square), by key. */
export function ProductMark({ product, className }: { product: ProductKey; className?: string }) {
  if (product === 'zed') return <ZedMark className={className} />
  if (product === 'msika') return <MsikaMark className={className} />
  return <AphunziMark className={className} />
}

/** The product's full lockup, by key. */
export function ProductLogo({ product, ...props }: ZedLogoProps & { product: ProductKey }) {
  if (product === 'zed') return <ZedLogo {...props} />
  if (product === 'msika') return <MsikaLogo {...props} />
  return <AphunziLogo {...props} />
}
