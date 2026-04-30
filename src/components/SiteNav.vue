<template>
  <nav :class="['site-nav', { dark: isDark }]" aria-label="Main navigation">
    <RouterLink class="nav-logo" to="/">IPA <em>·</em> Italy</RouterLink>

    <ul class="nav-links" role="list">
      <li><RouterLink to="/" @click="setTrack('buy')">Advisory</RouterLink></li>
      <li><RouterLink to="/how">Method</RouterLink></li>
      <li><RouterLink to="/cases">Cases</RouterLink></li>
      <li><RouterLink to="/pricing">Pricing</RouterLink></li>
      <li><RouterLink to="/knowledge">Knowledge</RouterLink></li>
    </ul>

    <RouterLink class="nav-cta" to="/assessment">Start Assessment</RouterLink>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'
import { setTrack } from '../composables/useStore.js'

const isDark = ref(false)

function updateDark() {
  const darkEls = document.querySelectorAll(
    '.c-hero, .c-break, .c-quote, .c-cta, .cred-strip, .hiw-img'
  )
  let onDark = false
  darkEls.forEach(el => {
    const r = el.getBoundingClientRect()
    if (r.top <= 60 && r.bottom > 60) onDark = true
  })
  isDark.value = onDark
}

onMounted(() => window.addEventListener('scroll', updateDark, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', updateDark))
</script>

<style scoped>
.site-nav {
  position: fixed; top: 0; left: 0; right: 0; z-index: 800;
  height: 60px; display: flex; align-items: center; justify-content: space-between;
  padding: 0 48px;
  background: rgba(246,242,235,.96);
  border-bottom: 1px solid var(--rule);
  backdrop-filter: blur(14px);
  transition: background .35s, border-color .35s;
}
.site-nav.dark {
  background: rgba(18,16,12,.88);
  border-color: rgba(255,255,255,.06);
}

.nav-logo {
  font-family: var(--serif);
  font-size: 14px; font-weight: 500;
  letter-spacing: .16em; text-transform: uppercase;
  color: var(--ink); text-decoration: none;
  transition: color .3s;
}
.nav-logo em { font-style: normal; color: var(--bronze); }
.site-nav.dark .nav-logo { color: rgba(246,242,235,.8); }

.nav-links {
  display: flex; list-style: none;
}
.nav-links a {
  font-family: var(--sans);
  font-size: 11px; letter-spacing: .1em; text-transform: uppercase;
  color: var(--sl); text-decoration: none;
  padding: 0 15px; height: 60px;
  display: flex; align-items: center;
  border-right: 1px solid var(--rule);
  transition: color .25s, background .25s;
  font-weight: 400;
}
.nav-links li:first-child a { border-left: 1px solid var(--rule); }
.nav-links a:hover,
.nav-links a.router-link-active { color: var(--ink); background: var(--p2); }
.site-nav.dark .nav-links a { color: rgba(255,255,255,.3); border-color: rgba(255,255,255,.07); }
.site-nav.dark .nav-links a:hover,
.site-nav.dark .nav-links a.router-link-active { color: rgba(255,255,255,.75); background: rgba(255,255,255,.05); }

.nav-cta {
  font-family: var(--sans);
  font-size: 11px; letter-spacing: .13em; text-transform: uppercase;
  font-weight: 500; color: var(--w); background: var(--navy);
  padding: 10px 20px; text-decoration: none;
  transition: background .25s;
}
.nav-cta:hover { background: var(--navy2); }
.site-nav.dark .nav-cta { background: rgba(255,255,255,.1); color: rgba(255,255,255,.8); }
.site-nav.dark .nav-cta:hover { background: rgba(255,255,255,.18); }
</style>
