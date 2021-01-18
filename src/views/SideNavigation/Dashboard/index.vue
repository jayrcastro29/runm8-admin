<template>
  <v-main class='px-md-5 px-5 py-md-5 text-white'>
    <p class="py-5 py-md-0">DASHBOARD</p>
    <v-row>
      <v-col cols='4'>
        <v-card
          elevation="2"
          shaped
          height="100"
        >
          <v-row class="justify-space-around pt-2" >
            <v-col md="6">
              <v-img :src="runIcon" width="60px" class="mx-12" style="height: 60px;"></v-img>
            </v-col>
            <v-col md="6">
              <v-row><span>Total Users</span></v-row>
              <v-row>{{ total }}</v-row>
            </v-col>
          </v-row>
        </v-card>
      </v-col>
    </v-row>
  </v-main>
</template>

<script>
  import { getTotalUser } from '../../../api/user'
  import runIcon from '../../../assets/images/run-active.png'

  export default {
    data () {
      return {
        total: 0,
        runIcon: runIcon
      }
    },
    methods: {
      async getTotalUser(){
        let total = await getTotalUser();
        if(total == null) alert('Error getting total users!')
        this.total = total
      }
    },
    async beforeMount(){
      await this.getTotalUser()
    }
  }
</script>
