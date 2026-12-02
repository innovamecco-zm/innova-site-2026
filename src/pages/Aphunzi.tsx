import { ArrowRight, Check } from 'lucide-react'
import { Island } from '../components/ui/Island'
import { PageHero } from '../components/ui/PageHero'
import { ButtonLink } from '../components/ui/ButtonLink'
import { SectionHeader } from '../components/ui/SectionHeader'
import { FinalCta } from '../components/home/FinalCta'
import { AphunziLogo } from '../components/brand/Logo'
import { Reveal, RevealItem } from '../lib/motion'
import { APHUNZI_PAGE } from '../content/products'
import { APHUNZI } from '../content/site'

/** Brand `aphunzi`: Aphunzi green only. What it is, its features (offline first), and how to get on it. No pricing. */
export default function Aphunzi() {
  return (
    <div className="aphunzi-scope">
      <Island>
        <PageHero
          brand="aphunzi"
          top={
            <div className="flex flex-col gap-3">
              <AphunziLogo size="lg" endorsed={false} />
              <p className="text-[14px] text-muted">{APHUNZI_PAGE.byline}</p>
            </div>
          }
          heading={APHUNZI_PAGE.heading}
          body={APHUNZI_PAGE.body}
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink to="/contact?need=schools" brand="aphunzi">
              {APHUNZI_PAGE.primary}
              <ArrowRight className="size-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink to={APHUNZI.url} variant="ghost" brand="aphunzi">
              {APHUNZI_PAGE.secondary}
            </ButtonLink>
          </div>
        </PageHero>
      </Island>

      {/* Features from the live app (APHUNZI.features); hidden if the list is ever emptied. */}
      {APHUNZI.features.length > 0 && (
        <Island>
          <section className="py-24 sm:py-32" aria-labelledby="features-heading">
            <div className="container-x flex flex-col gap-12">
              <Reveal>
                <SectionHeader brand="aphunzi" heading={<span id="features-heading">{APHUNZI_PAGE.featuresHeading}</span>} />
              </Reveal>
              <Reveal as="ul" className="grid gap-3 sm:grid-cols-2">
                {APHUNZI.features.map((f) => (
                  <RevealItem as="li" key={f} className="flex items-start gap-3 text-[16px] text-fg/90">
                    <Check className="mt-1 size-4 shrink-0 text-aphunzi-text" aria-hidden="true" />
                    {f}
                  </RevealItem>
                ))}
              </Reveal>
            </div>
          </section>
        </Island>
      )}

      <Island>
        <FinalCta variant="aphunzi" />
      </Island>
    </div>
  )
}
