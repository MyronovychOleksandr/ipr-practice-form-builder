import { createRouter, createWebHistory } from 'vue-router'
import MainLayout from '../layouts/MainLayout.vue'

import FormSubmissionPage from '../pages/FormSubmissionPage.vue'
import DashboardPage from '../pages/DashboardPage.vue'
import CreateFormPage from '../pages/CreateForm.vue'
import EditFormPage from '../pages/EditForm.vue'
import AdminLoginPage from '../pages/AdminLogin.vue'
import FormSubmissionResultsPage from '../pages/FormSubmissionResultsPage.vue'

const routes = [
  {
    path: '/',
    component: MainLayout,
    children: [
      {
        path: '',
        redirect: '/dashboard',
      },
      {
        path: 'form/:id',
        component: FormSubmissionPage,
      },
      {
        path: '/forms/:id/submissions',
        component: FormSubmissionResultsPage,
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
