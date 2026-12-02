import { ArrowRight } from 'lucide-react'
import { CTA_BANDS, type CtaVariant } from '../../content/home'
import { WHATSAPP_URLS } from '../../content/site'
import { BRAND, type Brand } from '../../lib/brand'
import { Reveal, RevealItem } from '../../lib/motion'
import { ButtonLink } from '../ui/ButtonLink'
import { WhatsAppIcon } from '../layout/WhatsAppFab'

/** WhatsApp link per band: each product's band asks about that product, on its own number. */
const WHATSAPP: Record<CtaVariant, string> = {
  company: WHATSAPP_URLS.meco,
  services: WHATSAPP_URLS.services,
  zed: WHATSAPP_URLS.zed,
  msika: WHATSAPP_URLS.msika,
  aphunzi: WHATSAPP_URLS.aphunzi,
}

/** Which brand styles each band. `company` and `services` are Meco; product bands use only their own colour. */
const BAND_BRAND: Record<CtaVariant, Brand> = {
  company: 'meco',
  services: 'meco',
  zed: 'zed',
  msika: 'msika',
  aphunzi: 'aphunzi',
}

/** Closing CTA band. */
export function FinalCta({ variant }: { variant: CtaVariant }) {
  const band = CTA_BANDS[variant]
  const brand = BAND_BRAND[variant]
  const b = BRAND[brand]

  return (
    <section className={`cv-auto pb-24 sm:pb-32 ${b.scope}`} aria-labelledby="final-cta-heading">
      <div className="container-x">
        <Reveal className={`card overflow-hidden px-6 py-16 text-center sm:px-12 sm:py-20 ${b.edge}`}>
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-0 -bottom-48 mx-auto h-96 max-w-[900px] opacity-35 ${b.glow}`}
          />
          <div className="relative flex flex-col items-center gap-6">
            <RevealItem>
              <h2 id="final-cta-heading" className="max-w-[720px] text-[32px] font-semibold leading-[1.1] sm:text-[48px]">
                {band.heading}
              </h2>
            </RevealItem>
            {band.body && (
              <RevealItem>
                <p className="max-w-[560px] text-[17px] leading-[1.6] text-muted">{band.body}</p>
              </RevealItem>
            )}
            <RevealItem className="flex w-full flex-col justify-center gap-3 pt-2 sm:w-auto sm:flex-row">
              <ButtonLink to={band.primaryTo} brand={brand}>
                {band.primary}
                <ArrowRight className="size-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink to={WHATSAPP[variant]} variant="ghost" brand={brand}>
                <WhatsAppIcon className="size-4" />
                {band.secondary}
              </ButtonLink>
            </RevealItem>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
