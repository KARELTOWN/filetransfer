import { createRouter, createWebHistory } from 'vue-router'
import setUpAuthMiddleware from '@/middleware/auth.middlaware.js'
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/login',
      name: 'Login',
      meta: { requireAuth: false },
      component: () => import('@/views/Auth/LoginPage.vue'),
    },
    {
      path: '/register',
      name: 'Register',
      meta: { requireAuth: false },
      component: () => import('@/views/Auth/RegisterPage.vue'),
    },

    {
      path: '/reset-password',
      name: 'ResetPassword',
      meta: { requireAuth: false },
      component: () => import('@/views/Auth/ResetPassword.vue'),
    },

    {
      path: '/confirm-register',
      name: 'ConfirmRegister',
      meta: { requireAuth: false },
      component: () => import('@/views/Auth/ConfirmRegister.vue'),
    },

    {
      path: '/',
      name: 'IntiateTransfer',
      meta: { requireAuth: true },
      component: () => import('@/views/Transfer/InitiateTransfer.vue'),
    },

    {
      path: '/transfer',
      name: 'TransferGet',
      meta: { requireAuth: false },
      component: () => import('@/views/Transfer/TransferGet.vue'),
    },
  ],
})

setUpAuthMiddleware(router)

export default router
