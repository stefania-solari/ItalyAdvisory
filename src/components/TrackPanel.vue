<template>
  <section class="track-section reveal" aria-label="Advisory tracks">
    <!-- Tab nav -->
    <div class="track-nav" role="tablist" aria-label="Advisory tracks">
      <button
        v-for="t in tracks"
        :key="t.id"
        class="track-tab"
        :class="{ on: activeTrack === t.id }"
        role="tab"
        :aria-selected="activeTrack === t.id"
        :aria-controls="`panel-${t.id}`"
        @click="setTrack(t.id)"
      >{{ t.label }}</button>
    </div>

    <!-- Panels -->
    <div class="track-panels">
      <div
        v-for="t in tracks"
        :key="t.id"
        :id="`panel-${t.id}`"
        class="track-panel"
        :class="{ on: activeTrack === t.id }"
        role="tabpanel"
        :aria-hidden="activeTrack !== t.id"
        tabindex="0"
      >
        <div class="tp-text">
          <span class="tp-tag kicker">{{ trackData[t.id].tag }}</span>
          <h2 class="tp-title">
            {{ trackData[t.id].title }} <em>{{ trackData[t.id].titleEm }}</em>
          </h2>
          <p class="tp-body body-s">{{ trackData[t.id].body }}</p>
          <div class="tp-cta-group">
            <RouterLink :to="trackData[t.id].ctaRoute" class="btn-navy">
              {{ trackData[t.id].cta }}
            </RouterLink>
            <RouterLink :to="'/' + t.id" class="btn-text">
              Explore the full track →
            </RouterLink>
          </div>
          <!-- Single contextual testimonial -->
          <blockquote class="tp-testimonial">
            <p class="tt-text">{{ trackData[t.id].testimonial.text }}</p>
            <footer>
              <span class="tt-name">{{ trackData[t.id].testimonial.name }}</span>
              <span class="tt-role">{{ trackData[t.id].testimonial.role }}</span>
            </footer>
          </blockquote>
        </div>
        <div class="tp-img">
          <img
            :src="trackData[t.id].image"
            :alt="trackData[t.id].imageAlt"
            loading="lazy"
            @load="e => e.target.closest('.tp-img')?.classList.add('loaded')"
          >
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

.track-nav {
  display: flex;
  border-bottom: 1px solid var(--rule);
  background: var(--p);
}
.track-tab {
  font-family: var(--sans);
  font-size: 11px; letter-spacing: .1em; text-transform: uppercase;
  padding: 0 28px; height: 46px; display: flex; align-items: center;
  color: var(--sl2); cursor: pointer; border: none; background: transparent;
  border-bottom: 2px solid transparent;
  transition: all .25s; font-weight: 400;
}
.track-tab:hover { color: var(--ink); }
.track-tab.on { color: var(--ink); font-weight: 500; border-bottom-color: var(--navy); }

.track-panel { display: none; }
.track-panel.on {
  display: grid;
  grid-template-columns: 1fr 1fr;
  min-height: 56vh;
}

.tp-text {
  padding: 64px 56px 64px 48px;
  display: flex; flex-direction: column; justify-content: center;
  border-right: 1px solid var(--rule);
}
.tp-tag { margin-bottom: 14px; }
.tp-title {
  font-family: var(--serif);
  font-size: clamp(36px, 4vw, 54px);
  font-weight: 300; line-height: 1.04;
  color: var(--ink); margin-bottom: 16px;
  letter-spacing: -.01em;
}
.tp-title em { font-style: italic; }
.tp-body { max-width: 380px; margin-bottom: 28px; }

.tp-cta-group { display: flex; flex-direction: column; gap: 12px; align-items: flex-start; }

.tp-testimonial {
  margin-top: 32px; padding-top: 28px;
  border-top: 1px solid var(--rule);
  max-width: 380px;
}
.tt-text {
  font-family: var(--serif);
  font-size: 16px; font-weight: 300; font-style: italic;
  color: var(--ink); line-height: 1.55; margin-bottom: 14px;
}
.tt-name {
  font-family: var(--sans);
  font-size: 11px; font-weight: 500; color: var(--ink);
  letter-spacing: .06em; text-transform: uppercase;
  display: block; margin-bottom: 2px;
}
.tt-role {
  font-family: var(--sans);
  font-size: 11px; color: var(--sl2); font-weight: 300;
}

.tp-img { position: relative; overflow: hidden; }
.tp-img img {
  width: 100%; height: 100%;
  object-fit: cover;
  filter: brightness(.5) saturate(.55);
  transform: scale(1.04);
  transition: transform 8s ease;
}
.tp-img.loaded img { transform: scale(1); }
</style>
