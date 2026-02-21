import { createRouter, createWebHistory } from 'vue-router'
import { useAuth } from '@ipr-practice/stores'
import { auth } from '@ipr-practice/firebase'

const MainLayout = () => import('../layouts/MainLayout.vue')

const FormSubmissionPage = () => import('../pages/FormSubmissionPage.vue')
const DashboardPage = () => import('../pages/DashboardPage.vue')
const CreateFormPage = () => import('../pages/CreateForm.vue')
const EditFormPage = () => import('../pages/EditForm.vue')
const AdminLoginPage = () => import('../pages/AdminLogin.vue')
const FormSubmissionResultsPage = () => import('../pages/FormSubmissionResultsPage.vue')

const routes = [
  {
    path: '/',
    component: MainLayout,
    children: [
      { path: '', redirect: '/dashboard' },
      {
        path: 'form/:id',
        component: FormSubmissionPage,
      },

      {
        path: 'login',
        component: AdminLoginPage,
        meta: { guestOnly: true },
      },

      {
        path: 'dashboard',
        component: DashboardPage,
        meta: { requiresAuth: true },
      },
      {
        path: 'forms/create',
        component: CreateFormPage,
        meta: { requiresAuth: true },
      },
      {
        path: 'forms/:id/edit',
        component: EditFormPage,
        meta: { requiresAuth: true },
      },
      {
        path: 'forms/:id/submissions',
        component: FormSubmissionResultsPage,
        meta: { requiresAuth: true },
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach(async (to, from, next) => {
  const authStore = useAuth()

  if (!authStore.initialized) {
    await authStore.init(auth)
  }

  const isLoggedIn = authStore.isAuthenticated

  if (to.meta.requiresAuth && !isLoggedIn) {
    return next('/login')
  }

  if (to.meta.guestOnly && isLoggedIn) {
    return next('/dashboard')
  }

  next()
})

export { router }
