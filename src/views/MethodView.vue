<template>
  <!-- Mobile: image hidden, text full width. Desktop: split -->
  <div class="hiw">
    <div class="hiw-img" aria-hidden="true">
      <img src="https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1000&q=80" alt="">
    </div>
    <div class="hiw-text">
      <span class="kicker">Method</span>
      <h1 class="sh" style="margin-top:12px">How It<br><em>Works</em></h1>
      <div class="rule-line"></div>
      <p class="body-s">Strategy before search. Built around your objective — not around available inventory.</p>
      <div class="hiw-steps" role="list">
        <div class="hstep" role="listitem" v-for="s in steps" :key="s.n">
          <div class="hs-n">{{ s.n }}</div>
          <div>
            <div class="hs-title">{{ s.title }}</div>
            <div class="hs-desc">{{ s.desc }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <CredentialStrip />
  <div class="c-cta reveal">
    <div class="cta-bg"><img src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1800&q=80" alt="" role="presentation" class="c-parallax-img"></div>
    <div class="cta-vignette"></div>
    <div class="cta-body">
      <h2 class="cta-h">Ready to start<br><em>the right way?</em></h2>
      <p class="cta-sub">Two minutes. Six questions. A personalised next step.</p>
      <div class="cta-btns"><RouterLink to="/assessment" class="btn-solid-w">Start Assessment</RouterLink></div>
    </div>
  </div>
  <SiteFooter />
</template>
<script setup>
import { RouterLink } from 'vue-router'
import { useParallax, useReveal } from '../composables/useParallax.js'
import CredentialStrip from '../components/CredentialStrip.vue'
import SiteFooter from '../components/SiteFooter.vue'
useParallax(); useReveal()
const steps = [
  { n: '01', title: 'Assessment & qualification', desc: 'Online assessment identifies profile, budget, timeline and objective. Generates a personalised recommendation before any human time is invested.' },
  { n: '02', title: 'Private consultation', desc: '60-minute strategic call. EUR 90, crediteable toward full engagement within 90 days.' },
  { n: '03', title: 'Strategy report or assessment', desc: 'Location Strategy Report, Investor Assessment or Property Potential Assessment — reviewed by a senior advisor before delivery.' },
  { n: '04', title: 'Expert network activation', desc: 'Selected notaio, geometra, architect, attorney and local broker — specific to your region. No generic lists. No commissions.' },
  { n: '05', title: 'Execution support', desc: 'Accompaniment through offer, negotiation, due diligence, deed and handover. Success fee on completion only.' }
]
</script>
<style scoped>
/* Mobile: text only, full width */
.hiw { display: flex; flex-direction: column; border-bottom: 1px solid var(--rule); }
/* Desktop: split */
@media (min-width: 1024px) {
  .hiw { display: grid; grid-template-columns: 1fr 1fr; min-height: calc(100vh - 60px); }
}
.hiw-img { display: none; }
@media (min-width: 1024px) { .hiw-img { display: block; position: relative; overflow: hidden; } }
.hiw-img img { width: 100%; height: 100%; object-fit: cover; filter: brightness(.28) saturate(.42); }
.hiw-text {
  padding: 48px 20px;
  background: var(--w);
}
@media (min-width: 768px) { .hiw-text { padding: 64px 32px; } }
@media (min-width: 1024px) { .hiw-text { padding: 76px 56px; border-left: 1px solid var(--rule); overflow-y: auto; } }
.sh { font-family: var(--serif); font-size: clamp(28px,3.5vw,46px); font-weight: 300; line-height: 1.06; color: var(--ink); }
.sh em { font-style: italic; }
.hiw-steps { margin-top: 32px; }
.hstep {
  display: grid; grid-template-columns: 36px 1fr; gap: 12px;
  padding: 18px 0; border-bottom: 1px solid var(--rule); transition: padding-left .25s;
}
.hstep:first-child { border-top: 1px solid var(--rule); }
.hstep:hover { padding-left: 4px; }
.hs-n { font-family: var(--serif); font-size: 12px; font-weight: 400; color: var(--bronze); padding-top: 2px; }
.hs-title { font-family: var(--sans); font-size: 11px; font-weight: 500; text-transform: uppercase; letter-spacing: .08em; color: var(--ink); margin-bottom: 4px; }
.hs-desc { font-family: var(--sans); font-size: 12px; color: var(--sl); line-height: 1.6; font-weight: 300; }
</style>
