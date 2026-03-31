import HomeTourView from '@/views/HomeTourView.vue'
import TourItemView from '@/views/TourItemView.vue'
import Vue from 'vue'
import VueRouter from 'vue-router'

Vue.use(VueRouter)

const routes = [
  { path: '/', name: 'home', component: HomeTourView },
  { path: '/item-tour', component: TourItemView },
  { name: 'tour', path: '/item-tour/:id', component: TourItemView },
]

const router = new VueRouter({
  mode: 'history',
  routes
})

export default router
