import { createRouter, createWebHistory } from 'vue-router'
import ListView from '../views/ListView.vue'
import DetailsView from '../views/DetailsView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'listagem',
      component: ListView,
    },
    {
      path: '/detalhes/:id',
      name: 'detalhes',
      component: DetailsView,
    },
  ],
})

export default router
