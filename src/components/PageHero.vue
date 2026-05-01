<template>
  <!-- Mobile: stacked (image on top, text below). Desktop: side by side -->
  <div class="ph">
    <!-- Image: top on mobile, right on desktop -->
    <div class="ph-img" :class="{ loaded: imgLoaded }">
      <img :src="img" :alt="imgAlt" loading="eager" @load="imgLoaded = true">
    </div>
    <div class="ph-left">
      <span class="page-tag kicker">{{ tag }}</span>
      <h1 class="ph-h">{{ title }} <em>{{ titleEm }}</em></h1>
      <p class="ph-body body-s">{{ body }}</p>
      <RouterLink :to="ctaRoute" class="btn-navy">{{ cta }}</RouterLink>
      <div v-if="secondaryLabel" style="margin-top:10px">
        <RouterLink :to="secondaryRoute" class="btn-text">{{ secondaryLabel }} →</RouterLink>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
const imgLoaded = ref(false)
defineProps({
  tag: String, title: String, titleEm: String, body: String,
  cta: String, ctaRoute: String,
  secondaryLabel: String, secondaryRoute: String,
  img: String, imgAlt: String
})
</script>

<style scoped>
/* Mobile: image on top, text below — stacked column */
.ph {
  display: flex;
  flex-direction: column;
  border-bottom: 1px solid var(--rule);
}

/* Desktop: side by side */
@media (min-width: 768px) {
  .ph {
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-template-areas: "text img";
    min-height: 62vh;
  }
}

.ph-img {
  width: 100%; height: 52vw; min-height: 220px; max-height: 400px;
  overflow: hidden; order: -1; /* image first on mobile */
}
@media (min-width: 768px) {
  .ph-img {
    grid-area: img; height: auto; max-height: none; order: 0;
  }
}
.ph-img img {
  width: 100%; height: 100%; object-fit: cover;
  filter: brightness(.42) saturate(.5);
  transform: scale(1.06); transition: transform 8s ease;
}
.ph-img.loaded img { transform: scale(1); }

.ph-left {
  padding: 40px 20px;
  display: flex; flex-direction: column; justify-content: flex-end;
  background: var(--p);
  grid-area: text;
}
@media (min-width: 768px) {
  .ph-left { padding: 56px 40px; border-right: 1px solid var(--rule); }
}
@media (min-width: 1024px) {
  .ph-left { padding: 76px 56px 76px 48px; }
}

.ph-h {
  font-family: var(--serif);
  font-size: clamp(36px, 6vw, 68px);
  font-weight: 300; line-height: .97; letter-spacing: -.015em;
  color: var(--ink); margin-bottom: 16px;
}
.ph-h em { font-style: italic; }
.ph-body { max-width: 400px; margin-bottom: 24px; }
</style>
