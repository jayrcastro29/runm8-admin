import Vue from 'vue'
import Router from 'vue-router'
import SideNavigation from '@/components/SideNavigation/index.vue'

Vue.use(Router)

export default new Router({
  routes: [
    {
      path: '/',
      redirect: '/login'
    },
    {
      path: '/login',
      name: 'Login',
      components: { default: () => import('@/views/Login/index.vue') }
    },
    {
      path: '/dashboard',
      name: 'Dashboard',
      components: {
        default: () => import('@/views/SideNavigation/Dashboard/index.vue'),
        sidebar: SideNavigation
      }
    },
    {
      path: '/users',
      name: 'Users',
      components: {
        default: () => import('@/views/SideNavigation/Users/index.vue'),
        sidebar: SideNavigation
      }
    },
    {
      path: '/events',
      name: 'Events',
      components: {
        default: () => import('../views/SideNavigation/Events/index.vue'), 
        sidebar: SideNavigation
      },
    },
    {
      path: '/rewards',
      name: 'Rewards',
      components: {
        default: () => import('@/views/SideNavigation/Rewards/index.vue'),
        sidebar: SideNavigation
      }
    },
    {
      path: '/announcements',
      name: 'Announcements',
      components: {
        default: () => import('@/views/SideNavigation/Announcements/index.vue'),
        sidebar: SideNavigation
      }
    },
  ],
  mode: 'history'
})
