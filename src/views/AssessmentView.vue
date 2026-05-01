<template>
  <div class="assess-wrap">
    <div class="asl">
      <span class="kicker">Start here</span>
      <h1 class="sh" style="margin-top:12px">Italy Property<br><em>Assessment</em></h1>
      <div class="rule-line"></div>
      <p class="body-s" style="max-width:320px">Six focused questions. Two minutes. A personalised recommendation — whether that is a free guide, a report, or a private consultation.</p>
      <dl class="asl-facts">
        <div v-for="f in facts" :key="f.val" class="asl-fact">
          <dt class="asl-fact-val">{{ f.val }}</dt>
          <dd class="asl-fact-label">{{ f.label }}</dd>
        </div>
      </dl>
    </div>
    <div class="asr">
      <AssessmentQuiz />
    </div>
  </div>
  <SiteFooter />
</template>
<script setup>
import AssessmentQuiz from '../components/AssessmentQuiz.vue'
import SiteFooter from '../components/SiteFooter.vue'
const facts = [
  { val: '6', label: 'Targeted questions' },
  { val: "2'", label: 'To complete' },
  { val: '4', label: 'Profile categories with different next steps' },
  { val: '0', label: 'Commitment required' }
]
</script>
<style scoped>
/* Mobile: stacked. Desktop: side by side */
.assess-wrap {
  display: flex; flex-direction: column;
  border-top: 1px solid var(--rule); min-height: calc(100svh - 60px);
}
@media (min-width: 768px) {
  .assess-wrap { display: grid; grid-template-columns: 5fr 7fr; flex-direction: unset; }
}
.asl {
  padding: 48px 20px;
  border-bottom: 1px solid var(--rule);
  background: var(--p);
  display: flex; flex-direction: column;
}
@media (min-width: 768px) {
  .asl { padding: 64px 40px; border-bottom: none; border-right: 1px solid var(--rule); justify-content: center; }
}
@media (min-width: 1024px) { .asl { padding: 76px 48px; } }

.asr {
  padding: 40px 20px;
  background: var(--w);
  display: flex; flex-direction: column; justify-content: center;
}
@media (min-width: 768px) { .asr { padding: 56px 40px; } }
@media (min-width: 1024px) { .asr { padding: 68px 52px; } }

.sh { font-family: var(--serif); font-size: clamp(28px,3.5vw,46px); font-weight: 300; line-height: 1.06; color: var(--ink); }
.sh em { font-style: italic; }
.asl-facts { margin-top: 32px; border-top: 1px solid var(--rule); display: flex; flex-direction: column; }
.asl-fact { display: flex; align-items: center; gap: 16px; padding: 14px 0; border-bottom: 1px solid var(--rule); }
.asl-fact-val { font-family: var(--serif); font-size: 24px; font-weight: 300; color: var(--navy); min-width: 42px; }
.asl-fact-label { font-family: var(--sans); font-size: 12px; color: var(--sl); font-weight: 300; }
</style>
