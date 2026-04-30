import { ref, computed } from 'vue'

// ── Track state (which advisory track is active) ──
export const activeTrack = ref('buy') // 'buy' | 'invest' | 'enhance'

export function setTrack(track) {
  activeTrack.value = track
}

export const trackData = {
  buy: {
    label: 'Buy in Italy',
    tag: 'Track 01 — Foreign Buyer',
    title: 'Buy in',
    titleEm: 'Italy',
    body: 'Strategic advisory for international buyers who need clarity on region, process and budget before the search begins. Budget EUR 250k–2M+.',
    cta: 'Start Buyer Assessment',
    ctaRoute: '/assessment',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=900&q=80',
    imageAlt: 'Villa e vigneti nelle colline toscane con cipressi',
    testimonial: {
      text: '"We had been looking at listings for two years without clarity. In one session we finally understood which region and which budget were right for us."',
      name: 'Anna H.',
      role: 'Munich, Germany · Lifestyle buyer, Piemonte'
    }
  },
  invest: {
    label: 'Invest',
    tag: 'Track 02 — Capital Investor',
    title: 'Invest in',
    titleEm: 'Italy',
    body: 'Not looking for a home — looking for method, risk control and rigorously evaluated opportunities. Capital EUR 100k–5M+. Family offices and HNWI investors.',
    cta: 'Request Investor Assessment',
    ctaRoute: '/assessment',
    image: 'https://images.unsplash.com/photo-1544164559-21bb6e304a47?w=900&q=80',
    imageAlt: 'Villa italiana di lusso con giardino e terrazza panoramica',
    testimonial: {
      text: '"The Investor Assessment gave me the structured framework I was missing. I finally understood risk, return and execution — not just the property itself."',
      name: 'Michael K.',
      role: 'New York, USA · Capital investor, Puglia'
    }
  },
  enhance: {
    label: 'Enhance',
    tag: 'Track 03 — Property Owner',
    title: 'Enhance Your',
    titleEm: 'Property',
    body: 'You already own an Italian property. We help you decide with clarity: sell, renovate, rent, convert — or wait with a rational strategy. Property EUR 150k+.',
    cta: 'Evaluate Your Property',
    ctaRoute: '/assessment',
    image: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?w=900&q=80',
    imageAlt: 'Casolare in pietra italiana con giardino e terrazza',
    testimonial: {
      text: '"I inherited a farmhouse in Umbria and had no idea what to do. The Property Assessment gave me a clear decision framework within two weeks."',
      name: 'Claire W.',
      role: 'London, UK · Property owner, Umbria'
    }
  }
}

// ── Assessment state ──
export const assessmentAnswers = ref([])
export const assessmentScore = ref(null)

const questions = [
  {
    q: 'What is your primary goal in Italy?',
    opts: ['Buy a lifestyle or second home', 'Invest capital in real estate', 'Enhance a property I already own', 'Still exploring options']
  },
  {
    q: 'What is your approximate budget or capital?',
    opts: ['Under EUR 100k', 'EUR 100k – 250k', 'EUR 250k – 700k', 'EUR 700k+']
  },
  {
    q: 'Do you have a preferred region in mind?',
    opts: ['Yes — specific area', 'Two or three options', 'No — I need location strategy', 'Open to advisor recommendation']
  },
  {
    q: 'What is your timeline?',
    opts: ['Within 3 months', '3 to 12 months', '1 to 2 years', 'Long-term exploration']
  },
  {
    q: 'What level of support do you need?',
    opts: ['Guidance only', 'Strategic advice + expert introductions', 'Full end-to-end accompaniment', 'Need to understand options first']
  },
  {
    q: 'What matters most to your decision?',
    opts: ['Lifestyle and personal enjoyment', 'Investment return and growth', 'Risk control and due diligence', 'Simplifying a complex situation']
  }
]

export { questions }

export function computeScore(answers) {
  let sc = 0
  if (answers[1] === 'EUR 250k – 700k') sc += 20
  if (answers[1] === 'EUR 700k+') sc += 30
  if (answers[1] === 'Under EUR 100k') sc -= 10
  if (answers[3] === 'Within 3 months') sc += 25
  if (answers[3] === '3 to 12 months') sc += 12
  if (answers[4] === 'Full end-to-end accompaniment') sc += 25
  if (answers[0] === 'Still exploring options') sc -= 10
  if (answers[0] === 'Invest capital in real estate') sc += 10

  if (sc >= 65) return {
    profile: 'Priority',
    rec: 'Private Consultation + Advisory Proposal',
    desc: 'Based on your profile you are a strong fit for our advisory service. Book a private consultation (EUR 90), crediteable toward full engagement within 90 days.',
    cta: 'Book Private Consultation',
    pricingTrack: answers[0]?.includes('Invest') ? 'invest' : answers[0]?.includes('own') ? 'enhance' : 'buy'
  }
  if (sc >= 35) return {
    profile: 'Qualified',
    rec: 'Location Strategy Report or Assessment',
    desc: 'A dedicated report will give you strategic clarity before committing to full advisory. Location Strategy Report from EUR 499.',
    cta: 'See Pricing',
    pricingTrack: answers[0]?.includes('Invest') ? 'invest' : answers[0]?.includes('own') ? 'enhance' : 'buy'
  }
  if (sc >= 10) return {
    profile: 'Warm',
    rec: 'Italy Buyer Starter Guide (free)',
    desc: 'Start with our free guide to understand the Italian market. Return when ready for the next step.',
    cta: 'Get Free Guide',
    pricingTrack: 'buy'
  }
  return {
    profile: 'Exploring',
    rec: 'Free Guide + Newsletter',
    desc: 'Start with our free guide. Subscribe for ongoing location intelligence — no commitment, no sales calls.',
    cta: 'Get Free Guide',
    pricingTrack: 'buy'
  }
}
