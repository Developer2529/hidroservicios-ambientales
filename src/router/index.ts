import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior: (to, _from, saved) => saved ?? (to.hash ? { el: to.hash } : { top: 0 }),
  routes: [
    { path: '/', name: 'home', component: HomeView, meta: { title: 'Inicio' } },
    {
      path: '/nosotros',
      name: 'about',
      component: () => import('@/views/AboutView.vue'),
      meta: { title: 'Nosotros' },
    },
    {
      path: '/servicios',
      name: 'services',
      component: () => import('@/views/ServicesView.vue'),
      meta: { title: 'Servicios' },
    },
    {
      path: '/proyectos',
      name: 'projects',
      component: () => import('@/views/ProjectsView.vue'),
      meta: { title: 'Proyectos' },
    },
    {
      path: '/faq',
      name: 'faq',
      component: () => import('@/views/FaqView.vue'),
      meta: { title: 'Preguntas frecuentes' },
    },
    {
      path: '/contacto',
      name: 'contact',
      component: () => import('@/views/ContactView.vue'),
      meta: { title: 'Contacto' },
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/views/NotFoundView.vue'),
      meta: { title: 'Página no encontrada' },
    },
  ],
})

router.afterEach((to) => {
  const page = to.meta.title as string | undefined
  document.title = page ? `${page} | Hidroservicios Ambientales` : 'Hidroservicios Ambientales'
})

export default router