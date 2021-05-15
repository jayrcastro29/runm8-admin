<template>
  <div>
    <v-app-bar
      class="d-md-none app-bar"
      elevate-on-scroll
      app
      fixed
    >
      <v-app-bar-nav-icon @click="drawer = !drawer" color='white'></v-app-bar-nav-icon>
    </v-app-bar>
    <v-navigation-drawer
      v-model='drawer'
      app
      hide-overlay
      :absolute=absolute
      :permanent=!absolute
      :style=style
      class='side-nav bg-violet'
      fixed
    >
      <v-list nav dense class="px-0 py-0">
        <v-list-item class="px-5 py-5 mb-5"><p class="text-white poppins-bold fs-15">John Doe</p></v-list-item>
        <v-list-item
          v-for="item in items"
          :key="item.title"
          :to="item.path"
          class="nav-items px-5 my-0 bg-violet"
        >
          <v-list-item-content>
            <v-list-item-title class='poppins-regular text-white fs-15'>{{ item.title }}</v-list-item-title>
          </v-list-item-content>
        </v-list-item>
      </v-list>
      <template v-slot:append>
        <div class="pa-5">
        <v-btn
          v-on:click="logout"
          block
          elevation="0"
          tile
          large
          class="bg-orange poppins-regular text-white mt-10 text-capitalize"
        >
          Logout
        </v-btn>
        </div>
      </template>
    </v-navigation-drawer>
    <router-view />
  </div>
</template>

<script>
  import { logout } from '../../api/auth'

  export default {
   
    data: () => ({
        drawer: false,
        items: [
          { title: 'Dashboard', icon: 'home.png', path: '/dashboard' },
          { title: 'Users', icon: 'my-schedule.png', path: '/users' },
          { title: 'Leaderboards', icon: 'time.png', path: '/leaderboards' },
          { title: 'Events', icon: 'calendar.png', path: '/events' },
          { title: 'Rewards', icon: 'my-leaves.png', path: '/rewards' },
          { title: 'Announcements', icon: 'time.png', path: '/announcements' },
          { title: 'Manual Runs', icon: 'time.png', path: '/manual_runs' },
        ],
        miniVariant: false,
        expandOnHover: false,
        background: false,
        temporary: false,
        absolute: false,
        window: {
          width: 0,
          height: 0
        },
        hideOverlay:false,
        style: "",
        collapseOnScroll: true,
    }),
    created() {
      window.addEventListener('resize', this.handleResize);
      this.handleResize();
    },
    destroyed() {
      window.removeEventListener('resize', this.handleResize);
    },
    methods: {
      handleResize() {
        this.window.width = window.innerWidth;
        this.window.height = window.innerHeight;
        if(this.window.width <= 960){
          this.hideOverlay = this.window.height <= 375 ? false : true
          this.absolute = true
          this.miniVariant = true
          this.style="position: fixed; zIndex: 5; height: 100%; overflow: auto;"
        }else{
          this.absolute = false
          this.drawer = true
          this.style = ''
        }
      },
      async logout() {
        const data = await logout()
        if(data.error) return
        this.$router.push({ name: 'Login' });
      }
    }
  }
  
</script>

<style scoped>
  @import url('./styles/sidenav.css');
</style>