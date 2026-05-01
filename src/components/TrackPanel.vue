<template>
  <section class="track-section reveal" aria-label="Advisory tracks" id="track-section">
    <div class="track-nav" role="tablist" aria-label="Advisory tracks">
      <button
        v-for="t in tracks" :key="t.id"
        class="track-tab" :class="{ on: activeTrack === t.id }"
        role="tab" :aria-selected="activeTrack === t.id" :aria-controls="`panel-${t.id}`"
        @click="setTrack(t.id)"
      >{{ t.label }}</button>
    </div>

    <div class="track-panels">
      <div
        v-for="t in tracks" :key="t.id"
        :id="`panel-${t.id}`"
        class="track-panel" :class="{ on: activeTrack === t.id }"
        role="tabpanel" :aria-hidden="activeTrack !== t.id" tabindex="0"
      >
        <!-- Mobile: stacked. Desktop: side by side -->
        <div class="tp-img">
          <img :src="trackData[t.id].image" :alt="trackData[t.id].imageAlt" loading="lazy"
               @load="e => e.target.closest('.tp-img')?.classList.add('loaded')">
        </div>
        <div class="tp-text">
          <span class="tp-tag kicker">{{ trackData[t.id].tag }}</span>
          <h2 class="tp-title">{{ trackData[t.id].title }} <em>{{ trackData[t.id].titleEm }}</em></h2>
          <p class="tp-body body-s">{{ trackData[t.id].body }}</p>
          <div class="tp-cta-group">
            <RouterLink :to="trackData[t.id].ctaRoute" class="btn-navy">{{ trackData[t.id].cta }}</RouterLink>
            <RouterLink :to="'/' + t.id" class="btn-text">Explore the full track →</RouterLink>
          </div>
          <blockquote class="tp-testimonial">
            <p class="tt-text">{{ trackData[t.id].testimonial.text }}</p>
            <footer>
              <span class="tt-name">{{ trackData[t.id].testimonial.name }}</span>
              <span class="tt-role">{{ trackData[t.id].testimonial.role }}</span>
            </footer>
          </blockquote>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import { activeTrack, setTrack, trackData } from '../composables/useStore.js'
const tracks = [
  { id: 'buy', label: 'Buy in Italy' },
  { id: 'invest', label: 'Invest' },
  { id: 'enhance', label: 'Enhance Property' }
]
</script>

<style scoped>
.track-section { border-bottom: 1px solid var(--rule); background: var(--w); }

.track-nav { display: flex; border-bottom: 1px solid var(--rule); background: var(--p); overflow-x: auto; -webkit-overflow-scrolling: touch; }
.track-tab {
  font-family: var(--sans); font-size: 11px; letter-spacing: .08em; text-transform: uppercase;
  padding: 0 20px; height: 46px; flex-shrink: 0;
  display: flex; align-items: center;
  color: var(--sl2); cursor: pointer; border: none; background: transparent;
  border-bottom: 2px solid transparent; transition: all .25s; font-weight: 400;
  min-width: 44px;
}
@media (min-width: 768px) { .track-tab { padding: 0 28px; } }
.track-tab:hover { color: var(--ink); }
.track-tab.on { color: var(--ink); font-weight: 500; border-bottom-color: var(--navy); }

.track-panel { display: none; }
.track-panel.on {
  display: flex;
  flex-direction: column; /* mobile: stacked */
}
@media (min-width: 768px) {
  .track-panel.on {
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-template-areas: "text img";
    min-height: 56vh;
  }
}

/* Image: top on mobile, right on desktop */
.tp-img {
  width: 100%; height: 56vw; min-height: 220px; max-height: 380px;
  overflow: hidden; order: -1;
}
@media (min-width: 768px) {
  .tp-img { grid-area: img; height: auto; max-height: none; order: 0; }
}
.tp-img img {
  width: 100%; height: 100%; object-fit: cover;
  filter: brightness(.5) saturate(.55);
  transform: scale(1.04); transition: transform 8s ease;
}
.tp-img.loaded img { transform: scale(1); }

.tp-text {
  padding: 36px 20px;
  display: flex; flex-direction: column; justify-content: center;
  grid-area: text;
}
@media (min-width: 768px) { .tp-text { padding: 48px 36px; border-right: 1px solid var(--rule); } }
@media (min-width: 1024px) { .tp-text { padding: 64px 56px 64px 48px; } }

.tp-tag { margin-bottom: 12px; }
.tp-title {
  font-family: var(--serif);
  font-size: clamp(28px, 4vw, 54px);
  font-weight: 300; line-height: 1.04; color: var(--ink); margin-bottom: 14px;
}
.tp-title em { font-style: italic; }
.tp-body { max-width: 380px; margin-bottom: 24px; }
.tp-cta-group { display: flex; flex-direction: column; gap: 12px; align-items: flex-start; }

.tp-testimonial {
  margin-top: 28px; padding-top: 24px;
  border-top: 1px solid var(--rule); max-width: 380px;
}
.tt-text {
  font-family: var(--serif); font-size: 15px; font-weight: 300; font-style: italic;
  color: var(--ink); line-height: 1.55; margin-bottom: 12px;
}
.tt-name {
  font-family: var(--sans); font-size: 11px; font-weight: 500; color: var(--ink);
  letter-spacing: .06em; text-transform: uppercase; display: block; margin-bottom: 2px;
}
.tt-role { font-family: var(--sans); font-size: 11px; color: var(--sl2); font-weight: 300; }
</style>
