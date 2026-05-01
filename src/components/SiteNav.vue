<template>
  <nav :class="['site-nav', { dark: isDark, open: menuOpen }]" aria-label="Main navigation">
    <RouterLink class="nav-logo" to="/">IPA <em>·</em> Italy</RouterLink>

    <!-- Desktop links -->
    <ul class="nav-links" role="list">
      <li><RouterLink to="/" @click="setTrack('buy')">Advisory</RouterLink></li>
      <li><RouterLink to="/how">Method</RouterLink></li>
      <li><RouterLink to="/cases">Cases</RouterLink></li>
      <li><RouterLink to="/pricing">Pricing</RouterLink></li>
      <li><RouterLink to="/knowledge">Knowledge</RouterLink></li>
    </ul>

    <RouterLink class="nav-cta" to="/assessment">Start Assessment</RouterLink>

    <!-- Hamburger (mobile only) -->
    <button
      class="nav-burger"
      :aria-expanded="menuOpen"
      aria-controls="mobile-menu"
      aria-label="Toggle menu"
      @click="menuOpen = !menuOpen"
    >
      <span></span><span></span><span></span>
    </button>
  </nav>

  <!-- Mobile menu -->
  <Transition name="slide">
    <div v-if="menuOpen" id="mobile-menu" class="mobile-menu" role="dialog" aria-label="Navigation menu">
      <ul role="list">
        <li><RouterLink to="/" @click="close">Advisory</RouterLink></li>
        <li><RouterLink to="/buy" @click="close">Buy in Italy</RouterLink></li>
        <li><RouterLink to="/invest" @click="close">Invest</RouterLink></li>
        <li><RouterLink to="/enhance" @click="close">Enhance Property</RouterLink></li>
        <li><RouterLink to="/how" @click="close">Method</RouterLink></li>
        <li><RouterLink to="/cases" @click="close">Cases</RouterLink></li>
        <li><RouterLink to="/pricing" @click="close">Pricing</RouterLink></li>
        <li><RouterLink to="/knowledge" @click="close">Knowledge</RouterLink></li>
      </ul>
      <RouterLink to="/assessment" class="mobile-cta btn-navy" @click="close">
        Start Assessment
      </RouterLink>
    </div>
  </Transition>
</template>

<script setup>
import { ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { setTrack } from '../composables/useStore.js'

const isDark = ref(false)
const menuOpen = ref(false)
const route = useRoute()

// Close menu on route change
watch(() => route.path, () => { menuOpen.value = false })

function close() { menuOpen.value = false }

// Lock scroll when menu open
watch(menuOpen, open => {
  document.body.style.overflow = open ? 'hidden' : ''
})

function updateDark() {
  const darkEls = document.querySelectorAll('.c-hero, .c-break, .c-quote, .c-cta, .cred-strip')
  let onDark = false
  darkEls.forEach(el => {
    const r = el.getBoundingClientRect()
    if (r.top <= 60 && r.bottom > 60) onDark = true
  })
  isDark.value = onDark
}

import { onMounted, onUnmounted } from 'vue'
onMounted(() => window.addEventListener('scroll', updateDark, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', updateDark))
</script>

<style scoped>
.site-nav {
  position: fixed; top: 0; left: 0; right: 0; z-index: 800;
  height: 60px; display: flex; align-items: center; justify-content: space-between;
  padding: 0 20px;
  background: rgba(246,242,235,.96);
  border-bottom: 1px solid var(--rule);
  backdrop-filter: blur(14px);
  transition: background .35s, border-color .35s;
}
@media (min-width: 768px) { .site-nav { padding: 0 32px; } }
@media (min-width: 1024px) { .site-nav { padding: 0 48px; } }

.site-nav.dark {
  background: rgba(18,16,12,.88);
  border-color: rgba(255,255,255,.06);
}

.nav-logo {
  font-family: var(--serif); font-size: 14px; font-weight: 500;
  letter-spacing: .16em; text-transform: uppercase;
  color: var(--ink); text-decoration: none; transition: color .3s;
  flex-shrink: 0;
}
.nav-logo em { font-style: normal; color: var(--bronze); }
.site-nav.dark .nav-logo { color: rgba(246,242,235,.8); }

/* Desktop nav links — hidden on mobile */
.nav-links { display: none; list-style: none; }
@media (min-width: 1024px) { .nav-links { display: flex; } }
.nav-links a {
  font-family: var(--sans); font-size: 11px; letter-spacing: .1em; text-transform: uppercase;
  color: var(--sl); text-decoration: none; padding: 0 15px; height: 60px;
  display: flex; align-items: center;
  border-right: 1px solid var(--rule);
  transition: color .25s, background .25s; font-weight: 400;
}
.nav-links li:first-child a { border-left: 1px solid var(--rule); }
.nav-links a:hover, .nav-links a.router-link-active { color: var(--ink); background: var(--p2); }
.site-nav.dark .nav-links a { color: rgba(255,255,255,.3); border-color: rgba(255,255,255,.07); }
.site-nav.dark .nav-links a:hover,
.site-nav.dark .nav-links a.router-link-active { color: rgba(255,255,255,.75); background: rgba(255,255,255,.05); }

/* Desktop CTA — hidden on mobile */
.nav-cta {
  display: none;
  font-family: var(--sans); font-size: 11px; letter-spacing: .13em; text-transform: uppercase;
  font-weight: 500; color: var(--w); background: var(--navy);
  padding: 10px 20px; text-decoration: none; transition: background .25s;
}
@media (min-width: 1024px) { .nav-cta { display: block; } }
.nav-cta:hover { background: var(--navy2); }
.site-nav.dark .nav-cta { background: rgba(255,255,255,.1); color: rgba(255,255,255,.8); }

/* Hamburger — visible on mobile */
.nav-burger {
  display: flex; flex-direction: column; justify-content: center;
  gap: 5px; width: 44px; height: 44px; padding: 10px;
  background: none; border: none; cursor: pointer;
}
@media (min-width: 1024px) { .nav-burger { display: none; } }
.nav-burger span {
  display: block; width: 22px; height: 1.5px;
  background: var(--ink); transition: all .25s;
}
.site-nav.dark .nav-burger span { background: rgba(246,242,235,.8); }
/* Animated X when open */
.site-nav.open .nav-burger span:nth-child(1) { transform: translateY(6.5px) rotate(45deg); }
.site-nav.open .nav-burger span:nth-child(2) { opacity: 0; }
.site-nav.open .nav-burger span:nth-child(3) { transform: translateY(-6.5px) rotate(-45deg); }

/* Mobile menu overlay */
.mobile-menu {
  position: fixed; top: 60px; left: 0; right: 0; bottom: 0;
  background: rgba(246,242,235,.98);
  z-index: 799;
  padding: 32px 20px;
  display: flex; flex-direction: column; gap: 0;
  overflow-y: auto;
  backdrop-filter: blur(12px);
}
.mobile-menu ul { list-style: none; display: flex; flex-direction: column; flex: 1; }
.mobile-menu a {
  font-family: var(--sans); font-size: 16px; letter-spacing: .04em;
  color: var(--ink); text-decoration: none; font-weight: 300;
  padding: 18px 0; border-bottom: 1px solid var(--rule);
  display: block; transition: color .2s;
}
.mobile-menu a:hover { color: var(--navy); }
.mobile-menu a.router-link-active { color: var(--navy); font-weight: 500; }
.mobile-cta {
  margin-top: 28px; text-align: center; width: 100%;
  text-decoration: none; padding: 16px;
}

/* Slide transition */
.slide-enter-active, .slide-leave-active { transition: opacity .25s, transform .3s var(--ease); }
.slide-enter-from, .slide-leave-to { opacity: 0; transform: translateY(-12px); }
</style>
