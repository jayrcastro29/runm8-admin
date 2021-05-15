import Vue from 'vue'
import Router from 'vue-router'
import SideNavigation from '@/components/SideNavigation/index.vue'
import Login from '@/views/Login/index.vue'
import Dashboard from '@/views/SideNavigation/Dashboard/index.vue'
import Users from '@/views/SideNavigation/Users/index.vue'
import Events from '@/views/SideNavigation/Events/index.vue'
import Rewards from '@/views/SideNavigation/Rewards/index.vue'
import Announcements from '@/views/SideNavigation/Announcements/index.vue'
import ManualRuns from '@/views/SideNavigation/ManualRun/index.vue'
import Participants from '@/views/SideNavigation/Participants/index.vue'
import ParticipantRewards from '@/views/SideNavigation/Participants/participant_rewards.vue'
import RunHistory from '@/views/SideNavigation/RunHistory/index.vue'
import CreateEvent from '@/views/SideNavigation/Events/create.vue'
import EditEvent from '@/views/SideNavigation/Events/edit.vue'
import Leaderboards from '@/views/SideNavigation/Leaderboards'
import { getProfile } from '../api/auth'

Vue.use(Router)

const routes = [
  {
    path: '/',
    redirect: '/login'
  },
  {
    path: '/login',
    name: 'Login',
    components: {
      default: Login
    }
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    components: {
      default: Dashboard,
      sidebar: SideNavigation
    },
    meta: {
      requiresAuth: true
    }
  },
  {
    path: '/users',
    name: 'Users',
    components: {
      default: Users,
      sidebar: SideNavigation
    },
    meta: {
      requiresAuth: true
    }
  },
  {
    path: '/events',
    name: 'Events',
    components: {
      default: Events,
      sidebar: SideNavigation
    },
    meta: {
      requiresAuth: true
    }
  },
  {
    path: '/rewards',
    name: 'Rewards',
    components: {
      default: Rewards,
      sidebar: SideNavigation
    },
    meta: {
      requiresAuth: true
    }
  },
  {
    path: '/announcements',
    name: 'Announcements',
    components: {
      default: Announcements,
      sidebar: SideNavigation
    },
    meta: {
      requiresAuth: true
    }
  },
  {
    path: '/manual_runs',
    name: 'ManualRuns',
    components: {
      default: ManualRuns,
      sidebar: SideNavigation
    },
    meta: {
      requiresAuth: true
    }
  },
  {
    path: '/event/:id/participants',
    name: 'Participants',
    components: {
      default: Participants,
      sidebar: SideNavigation
    },
    meta: {
      requiresAuth: true
    }
  },
  {
    path: '/event/:id/participants/rewards',
    name: 'ParticipantRewards',
    components: {
      default: ParticipantRewards,
      sidebar: SideNavigation
    },
    meta: {
      requiresAuth: true
    }
  },
  {
    path: '/users/:id/sprints',
    name: 'RunHistory',
    components: {
      default: RunHistory,
      sidebar: SideNavigation
    },
    meta: {
      requiresAuth: true
    }
  },
  {
    path: '/event/create',
    name: 'CreateEvent',
    components: {
      default: CreateEvent,
      sidebar: SideNavigation
    },
    meta: {
      requiresAuth: true
    }
  },
  {
    path: '/event/edit',
    name: 'EditEvent',
    components: {
      default: EditEvent,
      sidebar: SideNavigation
    },
    meta: {
      requiresAuth: true
    }
  },
  {
    path: '/leaderboards',
    name: 'Leaderboards',
    components: {
      default: Leaderboards,
      sidebar: SideNavigation
    },
    meta: {
      requiresAuth: true
    }
  },
]


const router = new Router({
  mode: 'history',
  routes
})

router.beforeEach(async (to, from, next) => {
  const authenticatedUser = await getProfile();
  const requiresAuth = to.matched.some(record => record.meta.requiresAuth);

  const isLoginPath = to.matched.some(record => record.name === 'Login' )
  if(authenticatedUser && isLoginPath ) next('dashboard')
  if (requiresAuth && !authenticatedUser) next('login')
  else next();
});

export default router
