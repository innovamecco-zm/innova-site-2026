import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ButtonLink } from '../ui/ButtonLink'
import type { NavItem } from '../../content/nav'
import { BRAND, type Brand } from '../../lib/brand'

interface ProductSubBarProps {
  brand: Exclude<Brand, 'meco'>
  /** Product page path (logo links back to the top). */
  home: string
  logo: ReactNode
  /** Product name, for the section nav's accessible label. */
  name: string
  links: NavItem[]
  cta: { label: string; to: string }
}

/** Sticky product bar under the main nav on a product page: logo, section anchors, one CTA. */
export function ProductSubBar({ brand, home, logo, name, links, cta }: ProductSubBarProps) {
  const b = BRAND[brand]
  return (
    <div
      className={`${b.scope} sticky top-16 z-40 border-b bg-bg/95 md:bg-bg/80 md:backdrop-blur-xl`}
      style={{ borderColor: 'color-mix(in srgb, var(--b) 30%, transparent)' }}
    >
      <div className="container-x flex h-14 items-center justify-between gap-4">
        <Link to={home} className="min-w-0 rounded-md">
          {logo}
        </Link>
        <nav aria-label={`${name} sections`} className="hidden md:block">
          <ul className="flex items-center gap-1">
            {links.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="rounded-full px-3 py-2 text-[14px] font-medium text-muted transition-colors hover:text-fg">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ButtonLink to={cta.to} size="sm" brand={brand} className="shrink-0">
          {cta.label}
        </ButtonLink>
      </div>
    </div>
  )
}
