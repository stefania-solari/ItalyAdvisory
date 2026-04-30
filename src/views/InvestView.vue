<template>
  <PageHero
    tag="Track 02 — Capital Investor"
    title="Invest in"
    title-em="Italy"
    body="If you have capital, the real risk is improvising. Structured advisory for investors who require method, risk control and evaluated opportunities."
    cta="Request Investor Assessment"
    cta-route="/assessment"
    secondary-label="See investor pricing"
    secondary-route="/pricing?track=invest"
    img="https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1200&q=85"
    img-alt="Interno di villa italiana con archi in pietra e soffitti a volta"
  />

  <div class="c-quote reveal">
    <div class="cq-bg"><img src="https://images.unsplash.com/photo-1544164559-21bb6e304a47?w=1800&q=80" alt="" role="presentation" class="c-parallax-img"></div>
    <div class="cq-vignette"></div>
    <div class="cq-body">
      <p class="cq-text">"A beautiful property is not always a good investment. The Italian market rewards structured investors — and penalises those who fall in love before understanding the numbers."</p>
      <span class="cq-attr">Investor Track · IPA</span>
    </div>
  </div>

  <section class="section reveal" aria-labelledby="invest-services-heading">
    <div class="section-2col">
      <div>
        <span class="kicker">What we deliver</span>
        <h2 id="invest-services-heading" class="sh" style="margin-top:12px">From capital to<br><em>structured decision.</em></h2>
      </div>
      <p class="body-s">We help investors separate emotional attraction from economic logic — and build a thesis before committing capital to any Italian real estate opportunity.</p>
    </div>
    <div class="opts-grid">
      <div class="ocard" v-for="s in services" :key="s.n">
        <span class="oc-n">{{ s.n }}</span>
        <div class="oc-title">{{ s.title }}</div>
        <p class="oc-desc">{{ s.desc }}</p>
        <span class="oc-price">{{ s.price }}</span>
      </div>
    </div>
  </section>

  <div class="c-cta reveal">
    <div class="cta-bg"><img src="https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1800&q=80" alt="" role="presentation" class="c-parallax-img"></div>
    <div class="cta-vignette"></div>
    <div class="cta-body">
      <h2 class="cta-h">Capital without method<br><em>is not an investment.</em></h2>
      <p class="cta-sub">Request a private investor assessment and understand your real position in the Italian market.</p>
      <div class="cta-btns"><RouterLink to="/assessment" class="btn-solid-w">Request Investor Assessment</RouterLink></div>
    </div>
  </div>

  <SiteFooter />
</template>

<script setup>
import { RouterLink } from 'vue-router'
import { useParallax, useReveal } from '../composables/useParallax.js'
import PageHero from '../components/PageHero.vue'
import SiteFooter from '../components/SiteFooter.vue'

useParallax(); useReveal()

const services = [
  { n: '01', title: 'Investor Assessment', desc: 'Evaluate capital, risk tolerance, investment horizon, target return and liquidity expectations before engaging any market or deal.', price: 'From EUR 750' },
  { n: '02', title: 'Deal Evaluation', desc: 'Economic analysis, scenario modelling, risk mapping and due diligence framework for a specific opportunity you have identified.', price: 'From EUR 1,500' },
  { n: '03', title: 'Ongoing Governance', desc: 'Post-acquisition monitoring, reporting, technical coordination and long-term value protection for your Italian real estate portfolio.', price: 'Custom fee' }
]
</script>

<style scoped>
.sh { font-family: var(--serif); font-size: clamp(32px,3.5vw,48px); font-weight: 300; line-height: 1.06; color: var(--ink); letter-spacing: -.008em; }
.sh em { font-style: italic; }
.opts-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 1px; background: var(--rule); border: 1px solid var(--rule); }
.ocard { background: var(--w); padding: 40px 34px; transition: background .25s; }
.ocard:hover { background: var(--p); }
.oc-n { font-family: var(--sans); font-size: 11px; letter-spacing: .18em; text-transform: uppercase; color: var(--sl2); font-weight: 300; display: block; margin-bottom: 13px; }
.oc-title { font-family: var(--serif); font-size: 20px; font-weight: 400; color: var(--ink); margin-bottom: 8px; }
.oc-desc { font-family: var(--sans); font-size: 12px; color: var(--sl); line-height: 1.65; font-weight: 300; }
.oc-price { font-family: var(--sans); font-size: 11px; letter-spacing: .1em; color: var(--bronze); font-weight: 500; margin-top: 14px; display: block; text-transform: uppercase; }
</style>
