import { ArrowRight, BadgeCheck, Check } from 'lucide-react'
import { Island } from '../components/ui/Island'
import { PageHero } from '../components/ui/PageHero'
import { ButtonLink } from '../components/ui/ButtonLink'
import { SectionHeader } from '../components/ui/SectionHeader'
import { Accordion } from '../components/ui/Accordion'
import { FinalCta } from '../components/home/FinalCta'
import { ProductSubBar } from '../components/layout/ProductSubBar'
import { MsikaLogo } from '../components/brand/Logo'
import { Reveal, RevealItem } from '../lib/motion'
import { MSIKA_PAGE } from '../content/products'
import { MSIKA_FAQ } from '../content/faq'
import { MSIKA_SUBNAV } from '../content/nav'
import { MSIKA } from '../content/site'

/** A "For buyers" / "For traders" column. */
function PointsCard({ id, heading, points }: { id: string; heading: string; points: string[] }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="card scroll-mt-32 p-6 sm:p-8">
      <Reveal className="flex flex-col gap-6">
        <h2 id={`${id}-heading`} className="text-[24px] font-semibold leading-[1.2] sm:text-[28px]">
          {heading}
        </h2>
        <RevealItem as="ul" className="flex flex-col gap-3">
          {points.map((p) => (
            <li key={p} className="flex items-start gap-3 text-[16px] leading-[1.55] text-fg/90">
              <Check className="mt-1 size-4 shrink-0 text-msika-text" aria-hidden="true" />
              {p}
            </li>
          ))}
        </RevealItem>
      </Reveal>
    </section>
  )
}

/** Whole page is brand `msika`: Msika green and orange only. Nav and footer stay Meco. */
export default function Msika() {
  const { buyers, traders, verified, pricing } = MSIKA_PAGE
  return (
    <div className="msika-scope">
      <ProductSubBar
        brand="msika"
        home="/products/msika"
        logo={<MsikaLogo />}
        name={MSIKA.name}
        links={MSIKA_SUBNAV}
        cta={{ label: MSIKA_PAGE.primary, to: MSIKA.url }}
      />

      <Island>
        <PageHero
          brand="msika"
          top={
            <div className="flex flex-col gap-3">
              <MsikaLogo size="lg" endorsed={false} />
              <p className="text-[14px] text-muted">
                {MSIKA.tagline} · {MSIKA_PAGE.byline}
              </p>
            </div>
          }
          eyebrow={MSIKA.hook}
          heading={MSIKA_PAGE.heading}
          body={MSIKA_PAGE.body}
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink to={MSIKA.url} brand="msika">
              {MSIKA_PAGE.primary}
              <ArrowRight className="size-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink to={MSIKA.signupUrl} variant="ghost" brand="msika">
              {MSIKA_PAGE.secondary}
            </ButtonLink>
          </div>
        </PageHero>
      </Island>

      <Island>
        <div className="container-x grid gap-4 py-24 sm:py-32 lg:grid-cols-2">
          <PointsCard id="buyers" heading={buyers.heading} points={buyers.points} />
          <PointsCard id="traders" heading={traders.heading} points={traders.points} />
        </div>
      </Island>

      <Island>
        <section className="cv-auto border-t border-line py-24 sm:py-32" aria-labelledby="trust-heading">
          <Reveal className="container-x grid gap-4 lg:grid-cols-2">
            <RevealItem className="card edge-msika flex flex-col gap-4 p-6 sm:p-8">
              <h2 id="trust-heading" className="flex items-center gap-2 text-[22px] font-semibold">
                <BadgeCheck className="size-6 text-msika-text" aria-hidden="true" />
                {verified.heading}
              </h2>
              <p className="text-[16px] leading-[1.6] text-fg/85">{verified.body}</p>
            </RevealItem>
            <RevealItem className="card flex flex-col gap-4 p-6 sm:p-8">
              <h2 className="text-[22px] font-semibold">{pricing.heading}</h2>
              <p className="text-[16px] leading-[1.6] text-fg/85">{MSIKA.pricing}</p>
            </RevealItem>
          </Reveal>
        </section>
      </Island>

      <Island>
        <section id="faq" className="cv-auto scroll-mt-32 border-t border-line py-24 sm:py-32" aria-labelledby="faq-heading">
          <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr]">
            <Reveal>
              <SectionHeader brand="msika" eyebrow="FAQ" heading={<span id="faq-heading">Common questions.</span>} />
            </Reveal>
            <Accordion items={MSIKA_FAQ} />
          </div>
        </section>
      </Island>

      <Island>
        <FinalCta variant="msika" />
      </Island>
    </div>
  )
}
