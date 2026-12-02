import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ChevronDown, Menu, X } from 'lucide-react'
import { Logo, ProductMark } from '../brand/Logo'
import { ALL_PRODUCTS, NAV, PRODUCT_NAV } from '../../content/nav'
import { WHATSAPP_URLS } from '../../content/site'
import { ButtonLink } from '../ui/ButtonLink'

/** Desktop "Products" dropdown: each product with its mark and one-line description. */
function ProductsMenu({ active }: { active: boolean }) {
  const { pathname } = useLocation()
  // Remembers the page it was opened on, so navigating closes it.
  const [openOn, setOpenOn] = useState<string | null>(null)
  const open = openOn === pathname
  const wrap = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpenOn(null)
    const onPointer = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpenOn(null)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onPointer)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onPointer)
    }
  }, [open])

  return (
    <div
      ref={wrap}
      className="relative"
      // Close when keyboard focus leaves the menu.
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpenOn(null)
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls="products-menu"
        onClick={() => setOpenOn(open ? null : pathname)}
        className={`inline-flex items-center gap-1 rounded-full px-3 py-2 text-[14px] font-medium transition-colors ${
          active || open ? 'text-fg' : 'text-muted hover:text-fg'
        }`}
      >
        Products
        <ChevronDown className={`size-4 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
      {open && (
        <div
          id="products-menu"
          className="card absolute left-1/2 top-full z-50 mt-2 w-[360px] -translate-x-1/2 p-2"
        >
          <ul className="flex flex-col">
            {PRODUCT_NAV.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="flex items-start gap-3 rounded-[10px] p-3 transition-colors hover:bg-white/[0.04]">
                  <ProductMark product={item.product} className="mt-0.5 size-6 shrink-0" />
                  <span className="flex flex-col gap-0.5">
                    <span className="text-[14px] font-semibold text-fg">{item.label}</span>
                    <span className="text-[13px] leading-[1.4] text-muted">{item.line}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-1 border-t border-line pt-1">
            <Link to={ALL_PRODUCTS.to} className="block rounded-[10px] p-3 text-[14px] font-medium text-fg/90 transition-colors hover:bg-white/[0.04]">
              {ALL_PRODUCTS.label} →
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}

export function Nav() {
  const { pathname } = useLocation()
  const productsActive = pathname.startsWith('/products')
  // The sheet remembers which page it was opened on, so navigating closes it.
  const [openOn, setOpenOn] = useState<string | null>(null)
  const open = openOn === pathname
  const setOpen = (next: boolean | ((v: boolean) => boolean)) =>
    setOpenOn((typeof next === 'function' ? next(open) : next) ? pathname : null)
  // Mobile: the Products group starts open when you're on a product page.
  const [productsOpen, setProductsOpen] = useState(false)

  // Lock page scroll and close on Escape while the sheet is open.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpenOn(null)
    document.documentElement.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.documentElement.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const mobileLink = ({ isActive }: { isActive: boolean }) =>
    `flex h-16 items-center gap-3 text-[24px] font-semibold tracking-[-0.02em] ${isActive ? 'text-fg' : 'text-muted'}`

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/95 md:bg-bg/70 md:backdrop-blur-xl md:backdrop-saturate-150">
      <div className="container-x flex h-16 items-center justify-between gap-6">
        <Link to="/" aria-label="Meco Innova — home" className="rounded-md">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            <li>
              <ProductsMenu active={productsActive} />
            </li>
            {NAV.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[14px] font-medium transition-colors ${isActive ? 'text-fg' : 'text-muted hover:text-fg'}`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <ButtonLink to={WHATSAPP_URLS.meco} variant="ghost" size="sm">
            WhatsApp
          </ButtonLink>
          <ButtonLink to="/contact" size="sm">
            Talk to us
          </ButtonLink>
        </div>

        <button
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-full border border-line text-fg lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => {
            setProductsOpen(productsActive)
            setOpen((v) => !v)
          }}
        >
          {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <div
          id="mobile-menu"
          data-lenis-prevent
          className="fixed inset-x-0 bottom-0 top-16 z-40 flex flex-col overflow-y-auto border-t border-line bg-bg lg:hidden"
        >
          <nav aria-label="Mobile" className="container-x flex-1 py-8">
            <ul className="flex flex-col">
              <li className="border-b border-line">
                <button
                  type="button"
                  aria-expanded={productsOpen}
                  aria-controls="mobile-products"
                  onClick={() => setProductsOpen((v) => !v)}
                  className={`flex h-16 w-full items-center justify-between text-[24px] font-semibold tracking-[-0.02em] ${
                    productsActive ? 'text-fg' : 'text-muted'
                  }`}
                >
                  Products
                  <ChevronDown className={`size-6 transition-transform duration-200 ${productsOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                </button>
                {productsOpen && (
                  <ul id="mobile-products" className="flex flex-col gap-1 pb-4">
                    {PRODUCT_NAV.map((item) => (
                      <li key={item.to}>
                        <Link to={item.to} className="flex items-start gap-3 rounded-[10px] py-3">
                          <ProductMark product={item.product} className="mt-0.5 size-6 shrink-0" />
                          <span className="flex flex-col gap-0.5">
                            <span className="text-[17px] font-semibold text-fg">{item.label}</span>
                            <span className="text-[14px] leading-[1.4] text-muted">{item.line}</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                    <li>
                      <Link to={ALL_PRODUCTS.to} className="block py-3 text-[15px] font-medium text-fg/90">
                        {ALL_PRODUCTS.label} →
                      </Link>
                    </li>
                  </ul>
                )}
              </li>
              {NAV.map((item) => (
                <li key={item.to} className="border-b border-line">
                  <NavLink to={item.to} className={mobileLink}>
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="container-x flex flex-col gap-3 pb-10">
            <ButtonLink to="/contact">Talk to us</ButtonLink>
            <ButtonLink to={WHATSAPP_URLS.meco} variant="ghost">
              WhatsApp
            </ButtonLink>
          </div>
        </div>
      )}
    </header>
  )
}
