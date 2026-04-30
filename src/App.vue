<template>
  <a href="#main-content" class="skip-link">Skip to main content</a>
  <div id="ipa-cursor" aria-hidden="true"></div>
  <div id="ipa-cursor-ring" aria-hidden="true"></div>
  <SiteNav />
  <main id="main-content">
    <RouterView />
  </main>
</template>

<script setup>
import { RouterView } from 'vue-router'
import SiteNav from './components/SiteNav.vue'
import { useCursor } from './composables/useCursor.js'
useCursor()
</script>

<style>
@media (hover: hover) and (pointer: fine) {
  #ipa-cursor {
    position: fixed; width: 5px; height: 5px; background: var(--navy);
    border-radius: 50%; pointer-events: none; z-index: 9999;
    transform: translate(-50%, -50%); transition: width .35s, height .35s;
  }
  #ipa-cursor-ring {
    position: fixed; width: 34px; height: 34px;
    border: 1px solid rgba(26,43,60,.16); border-radius: 50%;
    pointer-events: none; z-index: 9998; transform: translate(-50%, -50%);
    transition: width .5s, height .5s, border-color .3s;
  }
  body.cur-hov #ipa-cursor { width: 44px; height: 44px; background: transparent; }
  body.cur-hov #ipa-cursor-ring { width: 44px; height: 44px; border-color: rgba(26,43,60,.45); }
  body.on-dark #ipa-cursor { background: rgba(255,255,255,.75); }
  body.on-dark #ipa-cursor-ring { border-color: rgba(255,255,255,.22); }
}
#main-content { padding-top: 60px; }
</style>
