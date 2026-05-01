<template>
  <div class="quiz-shell" role="group" aria-labelledby="quiz-heading">
    <div class="quiz-head">
      <span id="quiz-heading" class="quiz-label">Italy Property Assessment</span>
      <div class="quiz-dots" role="progressbar" :aria-valuenow="current + 1" :aria-valuemax="questions.length" :aria-label="`Question ${current + 1} of ${questions.length}`">
        <span v-for="i in questions.length" :key="i" class="qdot" :class="{ on: i <= current + 1 }"></span>
      </div>
    </div>

    <!-- Status for screen readers -->
    <div class="sr-only" aria-live="polite" aria-atomic="true">
      {{ srStatus }}
    </div>

    <!-- Questions -->
    <div v-if="!done" class="quiz-body" :key="current" role="group" :aria-label="`Question ${current + 1} of ${questions.length}`">
      <span class="q-step">Question {{ current + 1 }} of {{ questions.length }}</span>
      <p class="q-question">{{ questions[current].q }}</p>
      <div class="q-opts" role="radiogroup" :aria-label="questions[current].q">
        <button
          v-for="opt in questions[current].opts"
          :key="opt"
          class="qopt"
          :class="{ sel: selected === opt }"
          role="radio"
          :aria-checked="selected === opt"
          @click="choose(opt)"
        >{{ opt }}</button>
      </div>
    </div>

    <!-- Result -->
    <div v-else class="quiz-result" role="region" aria-label="Assessment result">
      <span class="qres-track">Your profile: {{ result.profile }}</span>
      <h3 class="qres-title">{{ result.rec }}</h3>
      <p class="qres-desc">{{ result.desc }}</p>
      <RouterLink
        :to="`/pricing?track=${result.pricingTrack}`"
        class="qres-cta btn-navy"
      >{{ result.cta }} →</RouterLink>
      <button class="qres-restart btn-text" @click="restart">Restart assessment</button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import { questions, computeScore } from '../composables/useStore.js'

const current = ref(0)
const answers = ref([])
const selected = ref(null)
const done = ref(false)
const result = ref(null)

const srStatus = computed(() =>
  done.value
    ? `Assessment complete. Your profile: ${result.value?.profile}`
    : `Question ${current.value + 1} of ${questions.length}`
)

function choose(opt) {
  selected.value = opt
  setTimeout(() => {
    answers.value[current.value] = opt
    selected.value = null
    if (current.value < questions.length - 1) {
      current.value++
    } else {
      result.value = computeScore(answers.value)
      done.value = true
    }
  }, 220)
}

function restart() {
  current.value = 0
  answers.value = []
  selected.value = null
  done.value = false
  result.value = null
}
</script>

<style scoped>
.quiz-shell { border: 1px solid var(--rule); }

.quiz-head {
  padding: 16px 22px;
  border-bottom: 1px solid var(--rule);
  display: flex; align-items: center; justify-content: space-between;
  background: var(--p);
}
.quiz-label {
  font-family: var(--sans);
  font-size: 11px; letter-spacing: .2em; text-transform: uppercase;
  color: var(--sl); font-weight: 400;
}
.quiz-dots { display: flex; gap: 5px; }
.qdot { width: 16px; height: 2px; background: var(--rule); transition: background .35s; }
.qdot.on { background: var(--navy); }

.quiz-body { padding: 28px 22px; background: var(--w); }
.q-step {
  font-family: var(--sans);
  font-size: 11px; letter-spacing: .18em; text-transform: uppercase;
  color: var(--sl2); font-weight: 400; display: block; margin-bottom: 12px;
}
.q-question {
  font-family: var(--serif);
  font-size: 22px; font-weight: 300; color: var(--ink);
  line-height: 1.35; margin-bottom: 22px;
}
.q-opts { display: flex; flex-direction: column; gap: 5px; }
.qopt {
  font-family: var(--sans);
  font-size: 13px; font-weight: 300; color: var(--sl);
  padding: 14px 16px; min-height: 44px;
  border: 1px solid var(--rule); background: var(--w);
  text-align: left; cursor: pointer;
  transition: all .2s; width: 100%;
}
.qopt:hover, .qopt.sel {
  border-color: var(--navy);
  color: var(--ink);
  background: var(--p);
}

.quiz-result {
  padding: 28px 22px; background: var(--w);
  display: flex; flex-direction: column; align-items: center; text-align: center;
  gap: 12px;
}
.qres-track {
  font-family: var(--sans);
  font-size: 11px; letter-spacing: .24em; text-transform: uppercase;
  color: var(--bronze); font-weight: 500;
}
.qres-title {
  font-family: var(--serif);
  font-size: 22px; font-weight: 300; color: var(--ink); line-height: 1.3;
}
.qres-desc {
  font-family: var(--sans);
  font-size: 13px; color: var(--sl); line-height: 1.7; font-weight: 300;
  max-width: 360px;
}
.qres-cta { display: block; width: 100%; text-align: center; text-decoration: none; }
.qres-restart { margin-top: 4px; }
</style>
