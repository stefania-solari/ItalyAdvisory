<template>
  <section class="section reveal" aria-labelledby="knowledge-heading">
    <div class="section-2col">
      <div>
        <span class="kicker">Knowledge &amp; Content</span>
        <h1 id="knowledge-heading" class="sh" style="margin-top:12px">Location intelligence.<br><em>Italian property clarity.</em></h1>
      </div>
      <p class="body-s">Content that builds trust before the first contact. Each pillar targets a specific stage in the decision journey.</p>
    </div>
    <div class="pillars-row" role="list">
      <article class="pillar" role="listitem" v-for="p in pillars" :key="p.name">
        <span class="p-ch">{{ p.channel }}</span>
        <h2 class="p-name">{{ p.name }}</h2>
        <p class="p-desc">{{ p.desc }}</p>
        <ul class="p-posts" role="list">
          <li v-for="post in p.posts" :key="post" class="p-post" role="listitem">{{ post }}</li>
        </ul>
      </article>
    </div>
  </section>
  <section class="section parch reveal" aria-labelledby="ideas-heading">
    <span class="kicker">First 12 content ideas</span>
    <h2 id="ideas-heading" class="sh" style="margin-top:12px">Twelve posts.<br><em>Twelve reasons to trust.</em></h2>
    <div class="ideas-g" role="list">
      <div class="idea" role="listitem" v-for="idea in ideas" :key="idea.n">
        <span class="idea-n">{{ idea.n }}</span>
        <p class="idea-text">{{ idea.text }}</p>
        <span class="idea-ch">{{ idea.channel }}</span>
      </div>
    </div>
  </section>
  <SiteFooter />
</template>
<script setup>
import { useReveal } from '../composables/useParallax.js'
import SiteFooter from '../components/SiteFooter.vue'
useReveal()
const pillars = [
  { channel: 'Instagram · Google', name: 'Why Italy?', desc: 'Create desire through honest comparison with Spain, Portugal and other destinations.', posts: ['Italy vs Spain vs Portugal: what kind of buyer are you?', 'Why people keep buying in Italy — and why some regret it', 'Italy is not one market. It is hundreds.'] },
  { channel: 'Instagram · Ads', name: 'Do Not Improvise', desc: 'Build the need for advisory through honest risk and mistake education.', posts: ['5 mistakes foreign buyers make in Italy', 'The cheapest house may be the most expensive mistake', 'Do not fall in love before understanding the numbers'] },
  { channel: 'Instagram · SEO', name: 'Location Intelligence', desc: 'Demonstrate analytical depth through regional comparisons.', posts: ['Tuscany vs Umbria: what actually changes?', 'Lake Como vs Lake Garda — two very different markets', 'Regions foreigners consistently overlook'] },
  { channel: 'LinkedIn · Newsletter', name: 'Investor Lens', desc: 'Speak directly to capital investors with structured analytical content.', posts: ['A beautiful property is not always a good investment', 'What EUR 300k means in five different regions', 'Risk, return and timing in Italian real estate'] }
]
const ideas = [
  { n: '01', text: 'Do not buy in Italy because you saw a beautiful view.', channel: 'Instagram · Awareness' },
  { n: '02', text: 'Italy vs Spain vs Portugal: what kind of buyer are you?', channel: 'Instagram · Consideration' },
  { n: '03', text: 'The cheapest house in Italy may become the most expensive mistake.', channel: 'Instagram · Education' },
  { n: '04', text: 'Tuscany is not always the right answer.', channel: 'Instagram · Location' },
  { n: '05', text: 'Italy is not one property market — it is hundreds.', channel: 'Google · SEO' },
  { n: '06', text: 'Before buying in Italy, choose the right micro-location.', channel: 'Google · SEO' },
  { n: '07', text: 'What foreigners consistently underestimate about Italian property.', channel: 'Newsletter' },
  { n: '08', text: 'What EUR 300k can mean in different Italian regions.', channel: 'Instagram · LinkedIn' },
  { n: '09', text: 'What is a notaio — and why it matters in every transaction.', channel: 'Instagram · Education' },
  { n: '10', text: 'Inherited a property in Italy: now what?', channel: 'Google · SEO' },
  { n: '11', text: 'A beautiful property is not always a good investment.', channel: 'LinkedIn · Investor' },
  { n: '12', text: 'Before you start from listings, start from strategy.', channel: 'All channels · Brand' }
]
</script>
<style scoped>
.sh { font-family: var(--serif); font-size: clamp(26px,4vw,50px); font-weight: 300; line-height: 1.06; color: var(--ink); letter-spacing: -.008em; }
.sh em { font-style: italic; }
/* Pillars: 1col mobile → 2col tablet → 4col desktop */
.pillars-row {
  display: grid; grid-template-columns: 1fr;
  border-top: 1px solid var(--rule); margin-top: 40px;
}
@media (min-width: 640px) { .pillars-row { grid-template-columns: 1fr 1fr; } }
@media (min-width: 1024px) { .pillars-row { grid-template-columns: repeat(4,1fr); } }
.pillar { padding: 28px 0 28px; border-bottom: 1px solid var(--rule); background: var(--w); }
@media (min-width: 640px) { .pillar { padding: 32px 24px; border-right: 1px solid var(--rule); border-bottom: none; } }
@media (min-width: 640px) { .pillar:nth-child(even) { border-right: none; } }
@media (min-width: 1024px) { .pillar { padding: 40px 32px; border-right: 1px solid var(--rule) !important; } .pillar:last-child { border-right: none !important; } }
.p-ch { font-family: var(--sans); font-size: 11px; letter-spacing: .2em; text-transform: uppercase; color: var(--bronze); font-weight: 500; display: block; margin-bottom: 12px; }
.p-name { font-family: var(--serif); font-size: 19px; font-weight: 400; color: var(--ink); margin-bottom: 8px; }
.p-desc { font-family: var(--sans); font-size: 12px; color: var(--sl); line-height: 1.65; font-weight: 300; margin-bottom: 16px; }
.p-posts { list-style: none; }
.p-post { font-family: var(--sans); font-size: 11px; color: var(--sl2); padding: 8px 0; border-bottom: 1px solid var(--rule); font-style: italic; font-weight: 300; line-height: 1.45; }
/* Ideas: 1col → 2col → 3col */
.ideas-g { display: grid; grid-template-columns: 1fr; gap: 1px; background: var(--rule); margin-top: 36px; border: 1px solid var(--rule); }
@media (min-width: 640px) { .ideas-g { grid-template-columns: 1fr 1fr; } }
@media (min-width: 1024px) { .ideas-g { grid-template-columns: repeat(3,1fr); } }
.idea { background: var(--w); padding: 24px 20px; }
.idea-n { font-family: var(--sans); font-size: 11px; letter-spacing: .16em; color: var(--sl2); font-weight: 300; display: block; margin-bottom: 10px; }
.idea-text { font-family: var(--serif); font-size: 16px; font-weight: 300; font-style: italic; color: var(--ink); line-height: 1.45; }
.idea-ch { font-family: var(--sans); font-size: 11px; letter-spacing: .12em; text-transform: uppercase; color: var(--bronze); font-weight: 500; margin-top: 12px; display: block; }
</style>
