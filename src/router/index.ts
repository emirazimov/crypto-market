import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'crypto-list',
      component: () => import('../pages/crypto-list/CryptoListPage.vue'),
    },
    {
      path: '/crypto/:id',
      name: 'crypto-detail',
      component: () => import('../pages/crypto-detail/CryptoDetailPage.vue'),
      props: true,
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/',
    },
  ],
})

export default router
