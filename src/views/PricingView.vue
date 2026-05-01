<template>
  <section class="pricing-hero reveal" aria-labelledby="pricing-heading">
    <span class="kicker">Pricing — transparent &amp; performance-aligned</span>
    <div class="pricing-header-grid">
      <h1 id="pricing-heading" class="sh">Advisory priced around<br><em>your commitment.</em></h1>
      <p class="body-s">No hidden fees. Entry-level products credit toward full advisory. Success fees apply only on completion. We accept no commissions from any third party — ever.</p>
    </div>
  </section>

  <!-- Track filter (UX Fix 4 — contextual pricing) -->
  <div class="pricing-filter" role="tablist" aria-label="Filter by advisory track">
    <button
      v-for="f in filters"
      :key="f.id"
      class="pf-btn"
      :class="{ on: activeFilter === f.id }"
      role="tab"
      :aria-selected="activeFilter === f.id"
      @click="activeFilter = f.id"
    >{{ f.label }}</button>
  </div>

  <!-- All services -->
  <div v-if="activeFilter === 'all'" class="reveal">
    <div class="pgrid pgrid-3">
      <PriceCard v-for="p in allPrices.slice(0,3)" :key="p.name" v-bind="p" />
    </div>
    <div class="pgrid pgrid-3">
      <PriceCard v-for="p in allPrices.slice(3)" :key="p.name" v-bind="p" />
    </div>
  </div>

  <!-- Buy track -->
  <div v-if="activeFilter === 'buy'" class="reveal">
    <div class="pgrid pgrid-3">
      <PriceCard v-for="p in buyPrices" :key="p.name" v-bind="p" />
    </div>
  </div>

  <!-- Invest track -->
  <div v-if="activeFilter === 'invest'" class="reveal">
    <div class="pgrid pgrid-3">
      <PriceCard v-for="p in investPrices" :key="p.name" v-bind="p" />
    </div>
  </div>

  <!-- Enhance track -->
  <div v-if="activeFilter === 'enhance'" class="reveal">
    <div class="pgrid pgrid-2">
      <PriceCard v-for="p in enhancePrices" :key="p.name" v-bind="p" />
    </div>
  </div>

  <div class="c-cta reveal">
    <div class="cta-bg"><img src="https://images.unsplash.com/photo-1505761671935-60b3a7427bad?w=1800&q=80" alt="" role="presentation" class="c-parallax-img"></div>
    <div class="cta-vignette"></div>
    <div class="cta-body">
      <h2 class="cta-h">Start with an assessment.<br><em>Everything follows from there.</em></h2>
      <p class="cta-sub">Six questions. Two minutes. Personalised recommendation — free.</p>
      <div class="cta-btns"><RouterLink to="/assessment" class="btn-solid-w">Start Assessment</RouterLink></div>
    </div>
  </div>
  <SiteFooter />
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useParallax, useReveal } from '../composables/useParallax.js'
import SiteFooter from '../components/SiteFooter.vue'
import PriceCard from '../components/PriceCard.vue'

useParallax(); useReveal()

const route = useRoute()
const activeFilter = ref(route.query.track || 'all')

const filters = [
  { id: 'all', label: 'All services' },
  { id: 'buy', label: 'Buy in Italy' },
  { id: 'invest', label: 'Invest' },
  { id: 'enhance', label: 'Enhance Property' }
]

const allPrices = [
  { tier: 'Entry — all tracks', name: 'Private Consultation', price: 'EUR 90', note: 'One-time · 60 min · crediteable toward advisory', features: ['Strategic overview call','Goal and budget alignment','Location framework discussion','Next-step recommendation','Credit toward advisory within 90 days'], cta: 'Book Consultation', ctaRoute: '/assessment' },
  { tier: 'Core advisory', name: 'Buyer Advisory', price: 'From EUR 1,500', note: 'Full acquisition support · success fee on completion', featured: true, badge: 'Most requested', features: ['Location Strategy Report included','Structured property search','Shortlisting and viewings','Offer and negotiation support','Notaio and geometra coordination','Due diligence accompaniment','Completion and handover'], cta: 'Start Buyer Assessment', ctaRoute: '/assessment' },
  { tier: 'Report — buy track', name: 'Location Strategy Report', price: 'EUR 499', note: 'Delivered within 7 days · standalone or bundled', features: ['3–4 shortlisted micro-markets','Budget analysis by region','Process overview and risks','Recommended asset types','Next steps and introductions'], cta: 'Order Report', ctaRoute: '/assessment' },
  { tier: 'Investor track', name: 'Investor Assessment', price: 'EUR 750–2,000', note: 'Scope-dependent · within 10 days', features: ['Investor Readiness Score','Capital and risk profile mapping','Market opportunity overview','Deal evaluation framework','Entry strategy options'], cta: 'Request Assessment', ctaRoute: '/assessment' },
  { tier: 'Owner track', name: 'Property Assessment', price: 'EUR 490–900', note: 'Within 10 days · scalable to Feasibility Study', features: ['Property Potential Report','Sell / rent / renovate / wait analysis','Preliminary market value range','Key risks and obligations','Recommended path forward'], cta: 'Evaluate Property', ctaRoute: '/assessment' },
  { tier: 'Upside — all tracks', name: 'Success & Project Fee', price: '1% or custom', note: 'On transaction value or project completion', features: ['Applied on acquisition completion','Project management coordination','Renovation oversight','Partner network management','Aligned incentives throughout'], cta: 'Discuss Project', ctaRoute: '/assessment' }
]

const buyPrices = [
  { tier: 'Entry', name: 'Private Consultation', price: 'EUR 90', note: '60 min · crediteable toward Buyer Advisory', features: ['Goal and region framework','Budget structure discussion','Process and timeline overview','Credit toward advisory within 90 days'], cta: 'Book Consultation', ctaRoute: '/assessment' },
  { tier: 'Report', name: 'Location Strategy Report', price: 'EUR 499', note: 'Delivered within 7 days', features: ['3–4 shortlisted micro-markets','Budget analysis by region','Process overview and risks','Recommended asset types'], cta: 'Order Report', ctaRoute: '/assessment' },
  { tier: 'Full advisory', name: 'Buyer Advisory', price: 'From EUR 1,500', note: 'Full support · success fee on completion', featured: true, badge: 'Recommended', features: ['Location Strategy Report included','Structured property search','Offer and negotiation support','Notaio and geometra coordination','Due diligence and handover'], cta: 'Start Buyer Assessment', ctaRoute: '/assessment' }
]

const investPrices = [
  { tier: 'Entry', name: 'Private Consultation', price: 'EUR 90', note: '60 min · crediteable toward Investor Assessment', features: ['Capital and risk profile discussion','Italian market overview','Recommended next step','Credit toward assessment within 90 days'], cta: 'Book Consultation', ctaRoute: '/assessment' },
  { tier: 'Core', name: 'Investor Assessment', price: 'EUR 750–2,000', note: 'Scope-dependent · within 10 days', featured: true, badge: 'Recommended', features: ['Investor Readiness Score','Capital and risk profile mapping','Market opportunity overview','Deal evaluation framework','Entry strategy options'], cta: 'Request Assessment', ctaRoute: '/assessment' },
  { tier: 'Advanced', name: 'Deal Evaluation + Governance', price: 'From EUR 1,500', note: 'Per deal or ongoing · custom scope', features: ['Economic analysis and scenarios','Risk mapping and due diligence','Post-acquisition monitoring','Portfolio coordination'], cta: 'Discuss Your Deal', ctaRoute: '/assessment' }
]

const enhancePrices = [
  { tier: 'Start here', name: 'Property Assessment', price: 'EUR 490–900', note: 'Within 10 days · all owner situations', featured: true, badge: 'Start here', features: ['Property Potential Report','Sell / rent / renovate / wait analysis','Preliminary market value range','Key risks and legal obligations','Recommended path and next steps'], cta: 'Evaluate Your Property', ctaRoute: '/assessment' },
  { tier: 'Next step', name: 'Feasibility Study & Project Management', price: 'From EUR 900', note: 'Follows the assessment · scope-based', features: ['Technical and economic feasibility','Renovation cost and timeline analysis','Contractor and partner coordination','Ongoing project oversight','Success fee on completion where applicable'], cta: 'Discuss Your Project', ctaRoute: '/assessment' }
]
</script>

<style scoped>
.pricing-hero { padding: 48px 20px 36px; border-bottom: 1px solid var(--rule); background: var(--p); }
@media (min-width: 768px) { .pricing-hero { padding: 64px 32px 48px; } }
@media (min-width: 1024px) { .pricing-hero { padding: 88px 48px 64px; } }
.pricing-header-grid {
  display: flex; flex-direction: column; gap: 20px; margin-top: 12px;
}
@media (min-width: 768px) { .pricing-header-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 56px; align-items: end; } }
@media (min-width: 1024px) { .pricing-header-grid { gap: 80px; } }
.sh { font-family: var(--serif); font-size: clamp(26px,4vw,50px); font-weight: 300; line-height: 1.06; color: var(--ink); letter-spacing: -.008em; }
.sh em { font-style: italic; }

.pricing-filter {
  display: flex; border-bottom: 1px solid var(--rule); background: var(--w);
  overflow-x: auto; -webkit-overflow-scrolling: touch;
}
.pf-btn {
  font-family: var(--sans); font-size: 11px; letter-spacing: .08em; text-transform: uppercase;
  padding: 0 16px; height: 44px; display: flex; align-items: center; flex-shrink: 0;
  color: var(--sl2); cursor: pointer; border: none; background: transparent;
  border-bottom: 2px solid transparent; transition: all .25s; font-weight: 400; min-width: 44px;
}
@media (min-width: 768px) { .pf-btn { padding: 0 26px; } }
.pf-btn:hover { color: var(--ink); }
.pf-btn.on { color: var(--ink); font-weight: 500; border-bottom-color: var(--navy); }

/* Pricing grids — mobile: 1col, tablet: 2col, desktop: 3col */
.pgrid { display: grid; border-top: 1px solid var(--rule); grid-template-columns: 1fr; }
@media (min-width: 640px) { .pgrid-3 { grid-template-columns: repeat(2,1fr); } }
@media (min-width: 1024px) { .pgrid-3 { grid-template-columns: repeat(3,1fr); } }
.pgrid-2 { grid-template-columns: 1fr; }
@media (min-width: 640px) { .pgrid-2 { grid-template-columns: repeat(2,1fr); max-width: 800px; } }
</style>
