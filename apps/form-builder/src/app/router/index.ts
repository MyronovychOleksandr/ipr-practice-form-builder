import { createRouter, createWebHistory } from 'vue-router'
import MainLayout from '../layouts/MainLayout.vue'

import FormBuilderPage from '../pages/FormBuilderPage.vue'
import FormRendererPage from '../pages/FormRendererPage.vue'
import DashboardPage from '../pages/DashboardPage.vue'
import TestFirebasePage from '../pages/TestFirebase.vue'
import AdminLoginPage from '../pages/AdminLogin.vue'

const routes = [
  {
    path: '/',
    component: MainLayout,
    children: [
      {
        path: '',
        redirect: '/builder',
      },
      {
        path: 'builder',
        component: FormBuilderPage,
      },
      {
        path: 'form/:id',
        component: FormRendererPage,
      },
      {
        path: 'dashboard',
        component: DashboardPage,
      },
      {
        path: 'test',
        component: TestFirebasePage,
      },
      {
        path: 'login',
        component: AdminLoginPage,
      },
    ],
  },
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})
