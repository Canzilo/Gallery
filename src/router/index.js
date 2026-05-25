import { createRouter, createWebHistory } from 'vue-router'
import GalleryPage from '@/pages/GalleryPage.vue'
import PaintingPage from '@/pages/PaintingPage.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: GalleryPage },
    { path: '/gallery', component: GalleryPage },
    { path: '/painting/:id', component: PaintingPage }
  ]
})

export default router