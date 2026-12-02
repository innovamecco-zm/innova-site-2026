import { ArrowRight, Check } from 'lucide-react'
import type { ReactNode } from 'react'
import { Island } from '../components/ui/Island'
import { PageHero } from '../components/ui/PageHero'
import { ButtonLink } from '../components/ui/ButtonLink'
import { FinalCta } from '../components/home/FinalCta'
import { MsikaLogo, AphunziLogo, ZedLogo } from '../components/brand/Logo'
import { Reveal, RevealItem } from '../lib/motion'
import { BRAND, type Brand } from '../lib/brand'
import { MSIKA_PAGE, PRODUCTS_PAGE, APHUNZI_PAGE, ZED_FEATURES, ZED_INTRO } from '../content/products'
import { CURRENCY, PLANS } from '../content/pricing'
import { APHUNZI, MSIKA, ZED_CRM } from '../content/site'

interface ProductSectionProps {
  id: string
  brand: Exclude<Brand, 'meco'>
  logo: ReactNode
  pitch: string
  points: string[]
  meta?: string
  cta: { label: string; to: string }
}

/** One product, in its own brand only: logo, pitch, confirmed points, CTA. */
function ProductSection({ id, brand, logo, pitch, points, meta, cta }: ProductSectionProps) {
  const b = BRAND[brand]
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={`${b.scope} scroll-mt-20`}>
      <Reveal className={`card ${b.edge} relative overflow-hidden`}>
        <div aria-hidden="true" className={`pointer-events-none absolute -left-40 -top-40 h-[420px] w-[420px] opacity-25 ${b.glow}`} />
        <div className="relative grid gap-8 p-6 sm:p-10 lg:grid-cols-[1.1fr_1fr] lg:gap-12 lg:p-12">
          <div className="flex flex-col gap-5">
            <RevealItem>
              <h2 id={`${id}-heading`}>{logo}</h2>
            </RevealItem>
            <RevealItem>
              <p className="text-[17px] leading-[1.65] text-fg/85">{pitch}</p>
            </RevealItem>
            {meta && (
              <RevealItem>
                <p className="text-[15px] font-medium">{meta}</p>
              </RevealItem>
            )}
            <RevealItem>
              <ButtonLink to={cta.to} brand={brand}>
                {cta.label}
                <ArrowRight className="size-4" aria-hidden="true" />
              </ButtonLink>
            </RevealItem>
          </div>
          <RevealItem as="ul" className="flex flex-col gap-3 self-center">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-3 text-[15px] leading-[1.55] text-fg/90">
                <Check className={`mt-0.5 size-4 shrink-0 ${b.icon}`} aria-hidden="true" />
                {p}
              </li>
            ))}
          </RevealItem>
        </div>
      </Reveal>
    </section>
  )
}

export default function ProductsIndex() {
  return (
    <>
      <Island>
        <PageHero eyebrow={PRODUCTS_PAGE.eyebrow} heading={PRODUCTS_PAGE.heading} body={PRODUCTS_PAGE.body} />
      </Island>

      <Island>
        <div className="container-x flex flex-col gap-8 py-24 sm:py-32">
          <ProductSection
            id="zed-crm"
            brand="zed"
            logo={<ZedLogo size="md" />}
            pitch={`${ZED_INTRO.tagline} ${ZED_INTRO.body}`}
            points={ZED_FEATURES.slice(0, 4).map((f) => f.title)}
            meta={`From ${CURRENCY}${PLANS[0].price}/month · ${ZED_CRM.trial}`}
            cta={{ label: 'Explore Zed CRM', to: '/products/zed-crm' }}
          />
          <ProductSection
            id="msika"
            brand="msika"
            logo={<MsikaLogo size="md" />}
            pitch={MSIKA_PAGE.body}
            points={[...MSIKA_PAGE.buyers.points, MSIKA.pricing]}
            cta={{ label: 'Explore Msika', to: '/products/msika' }}
          />
          <ProductSection
            id="aphunzi"
            brand="aphunzi"
            logo={<AphunziLogo size="md" />}
            pitch={APHUNZI_PAGE.body}
            points={APHUNZI.features.slice(0, 4)}
            cta={{ label: 'Explore Aphunzi', to: '/products/aphunzi' }}
          />
        </div>
      </Island>

      <Island>
        <FinalCta variant="company" />
      </Island>
    </>
  )
}
