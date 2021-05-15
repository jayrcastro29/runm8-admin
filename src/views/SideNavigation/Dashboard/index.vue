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
      <v-col cols='5'>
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
              <v-row><span>New Users</span></v-row>
              <v-row>{{ newUser }}</v-row>
            </v-col>
          </v-row>
        </v-card>
      </v-col>
      <v-col cols='2'>
        <v-btn
          v-on:click="extractUserEmails()"
        >
          Extract Emails
        </v-btn>
      </v-col>
    </v-row>

    <v-card
      class="mt-4 mx-auto"
      max-width="1000"
    >
      <div ref="chart" class="chart"></div>
    </v-card>
    
  </v-main>
</template>

<script>
  import { getTotalUser, getNewUsers, extractUserEmails, getUserRegAnalytics } from '../../../api/user'
  import runIcon from '../../../assets/images/run-active.png'
  // import { extractValue } from '../../../helper'
  import ApexCharts from 'apexcharts'

  export default {
    data () {
      return {
        total: 0,
        runIcon: runIcon,
        downloadEmails: '',
        newUser: 0,
        labels: [
        '12am',
        '3am',
        '6am',
        '9am',
        '12pm',
        '3pm',
        '6pm',
        '9pm',
        ],
        value: [
          460,
          250,
          240,
        ],
      }
    },
    methods: {
      async getUserRegAnalytics(){
        let analytics = await getUserRegAnalytics();
        if(analytics == null) return alert('Error getting new users!')
        if(analytics.length === 0) return

        let { active, inactive } = analytics.data;
        let options = {
          chart: {
            height: 350,
            type: "area"
          },
          dataLabels: {
            enabled: false
          },
          stroke: {
            curve: "smooth"
          },
          series: [
            {
              name: 'Active',
              data: Object.values(active)
            },
            {
              name: 'Inactive',
              data: Object.values(inactive)
            }
          ],
          xaxis: {
            type: "datetime"
          },
          tooltip: {
            x: {
              format: "dd/MM/yy HH:mm"
            }
          }
        };

        if (this.$refs.chart) {
          var chart = new ApexCharts(this.$refs.chart, options);
          chart.render();
        }
      },
      async getNewUsers(){
        let newUser = await getNewUsers();
        if(newUser == null) alert('Error getting new users!')
        this.newUser = newUser.data.total_new_user
      },
      async getTotalUser(){
        let total = await getTotalUser();
        if(total == null) alert('Error getting total users!')
        this.total = total
      },
      async extractUserEmails(){
        const excel = await extractUserEmails();
        if(excel === null) return alert('Error getting excel of user emails!')
        window.open(excel.data.url)
      }
    },
    async beforeMount(){
      await this.getUserRegAnalytics()
      await this.getNewUsers()
      await this.getTotalUser()
    },
    mounted(){
      
    }
  }
</script>
