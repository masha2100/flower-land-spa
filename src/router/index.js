import { createRouter, createWebHistory } from 'vue-router'
import Home from '../components/Home.vue'
import Activities from '../components/Activities.vue'
import Feedback from '../components/Feedback.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/activities', component: Activities },
  { path: '/feedback', component: Feedback }
]

export default createRouter({
  history: createWebHistory(),
  routes
})
