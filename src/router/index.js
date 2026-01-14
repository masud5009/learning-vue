import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../components/HomePage.vue'
import DocsPage from '../components/DocsPage.vue'
import AboutPage from '../components/AboutPage.vue'

const routes = [
  { path: '/', name: 'home', component: HomePage },
  { path: '/docs', name: 'docs', component: DocsPage },
  { path: '/about', name: 'about', component: AboutPage }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
