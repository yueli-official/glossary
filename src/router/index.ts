import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import EffectsView from '@/views/EffectsView.vue'
import ParticularView from '@/views/ParticularView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/effects',
      name: 'effects',
      component: EffectsView,
    },
    {
      path: '/particular',
      name: 'particular',
      component: ParticularView,
    },
  ],
})

export default router
