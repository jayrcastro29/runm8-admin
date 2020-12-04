<template>
  <v-row class="mx-0 d-flex flex">
    <v-flex lg6 md6 xs12 class='bg-blue'>
      <!-- <div class="py-5 my-5 text-center">
        <img class='img-white-logo mt-5' src='../assets/images/white-logo.png' >
      </div> -->
      <div class="login-form px-md-5 mx-md-5">
        <v-form class="px-5 mx-5">
          <p class='text-login'>Login</p>
          <v-text-field
            label='Email / Username'
            dark
            clearable
          >
          </v-text-field>
          <v-text-field
            v-model="showPassword"
            :append-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
            :type="showPassword ? 'text' : 'password'"
            name="input-10-1"
            label="Password"
            @click:append="showPassword = !showPassword"
            dark
          ></v-text-field>
          <div class='text-right'>
            <v-btn text color="white" class='text-capitalize px-0 theme--dark v-label'>Forgot Password?</v-btn>
          </div>
          <div class='my-5 py-3'>
            <v-btn large rounded color="#00AEEF" href="/home" class='text-capitalize btn-login my-5' dark>Login</v-btn>
          </div>
        </v-form>
      </div>
      <div class='d-flex justify-center align-end py-5'>
        <p class='text-copyright'>Copyright 2020 TimePeers, All Rights Reserved</p>
      </div>
    </v-flex>
    <v-flex lg6 md6 xs12 class='d-flex align-end text-center justify-center'>
      <!-- <div>
        <img class='img-blue-logo py-5' src='../assets/images/blue-logo.png' >
        <p class='text-improve'>Improving workplace productivity.</p>
        <div class='d-flex px-3 justify-center'>
          <img class='img-people-login' src='../assets/images/people-login.png'>
        </div>
      </div> -->
    </v-flex>
  </v-row>
</template>

<script>
  export default {
    data() {
      return {
        showPassword: false
      };
    }
  }
</script>

<style lang='scss' scoped>
  @import url('../../assets/styles/login.css');
</style>