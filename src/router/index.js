import Vue from 'vue'
import VueRouter from 'vue-router'
import ShopView from '../views/ShopView.vue'
import HomeView from '../views/HomeView.vue'
import AboutView from '../views/AboutView.vue'
import ProductDetailView from '../views/ProductDetailView.vue'
import CartView from '../views/CartView.vue'
import OrdersView from '../views/OrdersView.vue'
import LoginView from '../views/LoginView.vue'
import RegisterView from '../views/RegisterView.vue'
import AdminView from '../views/AdminView.vue'
import { store } from '../store/shopStore'

Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    name: 'shop',
    component: ShopView
  },
  {
    path: '/home',
    name: 'home',
    component: HomeView
  },
  {
    path: '/about',
    name: 'about',
    component: AboutView
  },
  {
    path: '/product/:id',
    name: 'product-detail',
    component: ProductDetailView,
    props: true
  },
  {
    path: '/cart',
    name: 'cart',
    component: CartView
  },
  {
    path: '/orders',
    name: 'orders',
    component: OrdersView,
    meta: { requiresAuth: true, disallowAdmin: true }
  },
  {
    path: '/login',
    name: 'login',
    component: LoginView
  },
  {
    path: '/register',
    name: 'register',
    component: RegisterView
  },
  {
    path: '/admin',
    name: 'admin',
    component: AdminView,
    meta: { requiresAuth: true, requiresAdmin: true }
  }
]

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  routes
})

router.beforeEach((to, from, next) => {
  if (to.matched.some(record => record.meta.requiresAuth) && !store.currentUser) {
    next({ name: 'login', query: { redirect: to.fullPath } })
    return
  }
  if (to.matched.some(record => record.meta.requiresAdmin)) {
    if (!store.currentUser || store.currentUser.role !== 'admin') {
      next({ name: 'shop' })
      return
    }
  }
  if (to.matched.some(record => record.meta.disallowAdmin)) {
    if (store.currentUser && store.currentUser.role === 'admin') {
      next({ name: 'admin' })
      return
    }
  }
  next()
})

export default router
