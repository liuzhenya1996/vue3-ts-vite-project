import { createRouter, createWebHistory } from 'vue-router'
import Timetable from './components/Timetable.vue'
import TimetableColumn from './components/TimetableColumn.vue'
import ScrollToLoadMore from './scrollToLoadMore/scrollToLoadMore.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/timetable',
    },
    {
      path: '/timetable',
      name: 'timetable',
      component: Timetable,
    },
    {
      path: '/timetable-column',
      name: 'timetable-column',
      component: TimetableColumn,
    },
    {
      path: '/scroll-to-load-more',
      name: 'scroll-to-load-more',
      component: ScrollToLoadMore,
    },
    {
      path: '/javascript-editor',
      name: 'javascript-editor',
      component: () => import('./components/JavaScriptEditor.vue'),
    },
  ],
})

export default router
