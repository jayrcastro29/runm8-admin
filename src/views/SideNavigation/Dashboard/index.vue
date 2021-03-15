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
      </v-col>
      <v-col cols='2'>
        <v-btn
          v-on:click="extractUserEmails()"
        >
          Extract Emails
        </v-btn>
      </v-col>
    </v-row>
    <v-card>
      <v-row justify="space-around">
        <v-col md="4">
          <v-select
            light
            color='white'
            class="filter-status-select"
            :items="categoryFilters"
            label="Filter By Category"
            v-model="category"
            v-on:input="getUserRankings"
          ></v-select>
        </v-col>
        <v-col md="4">
          <v-select
            light
            color='white'
            class="filter-status-select"
            :items="genderFilters"
            label="Filter By Gender"
            v-model="gender"
            v-on:input="getUserRankings"
          ></v-select>
        </v-col>
      </v-row>
    </v-card>
    <v-container fluid>
      <v-data-table
        :items="users"
        :headers="headers"
        :items-per-page="limit"
        item-key="id"
        :loading="isLoading"
        :page="page"
        hide-default-footer
        class="elevation-1"
      >
        <template slot="item.user" slot-scope="props">
          <td>
            <v-row align="center" justify="center">
              <v-col cols="4" sm="5" md="4" >
                <v-btn plain v-on:click="viewImage(props.item.avatar_url)" width="5px">
                  <v-img :src="props.item.avatar_url" width="50"/>
                </v-btn>
              </v-col>
              <v-col cols="8" sm="7" md="8" class="pl-6">
                <span>{{ props.item.first_name + ' ' + props.item.last_name }}</span>
              </v-col>
            </v-row>
          </td>
        </template>
        <template slot="item.actions" slot-scope="props">
          <v-icon
            small
            class="mr-2"
            @click="viewRunHistory(props.item.id)"
          >
            mdi-shoe-sneaker
          </v-icon>
        </template>
        <template slot="footer">
          <div class="text-center">
            <v-pagination
              circle
              v-model="page"
              :length="totalPages"
              prev-icon="mdi-menu-left"
              next-icon="mdi-menu-right"
              @input="updatePage"
            ></v-pagination>
          </div>
        </template>
      </v-data-table>
    </v-container>
     <v-row justify="center">
      <v-dialog
        v-model="openImg"
        max-width="750"
      >
        <v-card>
          <v-img :src="selectedImg" width="750"/>
        </v-card>
      </v-dialog>
    </v-row>
  </v-main>
</template>

<script>
  import { getTotalUser, getUserRankings, extractUserEmails } from '../../../api/user'
  import runIcon from '../../../assets/images/run-active.png'

  export default {
    data () {
      return {
        total: 0,
        runIcon: runIcon,
        users: [],
        limit: 10,
        page: 1,
        headers: [
          {
            text: 'Rank',
            value: 'rank',
            width: 10
          },
          {
            text: 'Name',
            value: 'user',
            width: 150
          },
          {
            text: 'Bib Number',
            value: 'bib_number',
            width: 10
          },
          {
            text: 'Distance',
            value: 'distance',
            width: 10
          },
          {
            text: 'Pacing',
            value: 'pacing',
            width: 10
          },
          {
            text: 'Actions',
            value: 'actions',
            width: 40
          }
        ],
        isLoading: true,
        totalPages: 0,
        openImg: false,
        selectedImg: null,
        genderFilters: ['All', 'Male', 'Female'],
        categoryFilters: ['All', 'Distance', 'Pacing'],
        gender: null,
        category: null,
        downloadEmails: ''
      }
    },
    methods: {
      async getTotalUser(){
        let total = await getTotalUser();
        if(total == null) alert('Error getting total users!')
        this.total = total
      },
      async getUserRankings(){
        let { limit, page, gender, category } = this;
        let users = await getUserRankings({ limit, page, gender, category });
        if(users == null) alert('Error getting total users!')
        this.users = users.data
        console.log(users)

        this.totalPages = Math.ceil(users.total_count / limit)
        console.log(this.totalPages)
        this.isLoading = false
      },
      async updatePage(page){
        this.page = page
        await this.getUserRankings()
      },
      viewImage(src){
        this.openImg = true
        this.selectedImg = src
      },
      viewRunHistory(id){
        this.$router.push({ name: 'RunHistory', params:{ id }});
      },
      async extractUserEmails(){
        const excel = await extractUserEmails();
        if(excel === null) return alert('Error getting excel of user emails!')
        window.open(excel.data.url)
      }
    },
    async beforeMount(){
      await this.getTotalUser()
      await this.getUserRankings()
    }
  }
</script>
