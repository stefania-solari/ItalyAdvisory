import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
  { path: '/',           name: 'home',       component: () => import('../views/HomeView.vue') },
  { path: '/buy',        name: 'buy',        component: () => import('../views/BuyView.vue') },
  { path: '/invest',     name: 'invest',     component: () => import('../views/InvestView.vue') },
  { path: '/enhance',    name: 'enhance',    component: () => import('../views/EnhanceView.vue') },
  { path: '/how',        name: 'how',        component: () => import('../views/MethodView.vue') },
  { path: '/cases',      name: 'cases',      component: () => import('../views/CasesView.vue') },
  { path: '/pricing',    name: 'pricing',    component: () => import('../views/PricingView.vue') },
  { path: '/assessment', name: 'assessment', component: () => import('../views/AssessmentView.vue') },
  { path: '/knowledge',  name: 'knowledge',  component: () => import('../views/KnowledgeView.vue') },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior() {
    return { top: 0, behavior: 'instant' }
  }
})

export default router
