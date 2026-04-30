<template>
  <!-- Cinematic Hero -->
  <section class="c-hero" :class="{ loaded: heroLoaded }" aria-label="Hero">
    <div class="c-hero-bg">
      <img
        src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1800&q=85"
        alt="" role="presentation"
        class="c-parallax-img"
        @load="heroLoaded = true"
      >
    </div>
    <div class="c-hero-vignette"></div>
    <div class="c-hero-bottom"></div>
    <div class="c-hero-content">
      <div>
        <span class="ch-eyebrow">Strategic Real Estate Advisory · Italy</span>
        <h1 class="ch-h1">Do not start<br>from listings.<br><em>Start from strategy.</em></h1>
      </div>
      <div class="ch-right">
        <p class="ch-body">We help international clients buy, invest and unlock property value in Italy — through strategic advisory, local expertise and a curated network of selected professionals.</p>
        <!-- Inline orientation (UX Fix 1) -->
        <div class="ch-orient" aria-label="Choose your advisory track">
          <span class="ch-orient-label">What brings you here?</span>
          <div class="ch-tracks">
            <button
              v-for="t in tracks"
              :key="t.id"
              class="ch-track-btn"
              :class="{ active: activeTrack === t.id }"
              @click="handleTrack(t.id)"
            >
              {{ t.label }}
              <span class="track-arrow" aria-hidden="true"></span>
            </button>
          </div>
        </div>
      </div>
    </div>
    <div class="ch-scroll" aria-hidden="true">
      <div class="ch-scroll-line"></div>
      <span>Scroll</span>
    </div>
  </section>

  <!-- Screen 2: Credentials (UX Fix 2 — trust before everything) -->
  <CredentialStrip />

  <!-- Track reveal -->
  <TrackPanel />

  <!-- Cinematic break -->
  <div class="c-break reveal">
    <div class="cb-bg"><img src="https://images.unsplash.com/photo-1534430480872-3498386e7856?w=1800&q=80" alt="" role="presentation" class="c-parallax-img"></div>
    <div class="cb-tint"></div>
    <div class="cb-content">
      <span class="kicker" style="color:var(--bronze2)">The challenge</span>
      <p class="cb-text" style="margin-top:14px">Italy is not one property market.<br><em>It is hundreds of them.</em></p>
    </div>
  </div>

  <!-- Method -->
  <section class="method-section reveal" aria-labelledby="method-heading">
    <div class="section-2col">
      <div>
        <span class="kicker">Our method</span>
        <h2 id="method-heading" class="sh" style="margin-top:12px">Five steps.<br><em>Zero improvisation.</em></h2>
      </div>
      <p class="body-s">Strategy before search. We understand your goal first — then build the right market, budget and expert network around it.</p>
    </div>
    <div class="method-table" role="list">
      <div class="m-row" role="listitem" v-for="step in methodSteps" :key="step.n">
        <div class="mr-n" aria-hidden="true">{{ step.n }}</div>
        <div class="mr-title">{{ step.title }}</div>
        <div class="mr-desc">{{ step.desc }}</div>
      </div>
    </div>
  </section>

  <!-- Quote -->
  <div class="c-quote reveal" role="blockquote">
    <div class="cq-bg"><img src="https://images.unsplash.com/photo-1505761671935-60b3a7427bad?w=1800&q=80" alt="" role="presentation" class="c-parallax-img"></div>
    <div class="cq-vignette"></div>
    <div class="cq-body">
      <p class="cq-text">"We are not a listing platform. We help you understand which location, asset type, budget and process make sense for your goal — and only then begin the search."</p>
      <span class="cq-attr">International Property Advisory · Italy</span>
    </div>
  </div>

  <!-- CTA (UX Fix 3 — single CTA) -->
  <div class="c-cta reveal">
    <div class="cta-bg"><img src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1800&q=85" alt="" role="presentation" class="c-parallax-img"></div>
    <div class="cta-vignette"></div>
    <div class="cta-body">
      <h2 class="cta-h">Before you buy in Italy,<br><em>choose your strategy.</em></h2>
      <p class="cta-sub">Six questions. Two minutes. A personalised recommendation — no commitment required.</p>
      <div class="cta-btns">
        <RouterLink to="/assessment" class="btn-solid-w">Start Italy Property Assessment</RouterLink>
        <RouterLink to="/pricing" class="btn-text" style="color:rgba(255,255,255,.35)">View pricing instead</RouterLink>
      </div>
    </div>
  </div>

  <SiteFooter />
</template>

<script setup>
import { ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { activeTrack, setTrack } from '../composables/useStore.js'
import { useParallax, useReveal } from '../composables/useParallax.js'
import CredentialStrip from '../components/CredentialStrip.vue'
import TrackPanel from '../components/TrackPanel.vue'
import SiteFooter from '../components/SiteFooter.vue'

useParallax()
useReveal()

const router = useRouter()
const heroLoaded = ref(false)

const tracks = [
  { id: 'buy', label: 'I want to buy in Italy' },
  { id: 'invest', label: 'I want to invest capital' },
  { id: 'enhance', label: 'I own an Italian property' }
]

const methodSteps = [
  { n: 1, title: 'Understand your goal', desc: 'Define the real objective — lifestyle, investment, heritage, rental yield. No two clients are alike.' },
  { n: 2, title: 'Build the strategy', desc: 'Select the right location, asset type, budget structure and entry timeline before looking at a single listing.' },
  { n: 3, title: 'Identify the market', desc: 'Shortlist micro-markets with rigorous criteria — data-informed regional analysis, not aesthetic appeal alone.' },
  { n: 4, title: 'Coordinate experts', desc: 'Introduce the right notaio, geometra, architect, attorney and local broker for your region.' },
  { n: 5, title: 'Support execution', desc: 'From offer to completion — negotiation, due diligence, documentation and handover. Success fee on completion.' }
]

function handleTrack(id) {
  setTrack(id)
  document.getElementById('track-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>

<style scoped>
/* Hero */
.c-hero {
  position: relative; width: 100%; height: 100vh;
  display: flex; align-items: flex-end; overflow: hidden;
}
.c-hero-bg { position: absolute; inset: 0; overflow: hidden; }
.c-hero-bg img {
  position: absolute; inset: -10% 0;
  width: 100%; height: 120%;
  object-fit: cover; object-position: center 35%;
  filter: brightness(.35) saturate(.6);
  will-change: transform; transition: none;
}
.c-hero-vignette {
  position: absolute; inset: 0;
  background: radial-gradient(ellipse at 55% 40%, transparent 20%, rgba(18,16,12,.5) 100%);
}
.c-hero-bottom {
  position: absolute; bottom: 0; left: 0; right: 0; height: 68%;
  background: linear-gradient(to top, rgba(18,16,12,.97) 0%, rgba(18,16,12,.65) 38%, transparent 100%);
}
.c-hero-content {
  position: relative; z-index: 3; width: 100%;
  padding: 0 48px 64px;
  display: flex; flex-direction: column; gap: 0;
}

.ch-eyebrow {
  font-family: var(--sans); font-size: 11px; letter-spacing: .28em;
  text-transform: uppercase; color: var(--bronze2); font-weight: 400;
  display: block; margin-bottom: 20px;
  opacity: 0; animation: revealUp .7s 1s ease forwards;
}
.ch-h1 {
  font-family: var(--serif);
  font-size: clamp(52px, 7vw, 92px);
  font-weight: 300; line-height: .93;
  letter-spacing: -.02em; color: var(--w);
  margin-bottom: 36px;
  opacity: 0; animation: revealUp .9s 1.2s ease forwards;
}
.ch-h1 em { font-style: italic; color: rgba(246,242,235,.6); }
.ch-right {
  opacity: 0; animation: revealUp .8s 1.6s ease forwards;
}
.ch-body {
  font-family: var(--sans); font-size: 13px;
  color: rgba(246,242,235,.42); line-height: 1.82;
  font-weight: 300; max-width: 370px; margin-bottom: 28px;
}

/* Inline orientation */
.ch-orient { display: flex; flex-direction: column; gap: 12px; }
.ch-orient-label {
  font-family: var(--sans); font-size: 11px; letter-spacing: .2em;
  text-transform: uppercase; color: rgba(255,255,255,.3); font-weight: 300;
}
.ch-tracks { display: flex; gap: 10px; flex-wrap: wrap; }
.ch-track-btn {
  font-family: var(--sans); font-size: 12px; font-weight: 400;
  letter-spacing: .06em; color: rgba(246,242,235,.65);
  background: rgba(255,255,255,.06);
  border: 1px solid rgba(255,255,255,.15);
  padding: 12px 22px; cursor: pointer;
  transition: all .3s; display: flex; align-items: center; gap: 10px;
}
.ch-track-btn:hover, .ch-track-btn.active {
  background: rgba(255,255,255,.12);
  border-color: rgba(255,255,255,.4);
  color: var(--w);
}
.track-arrow {
  width: 16px; height: 1px;
  background: rgba(255,255,255,.3);
  transition: width .3s, background .3s;
}
.ch-track-btn:hover .track-arrow,
.ch-track-btn.active .track-arrow {
  width: 24px; background: var(--bronze2);
}

.ch-scroll {
  position: absolute; bottom: 24px; right: 48px; z-index: 3;
  display: flex; align-items: center; gap: 12px;
  opacity: 0; animation: revealUp .5s 2.2s ease forwards;
}
.ch-scroll span {
  font-family: var(--sans); font-size: 11px; letter-spacing: .2em;
  text-transform: uppercase; color: rgba(255,255,255,.25); font-weight: 300;
}
.ch-scroll-line {
  width: 44px; height: 1px; background: rgba(255,255,255,.18);
}

/* Method */
.method-section {
  padding: 88px 48px;
  border-bottom: 1px solid var(--rule);
  background: var(--w);
}
.sh {
  font-family: var(--serif);
  font-size: clamp(32px, 3.5vw, 48px);
  font-weight: 300; line-height: 1.06;
  color: var(--ink); letter-spacing: -.008em;
}
.sh em { font-style: italic; }
.method-table { border: 1px solid var(--rule); }
.m-row {
  display: grid; grid-template-columns: 56px 1fr 1fr;
  padding: 24px 28px; border-bottom: 1px solid var(--rule);
  transition: background .2s; cursor: default; align-items: start;
}
.m-row:last-child { border-bottom: none; }
.m-row:hover { background: var(--p); }
.mr-n {
  font-family: var(--serif); font-size: 32px; font-weight: 300;
  color: var(--rule); line-height: 1; transition: color .3s;
}
.m-row:hover .mr-n { color: var(--navy); }
.mr-title {
  font-family: var(--sans); font-size: 11px; font-weight: 500;
  color: var(--ink); letter-spacing: .08em; text-transform: uppercase; padding-top: 3px;
}
.mr-desc {
  font-family: var(--sans); font-size: 12px; color: var(--sl);
  line-height: 1.65; font-weight: 300;
  border-left: 1px solid var(--rule); padding-left: 24px;
}

@keyframes revealUp {
  from { opacity: 0; transform: translateY(28px); }
  to   { opacity: 1; transform: translateY(0); }
}
@media (prefers-reduced-motion: reduce) {
  .ch-eyebrow, .ch-h1, .ch-right, .ch-scroll {
    opacity: 1; animation: none; transform: none;
  }
}
</style>
