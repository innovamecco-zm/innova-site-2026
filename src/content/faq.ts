import { PAYMENT_METHODS, ZED_CRM } from './site'

export interface FaqItem {
  q: string
  a: string
  /** Substrings of `a` to render as links: { text: href }. A value of 'zed-whatsapp' uses the Zed CRM WhatsApp link. */
  links?: Record<string, string>
}

export const ZED_FAQ: FaqItem[] = [
  {
    q: 'Is there a free trial?',
    // "you don’t need a credit card" — see TODO(owner) on ZED_CRM.noCard.
    a: `Yes. Every plan starts with a ${ZED_CRM.trial}, and you don’t need a credit card. Sign up at zedcrms.com.`,
    links: { 'zedcrms.com': ZED_CRM.signupUrl },
  },
  {
    q: 'How do I pay?',
    a: `In Kwacha, by ${PAYMENT_METHODS}.`,
  },
  {
    q: 'Why is it priced in Kwacha?',
    a: 'Because that’s what you earn in. You don’t lose money to exchange rates or card fees on a dollar subscription.',
  },
  {
    q: 'Can I use it on my phone?',
    a: 'Yes. Zed CRM installs as an app on Android and iPhone, straight from the browser.',
  },
  {
    q: 'Where is my data kept?',
    a: 'Each business’s data is kept on its own and backed up. It’s never mixed with another company’s.',
  },
  {
    q: 'Can you help us move from spreadsheets?',
    a: 'Yes. Message the Zed CRM team on WhatsApp and we’ll help you bring your existing contacts and leads across.',
    links: { WhatsApp: 'zed-whatsapp' },
  },
]

export const MSIKA_FAQ: FaqItem[] = [
  {
    q: 'Can I buy on the site?',
    a: 'Not yet. You order directly with the trader on WhatsApp, then pay and collect at the stall.',
  },
  {
    q: 'Is my shop eligible if I’m not in a market?',
    a: 'Yes, if you have a fixed spot. Street shops are listed by area.',
  },
  {
    q: 'How do I get the verified badge?',
    a: 'Our team confirms your stall by phone or a visit.',
  },
]
