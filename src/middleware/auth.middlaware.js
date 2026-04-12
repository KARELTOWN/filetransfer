import { getFromLocalStorage } from '@/utils/localStorageManager'

export default function setUpAuthMiddleware(router) {
  router.beforeEach((to, from, next) => {
    const token = getFromLocalStorage('transferFileAppToken')
    if (to.meta.requireAuth && !token) {
      next('/login')
    } else if (
      ['Login', 'Register', 'ResetPassword', 'ConfirmRegister'].includes(to.name) &&
      token
    ) {
      next('/')
    } else {
      next()
    }
  })
}
