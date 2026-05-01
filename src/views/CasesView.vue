<template>
  <section class="cases-head reveal" aria-labelledby="cases-heading">
    <span class="kicker">Execution & track record</span>
    <div class="cases-header-grid">
      <h1 id="cases-heading" class="sh">Real clients.<br><em>Real decisions.<br>Real outcomes.</em></h1>
      <p class="body-s">Each case reflects a genuine client situation. We describe what we did, not what we promised.</p>
    </div>
  </section>
  <div class="cgrid" role="list">
    <article class="ccard reveal" role="listitem" v-for="c in cases" :key="c.title">
      <div class="ccard-img"><img :src="c.img" :alt="c.imgAlt" loading="lazy"></div>
      <div class="ccard-body">
        <span class="ccard-track">{{ c.track }}</span>
        <h2 class="ccard-title">{{ c.title }}</h2>
        <div class="ccard-meta"><span v-for="m in c.meta" :key="m">{{ m }}</span></div>
      </div>
    </article>
  </div>
  <div class="c-cta reveal">
    <div class="cta-bg"><img src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1800&q=80" alt="" role="presentation" class="c-parallax-img"></div>
    <div class="cta-vignette"></div>
    <div class="cta-body">
      <h2 class="cta-h">Your story<br><em>could be next.</em></h2>
      <p class="cta-sub">Find out which track fits your situation.</p>
      <div class="cta-btns"><RouterLink to="/assessment" class="btn-solid-w">Start Assessment</RouterLink></div>
    </div>
  </div>
  <SiteFooter />
</template>
<script setup>
import { RouterLink } from 'vue-router'
import { useParallax, useReveal } from '../composables/useParallax.js'
import SiteFooter from '../components/SiteFooter.vue'
useParallax(); useReveal()
const cases = [
  { track: 'Buy in Italy · Lifestyle Buyer', title: 'German couple finds the right farmhouse in Piemonte — after two years without direction', img: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=800&q=80', imgAlt: 'Paesaggio toscano con vigneti e villa in pietra', meta: ['Munich, Germany', 'EUR 380k', 'Piemonte', 'Location Report + Advisory'] },
  { track: 'Invest in Italy · Capital Investor', title: 'US investor structures first Italian allocation with full due diligence framework', img: 'https://images.unsplash.com/photo-1505944270255-72b8c68c6a70?w=800&q=80', imgAlt: 'Trulli e masserie in pietra nella campagna pugliese', meta: ['New York, USA', 'EUR 650k', 'Puglia', 'Investor Assessment + Deal Evaluation'] },
  { track: 'Enhance Property · Inherited Estate', title: 'UK owner transforms inherited Umbria farmhouse into a profitable agriturismo', img: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800&q=80', imgAlt: 'Casolare in pietra italiana con giardino e terrazza', meta: ['London, UK', 'EUR 220k renovation', 'Umbria', 'Property Assessment + Feasibility'] },
  { track: 'Buy in Italy · Premium Buyer', title: 'Belgian family acquires Tuscan estate with full private advisory and legal coordination', img: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80', imgAlt: 'Villa e vigneti nelle colline toscane, Toscana', meta: ['Brussels, Belgium', 'EUR 1.2M', 'Toscana', 'Private Advisory + Success Fee'] }
]
</script>
<style scoped>
.cases-head {
  padding: 48px 20px 32px; background: var(--p); border-bottom: 1px solid var(--rule);
}
@media (min-width: 768px) { .cases-head { padding: 64px 32px 44px; } }
@media (min-width: 1024px) { .cases-head { padding: 76px 48px 52px; } }
.cases-header-grid { display: flex; flex-direction: column; gap: 16px; margin-top: 12px; }
@media (min-width: 768px) { .cases-header-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 56px; align-items: end; } }
.sh { font-family: var(--serif); font-size: clamp(28px,4.5vw,58px); font-weight: 300; line-height: 1.05; color: var(--ink); letter-spacing: -.008em; }
.sh em { font-style: italic; }

/* Mobile: 1 col. Tablet+: 2 col */
.cgrid { display: grid; grid-template-columns: 1fr; }
@media (min-width: 640px) { .cgrid { grid-template-columns: 1fr 1fr; } }

.ccard {
  border-bottom: 1px solid var(--rule);
  background: var(--w); overflow: hidden; transition: background .25s;
}
@media (min-width: 640px) {
  .ccard { border-right: 1px solid var(--rule); }
  .ccard:nth-child(even) { border-right: none; }
  .ccard:nth-child(3), .ccard:nth-child(4) { border-bottom: none; }
}
.ccard:hover { background: var(--p); }
.ccard-img { width: 100%; height: 52vw; max-height: 240px; overflow: hidden; }
@media (min-width: 640px) { .ccard-img { height: 32vw; max-height: 220px; } }
.ccard-img img { width: 100%; height: 100%; object-fit: cover; filter: brightness(.5) saturate(.5); transform: scale(1.06); transition: filter .55s, transform .75s; }
.ccard:hover .ccard-img img { filter: brightness(.38); transform: scale(1); }
.ccard-body { padding: 24px 20px 28px; }
@media (min-width: 768px) { .ccard-body { padding: 28px 32px 32px; } }
.ccard-track { font-family: var(--sans); font-size: 11px; letter-spacing: .16em; text-transform: uppercase; color: var(--bronze); font-weight: 500; display: block; margin-bottom: 8px; }
.ccard-title { font-family: var(--serif); font-size: clamp(16px,2vw,20px); font-weight: 300; color: var(--ink); line-height: 1.3; margin-bottom: 14px; }
.ccard-meta { display: flex; flex-wrap: wrap; gap: 5px; }
.ccard-meta span { font-family: var(--sans); font-size: 11px; color: var(--sl2); padding: 3px 8px; border: 1px solid var(--rule); font-weight: 300; }
</style>
