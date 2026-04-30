<template>
  <div class="ph">
    <div class="ph-left">
      <span class="page-tag kicker">{{ tag }}</span>
      <h1 class="ph-h">{{ title }} <em>{{ titleEm }}</em></h1>
      <p class="ph-body body-s">{{ body }}</p>
      <RouterLink :to="ctaRoute" class="btn-navy">{{ cta }}</RouterLink>
      <div v-if="secondaryLabel" style="margin-top:10px">
        <RouterLink :to="secondaryRoute" class="btn-text">{{ secondaryLabel }} →</RouterLink>
      </div>
    </div>
    <div class="ph-right" :class="{ loaded: imgLoaded }">
      <img :src="img" :alt="imgAlt" loading="eager" @load="imgLoaded = true">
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
.ph {
  display: grid; grid-template-columns: 1fr 1fr;
  border-bottom: 1px solid var(--rule); min-height: 62vh;
}
.ph-left {
  padding: 76px 56px 76px 48px;
  display: flex; flex-direction: column; justify-content: flex-end;
  border-right: 1px solid var(--rule); background: var(--p);
}
.ph-h {
  font-family: var(--serif);
  font-size: clamp(42px, 5vw, 68px); font-weight: 300;
  line-height: .97; letter-spacing: -.015em; color: var(--ink); margin-bottom: 18px;
}
.ph-h em { font-style: italic; }
.ph-body { max-width: 400px; margin-bottom: 28px; }
.ph-right { position: relative; overflow: hidden; }
.ph-right img {
  width: 100%; height: 100%; object-fit: cover;
  filter: brightness(.42) saturate(.5);
  transform: scale(1.06); transition: transform 8s ease;
}
.ph-right.loaded img { transform: scale(1); }
</style>
