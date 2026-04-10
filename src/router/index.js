import { createRouter, createWebHashHistory } from 'vue-router'
import { auth } from '../firebase/config'
import HomeView from '../views/HomeView.vue'
import LoginView from '../views/LoginView.vue'
import DashboardView from '../views/DashboardView.vue'
import ReceiptView from '../views/ReceiptView.vue'
import AdminView from '../views/AdminView.vue'

const routes = [
  {
    path: '/',          
    component: HomeView 
  },
  {
    path: '/login',
    component: LoginView
  },
  {
    path: '/dashboard',
    component: DashboardView,
    meta: { requiresAuth: true }
  },
  {
    path: '/receipt',
    component: ReceiptView
  },
  {
    path: '/admin',
    component: AdminView,
    meta: { requiresAuth: true }
  }
]
const router = createRouter({
  history: createWebHashHistory(),
  routes
})
export default router
router.beforeEach((to, from, next) => {
  //
  const requiresAuth = to.matched.some((record) => record.meta.requiresAuth)
  const isAuthenticated = auth.currentUser
  if (requiresAuth && !isAuthenticated) {
    next('/login')

  } else {
    next()
  }

})
