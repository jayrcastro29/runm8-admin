<template>
  <v-row class="mx-0 d-flex flex bg-login">
    <v-flex lg6 md6 xs12 class='bg-violet align-center d-flex'>
      <v-flex class="py-5 my-5 px-md-5 mx-md-5">
        <v-form
          class="px-5 mx-5"
        >
          <p class="text-login">Sign In </p>
          <p class="red--text" v-if="error != ''">
            {{ error }}
          </p>
          <v-text-field
            label="Email"
            v-model="email"
            dark
            clearable
            v-on:change="onChangeText"
            v-on:keyup.enter="login({ email, password })"
          >
          </v-text-field>
          <v-text-field
            v-model="password"
            :append-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
            :type="showPassword ? 'text' : 'password'"
            name="input-10-1"
            label="Password"
            @click:append="showPassword = !showPassword"
            dark
            v-on:change="onChangeText"
            v-on:keyup.enter="login({ email, password })"
          ></v-text-field>
          <div class="text-right">
            <v-btn text color="white" class="text-capitalize px-0 theme--dark v-label">Forgot Password?</v-btn>
          </div>
          <div class="">
            <v-btn
              v-on:click="login({ email, password })"
              large
              rounded
              color="#00AEEF"
              class="text-capitalize btn-login my-5"
              dark
            >
              Login</v-btn>
          </div>
        </v-form>
      </v-flex>
    </v-flex>
    <v-flex lg6 md6 xs12 class="align-center justify-center d-flex">
      <div class="text-white fs-25 poppins-bold-italic">
        <h1>Your running mate,</h1>
        <h1>anytime, anywhere.</h1>
      </div>
    </v-flex>
  </v-row>
</template>

<script>
  import { login } from '../../api/auth'

  export default {
    data() {
      return {
        showPassword: false,
        password: '',
        email: '',
        error: ''
      }
    },
    methods: {
      async login(params){
        const data = await login(params)
        if(data.error){
          this.error = data.error
          return
        }
        this.$router.push({ name: 'Dashboard' });
      },
      onChangeText(){
        this.error = ''
      }
    }
  }
</script>

<style lang="scss" scoped>
  @import url("./styles/login.css");
</style>