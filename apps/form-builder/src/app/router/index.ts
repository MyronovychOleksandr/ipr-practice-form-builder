import { createRouter, createWebHistory } from 'vue-router'
import MainLayout from '../layouts/MainLayout.vue'

import FormBuilderPage from '../pages/FormBuilderPage.vue'
import FormRendererPage from '../pages/FormRendererPage.vue'
import DashboardPage from '../pages/DashboardPage.vue'
import CreateFormPage from '../pages/CreateForm.vue'
import EditFormPage from '../pages/EditForm.vue'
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
        path: 'forms/create',
        component: CreateFormPage,
      },
      {
        path: 'forms/:id/edit',
        component: EditFormPage,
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
