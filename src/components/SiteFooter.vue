<template>
  <footer>
    <div class="footer-grid">
      <div>
        <span class="footer-logo">International Property <em>Advisory</em></span>
        <p class="footer-tagline">Strategic real estate advisory for international clients who want to buy, invest or unlock property value in Italy.</p>
      </div>
      <div>
        <span class="footer-col-h">Advisory</span>
        <ul class="footer-links">
          <li><RouterLink to="/buy">Buy in Italy</RouterLink></li>
          <li><RouterLink to="/invest">Invest in Italy</RouterLink></li>
          <li><RouterLink to="/enhance">Enhance Property</RouterLink></li>
          <li><RouterLink to="/pricing">Pricing</RouterLink></li>
        </ul>
      </div>
      <div>
        <span class="footer-col-h">Company</span>
        <ul class="footer-links">
          <li><RouterLink to="/how">Method</RouterLink></li>
          <li><RouterLink to="/cases">Case Studies</RouterLink></li>
          <li><RouterLink to="/knowledge">Knowledge</RouterLink></li>
          <li><RouterLink to="/assessment">Assessment</RouterLink></li>
        </ul>
      </div>
      <div>
        <span class="footer-col-h">Contact</span>
        <ul class="footer-links">
          <li><a href="mailto:hello@ipadvisory.it">hello@ipadvisory.it</a></li>
          <li><RouterLink to="/assessment">Book Consultation</RouterLink></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span class="footer-copy">© 2025 International Property Advisory</span>
      <span class="footer-claim">Do not start from listings. Start from strategy.</span>
    </div>
  </footer>
</template>

<script setup>
import { RouterLink } from 'vue-router'
</script>
