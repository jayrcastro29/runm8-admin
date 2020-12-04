<template>
  <v-app id='app'>
    <div class="mx-0 d-flex flex">
      <!-- <router-view name="sidebar"/> -->
      <!-- <div v-if="!sidebar" class='pt-7 pt-sm-12 mt-12 mt-sm-5 pt-md-0 ma-md-9' fluid>
        <router-view name="headerbtn"/>
        <router-view />
      </div> -->
      <router-view class="w-100 "/>
    </div>
  </v-app>
</template>

<script>
export default {
  props: ['sidebar'],
}
</script>

<style scoped>
  @import './assets/styles/fonts.css';
  /* @import './assets/styles/colors.css';
  @import './assets/styles/sizes.css'; */
</style>
