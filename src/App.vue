<template>
  <v-app id='app'>
    <div class='mx-0 d-flex flex'>
      <router-view name="sidebar"/>
      <router-view class='bg-dark-violet h-100'/>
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
  @import './assets/styles/colors.css';
  @import './assets/styles/sizes.css';
  @import './assets/styles/layouts.css';
</style>
