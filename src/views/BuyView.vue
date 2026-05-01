<template>
  <PageHero
    tag="Track 01 — Foreign Buyer" title="Buy in" title-em="Italy"
    body="Strategic advisory for international buyers who need clarity on region, process and budget before the search begins."
    cta="Start Buyer Assessment" cta-route="/assessment"
    secondary-label="See pricing for this track" secondary-route="/pricing?track=buy"
    img="https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=85"
    img-alt="Villa e vigneti nelle colline toscane con cipressi, Toscana"
  />

  <div class="c-break reveal">
    <div class="cb-bg"><img src="https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=1800&q=80" alt="" role="presentation" class="c-parallax-img"></div>
    <div class="cb-tint"></div>
    <div class="cb-content">
      <span class="kicker" style="color:var(--bronze2)">The challenge</span>
      <p class="cb-text" style="margin-top:12px">Most buyers fall in love with a view<br>before understanding <em>the market.</em></p>
    </div>
  </div>

  <section aria-labelledby="regions-heading">
    <div class="regions-head reveal">
      <div>
        <span class="kicker">Location intelligence</span>
        <h2 id="regions-heading" class="sh" style="margin-top:12px">Italy is not one market.<br><em>It is hundreds.</em></h2>
      </div>
      <p class="body-s">Each micro-location operates under different price dynamics, bureaucratic frameworks and investment logic.</p>
    </div>
    <div class="regions">
      <div class="rrow reveal" v-for="(r, i) in regions" :key="r.name">
        <div class="rr-img">
          <img :src="r.img" :alt="r.alt" loading="lazy">
        </div>
        <div class="rr-text">
          <span class="rr-idx">Region 0{{ i + 1 }}</span>
          <div class="rr-name">{{ r.name }}</div>
          <span class="rr-budget">{{ r.budget }}</span>
          <p class="rr-note">{{ r.note }}</p>
        </div>
      </div>
    </div>
  </section>

  <div class="c-cta reveal">
    <div class="cta-bg"><img src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1800&q=80" alt="" role="presentation" class="c-parallax-img"></div>
    <div class="cta-vignette"></div>
    <div class="cta-body">
      <h2 class="cta-h">Ready to buy in Italy<br><em>with a clear strategy?</em></h2>
      <p class="cta-sub">Start the assessment and receive a personalised recommendation in 2 minutes.</p>
      <div class="cta-btns"><RouterLink to="/assessment" class="btn-solid-w">Start Buyer Assessment</RouterLink></div>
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
const regions = [
  { name: 'Toscana', budget: 'EUR 300k – 2M+', img: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=900&q=80', alt: 'Paesaggio toscano con vigneti e villa in pietra', note: 'The most established market for foreign buyers. Premium lifestyle, strong values, high demand. Careful micro-location selection essential.' },
  { name: 'Puglia', budget: 'EUR 150k – 800k', img: 'https://images.unsplash.com/photo-1505944270255-72b8c68c6a70?w=900&q=80', alt: 'Trulli e masserie in pietra nella campagna pugliese', note: 'High growth potential. Trulli, masserie, coastal properties. Strong short-term rental yields. Still underpriced relative to comparable Mediterranean markets.' },
  { name: 'Lago di Como', budget: 'EUR 500k – 5M+', img: 'https://images.unsplash.com/photo-1505761671935-60b3a7427bad?w=900&q=80', alt: 'Villa di lusso sul Lago di Como con pontile e vista montagna', note: 'Ultra-premium. International demand. Lakefront scarcity value is real — but so is the risk of overpaying without deep local knowledge.' },
  { name: 'Umbria & Marche', budget: 'EUR 150k – 600k', img: 'https://images.unsplash.com/photo-1534430480872-3498386e7856?w=900&q=80', alt: 'Colline verdi ondulate con borgo in pietra, Umbria', note: 'Underrated and authentic. Better value than Tuscany for similar property types. Growing foreign interest — the window is still open.' }
]
</script>

<style scoped>
.regions-head {
  padding: 48px 20px 32px;
  background: var(--p); border-bottom: 1px solid var(--rule);
  display: flex; flex-direction: column; gap: 20px;
}
@media (min-width: 768px) {
  .regions-head { padding: 64px 32px 44px; display: grid; grid-template-columns: 1fr 1fr; gap: 56px; align-items: end; }
}
@media (min-width: 1024px) { .regions-head { padding: 72px 48px 48px; gap: 80px; } }
.sh { font-family: var(--serif); font-size: clamp(28px,3.5vw,48px); font-weight: 300; line-height: 1.06; color: var(--ink); letter-spacing: -.008em; }
.sh em { font-style: italic; }

.regions { display: flex; flex-direction: column; }

/* Mobile: image top, text below */
.rrow {
  display: flex; flex-direction: column;
  border-bottom: 1px solid var(--rule);
}
/* Tablet+: side by side, alternating */
@media (min-width: 768px) {
  .rrow { display: grid; grid-template-columns: 1fr 1fr; min-height: 44vh; }
  .rrow:nth-child(even) .rr-img { order: 1; }
  .rrow:nth-child(even) .rr-text { border-left: none; border-right: 1px solid var(--rule); }
}
.rr-img { width: 100%; height: 56vw; max-height: 320px; overflow: hidden; }
@media (min-width: 768px) { .rr-img { height: auto; max-height: none; } }
.rr-img img {
  width: 100%; height: 100%; object-fit: cover;
  filter: brightness(.42) saturate(.52);
  transform: scale(1.06); transition: filter .6s, transform .85s;
}
.rrow:hover .rr-img img { filter: brightness(.3); transform: scale(1); }
.rr-text {
  padding: 28px 20px; display: flex; flex-direction: column; justify-content: center;
  background: var(--w);
}
@media (min-width: 768px) { .rr-text { padding: 40px 44px; border-left: 1px solid var(--rule); } }
@media (min-width: 1024px) { .rr-text { padding: 56px 60px; } }
.rr-idx { font-family: var(--sans); font-size: 11px; letter-spacing: .16em; text-transform: uppercase; color: var(--sl2); display: block; margin-bottom: 12px; font-weight: 300; }
.rr-name { font-family: var(--serif); font-size: clamp(28px,3.5vw,44px); font-weight: 300; color: var(--ink); line-height: 1; margin-bottom: 8px; }
.rr-budget { font-family: var(--sans); font-size: 11px; letter-spacing: .14em; text-transform: uppercase; color: var(--bronze); font-weight: 500; margin-bottom: 12px; display: block; }
.rr-note { font-family: var(--sans); font-size: 12px; color: var(--sl); line-height: 1.68; font-weight: 300; }
</style>
