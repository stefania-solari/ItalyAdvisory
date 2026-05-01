<template>
  <div class="pcol" :class="{ hi: featured }">
    <span v-if="featured && badge" class="pc-badge">{{ badge }}</span>
    <span v-else class="pc-tier">{{ tier }}</span>
    <div class="pc-name">{{ name }}</div>
    <span class="pc-price">{{ price }}</span>
    <span class="pc-note">{{ note }}</span>
    <div class="pc-sep"></div>
    <ul class="pc-list" role="list">
      <li v-for="f in features" :key="f" role="listitem">{{ f }}</li>
    </ul>
    <RouterLink :to="ctaRoute" class="pc-btn" :class="featured ? 'pc-s' : 'pc-o'">{{ cta }}</RouterLink>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
defineProps({
  tier: String, name: String, price: String, note: String,
  features: Array, cta: String, ctaRoute: String,
  featured: Boolean, badge: String
})
</script>

<style scoped>
.pcol {
  padding: 32px 24px;
  border-right: none;
  border-bottom: 1px solid var(--rule);
  display: flex; flex-direction: column; background: var(--w);
}
@media (min-width: 640px) { .pcol { padding: 40px 32px; border-right: 1px solid var(--rule); } }
@media (min-width: 1024px) { .pcol { padding: 44px 36px; } }
.pcol:last-child { border-right: none; }
@media (max-width: 639px) { .pcol { border-right: none !important; } }
.pcol.hi { background: var(--navy); }

.pc-tier { font-family: var(--sans); font-size: 11px; letter-spacing: .2em; text-transform: uppercase; color: var(--sl2); font-weight: 400; display: block; margin-bottom: 11px; }
.pcol.hi .pc-tier { color: rgba(255,255,255,.25); }
.pc-badge { font-family: var(--sans); font-size: 11px; letter-spacing: .14em; text-transform: uppercase; color: var(--bronze2); border: 1px solid rgba(184,149,96,.28); padding: 4px 9px; display: inline-block; margin-bottom: 11px; font-weight: 400; }

.pc-name { font-family: var(--serif); font-size: 22px; font-weight: 400; color: var(--ink); }
.pcol.hi .pc-name { color: var(--w); }
.pc-price { font-family: var(--serif); font-size: 40px; font-weight: 300; color: var(--ink); display: block; line-height: 1; margin: 16px 0 4px; }
.pcol.hi .pc-price { color: var(--w); }
.pc-note { font-family: var(--sans); font-size: 11px; color: var(--sl2); display: block; margin-bottom: 22px; font-weight: 300; }
.pcol.hi .pc-note { color: rgba(255,255,255,.27); }
.pc-sep { height: 1px; background: var(--rule); margin-bottom: 20px; }
.pcol.hi .pc-sep { background: rgba(255,255,255,.08); }

.pc-list { list-style: none; flex: 1; display: flex; flex-direction: column; }
.pc-list li {
  font-family: var(--sans); font-size: 12px; color: var(--sl);
  padding: 10px 0; border-bottom: 1px solid var(--rule);
  display: flex; gap: 10px; font-weight: 300; line-height: 1.5;
}
.pc-list li::before { content: '—'; color: var(--bronze); flex-shrink: 0; font-size: 11px; }
.pcol.hi .pc-list li { color: rgba(255,255,255,.42); border-bottom-color: rgba(255,255,255,.07); }
.pcol.hi .pc-list li::before { color: var(--bronze2); }

.pc-btn {
  display: block; margin-top: 24px; padding: 13px;
  font-family: var(--sans); font-size: 11px; letter-spacing: .14em;
  text-transform: uppercase; font-weight: 500; cursor: pointer;
  transition: all .25s; text-align: center; text-decoration: none; border: none;
}
.pc-o { background: transparent; border: 1px solid var(--rule); color: var(--ink); }
.pc-o:hover { border-color: var(--ink); }
.pc-s { background: var(--w); color: var(--navy); }
.pc-s:hover { background: var(--p); }
</style>
