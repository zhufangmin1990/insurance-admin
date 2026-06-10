import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    component: () => import('../layouts/MainLayout.vue'),
    redirect: '/dashboard',
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('../views/dashboard/Dashboard.vue'),
        meta: { title: '工作台', icon: 'Odometer' }
      },
      {
        path: 'products',
        name: 'Products',
        component: () => import('../views/product/ProductList.vue'),
        meta: { title: '保险产品管理', icon: 'Goods' }
      },
      {
        path: 'policies',
        name: 'Policies',
        component: () => import('../views/policy/PolicyList.vue'),
        meta: { title: '客户险单管理', icon: 'Document' }
      },
      {
        path: 'accidents',
        name: 'Accidents',
        component: () => import('../views/accident/AccidentList.vue'),
        meta: { title: '出险记录', icon: 'WarningFilled' }
      },
      {
        path: 'claims',
        name: 'Claims',
        component: () => import('../views/claim/ClaimList.vue'),
        meta: { title: '理赔记录', icon: 'Coin' }
      }
    ]
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
