import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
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
      component: () => import('@/views/EffectsView.vue'),
    },
    {
      path: '/particular',
      name: 'particular',
      component: ParticularView,
    },
    { path: '/:pathMatch(.*)*', component: () => import('@/views/NotFoundView.vue') },
  ],
})

export default router
