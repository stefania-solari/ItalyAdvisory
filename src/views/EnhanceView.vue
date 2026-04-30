<template>
  <PageHero
    tag="Track 03 — Property Owner"
    title="Enhance Your"
    title-em="Property"
    body="Your Italian property is not a problem. It is a decision. We help you choose between selling, renovating, renting, converting — or waiting with a rational strategy."
    cta="Evaluate Your Property"
    cta-route="/assessment"
    secondary-label="See owner pricing"
    secondary-route="/pricing?track=enhance"
    img="https://images.unsplash.com/photo-1554995207-c18c203602cb?w=1200&q=85"
    img-alt="Casolare in pietra italiana con giardino e terrazza panoramica"
  />

  <div class="c-break reveal">
    <div class="cb-bg"><img src="https://images.unsplash.com/photo-1554995207-c18c203602cb?w=1800&q=80" alt="" role="presentation" class="c-parallax-img"></div>
    <div class="cb-tint"></div>
    <div class="cb-content">
      <span class="kicker" style="color:var(--bronze2)">The decision</span>
      <p class="cb-text" style="margin-top:14px">Sell. Renovate. Rent.<br><em>Or wait — with clarity.</em></p>
    </div>
  </div>

  <section class="section reveal" aria-labelledby="enhance-heading">
    <div class="section-2col">
      <div>
        <span class="kicker">Decision framework</span>
        <h2 id="enhance-heading" class="sh" style="margin-top:12px">Six paths.<br><em>One clear recommendation.</em></h2>
      </div>
      <p class="body-s">Whether inherited, purchased or built — the wrong decision costs more than the right advisory. We assess before recommending any path.</p>
    </div>
    <div class="opts-grid">
      <div class="ocard" v-for="p in paths" :key="p.n">
        <span class="oc-n">{{ p.n }}</span>
        <div class="oc-title">{{ p.title }}</div>
        <p class="oc-desc">{{ p.desc }}</p>
        <span class="oc-price">{{ p.price }}</span>
      </div>
    </div>
  </section>

  <div class="c-cta reveal">
    <div class="cta-bg"><img src="https://images.unsplash.com/photo-1554995207-c18c203602cb?w=1800&q=80" alt="" role="presentation" class="c-parallax-img"></div>
    <div class="cta-vignette"></div>
    <div class="cta-body">
      <h2 class="cta-h">Your Italian property<br><em>deserves a clear decision.</em></h2>
      <p class="cta-sub">Start with a Property Assessment and receive a structured path forward within two weeks.</p>
      <div class="cta-btns"><RouterLink to="/assessment" class="btn-solid-w">Evaluate Your Property</RouterLink></div>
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
const paths = [
  { n: '01', title: 'Sell it right', desc: 'Real market value, right timing, correct positioning and target buyer profile for maximum outcome.', price: 'Assessment from EUR 490' },
  { n: '02', title: 'Renovate strategically', desc: 'Feasibility study, cost analysis, contractor coordination and value-add scenarios before committing a single euro.', price: 'Feasibility Study from EUR 900' },
  { n: '03', title: 'Generate rental income', desc: 'Short or long-term rental strategy, yield analysis, required upgrades and management partner selection.', price: 'Custom advisory' },
  { n: '04', title: 'Convert or subdivide', desc: 'Planning analysis, technical feasibility and economic model for conversion to multiple units or change of use.', price: 'Project management available' },
  { n: '05', title: 'Inherited property', desc: 'Specific track for owners who have inherited Italian property and need clarity on legal situation and path forward.', price: 'Assessment from EUR 490' },
  { n: '06', title: 'Wait — strategically', desc: 'Sometimes the right answer is patience. We help you understand when, why, and how to protect value in the meantime.', price: 'Included in assessment' }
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
