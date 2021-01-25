<template>
  <v-main class='px-md-5 px-5 py-md-5 text-white'>
    <v-card>
      <v-row>
        <v-col>
          <v-breadcrumbs :items="items">
            <template v-slot:divider>
              <v-icon>mdi-chevron-right</v-icon>
            </template>
          </v-breadcrumbs>
        </v-col>
      </v-row>
    </v-card>
    <v-container fluid>
      <v-card>
        <v-card-title>
          <v-row>
            <v-col lg="1" md="1">
              <v-img :src="userDetails.avatar_url" width="50"/>
            </v-col>
            <v-col lg="4" md="4">
              {{ userDetails.first_name + ' ' + userDetails.last_name }}
            </v-col>
          </v-row>
        </v-card-title>
        <v-data-table
          :items="sprints"
          :headers="headers"
          :items-per-page="limit"
          item-key="id"
          :loading="isLoading"
          :page="page"
          hide-default-footer
          class="elevation-1"
        >
          <template slot="item.ended_at" slot-scope="props">
            <td>{{ formatDate(props.item.ended_at) }}</td>
          </template>
          <template slot="item.created_at" slot-scope="props">
            <td>{{ formatDate(props.item.created_at) }}</td>
          </template>
          <template slot="item.duration" slot-scope="props">
            <td>{{ formatDuration(props.item.duration) }}</td>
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
      </v-card>
    </v-container>
  </v-main>
</template>

<script>
  import { DateTime, Duration } from "luxon";
  import { getUserDetails } from '../../../api/user'
  import { getAllRuns } from '../../../api/user_activity'

  export default {
    data () {
      return {
        limit: 10,
        page: 1,
        sprints: [],
        userId: '',
        headers: [
          {
            text: 'Run Type',
            value: 'type',
            width: 100
          },
          {
            text: 'distance',
            value: 'distance',
            width: 150
          },
          {
            text: 'pacing',
            value: 'pacing',
            width: 5
          },
          {
            text: 'duration',
            value: 'duration',
            width: 5
          },
          {
            text: 'Run Date',
            value: 'ended_at',
            width: 5
          },
          {
            text: 'Date Created',
            value: 'created_at',
            width: 5
          }
        ],
        isLoading: true,
        totalPages: 0,
        openImg: false,
        selectedImg: null,
        items: [
          {
            text: 'Users',
            disabled: false,
            href: '/users',
            exact: true
          },
          {
            text: 'Run History',
            disabled: false,
            href: 'sprints'
          }
        ],
        openConfirmation: false,
        action: null,
        userDetails: null
      }
    },
    methods: {
      async getUserDetails(){
        const event = await getUserDetails(this.userId);
        if(event == null) return alert('Error getting user details!')
        this.userDetails = event.data
      },
      async getAllRuns(){
        let { limit, page, userId } = this;
        const sprints = await getAllRuns({ id: userId, limit, page })
        if(sprints == null) return alert('Error getting sprints!')
        this.sprints = sprints.data
        this.totalPages = Math.ceil(sprints.total_count / limit)
        this.isLoading = false
      },
      async updatePage(page){  
        this.isLoading = true
        this.page = page
        await this.getAllRuns()
      },
      formatDate(date){
        let dt = DateTime.fromISO(date)
        return dt.toLocaleString(DateTime.DATETIME_FULL)
      },
      viewImage(src){
        this.openImg = true
        this.selectedImg = src
      },
      formatDuration(duration){
        return Duration.fromObject({ milliseconds: duration }).toFormat('hh:mm:ss')
      }
    },
    async mounted(){
      let { id } = this.$route.params
      this.userId = id;
      await this.getAllRuns()
      await this.getUserDetails()
    }
  }
</script>
