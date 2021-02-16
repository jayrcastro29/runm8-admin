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
          <template slot="item.actions" slot-scope="props">
            <v-icon
              small
              class="mr-2"
              @click="onDeleteRun(props.item.id)"
            >
              mdi-trash-can-outline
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
      </v-card>
    </v-container>
    <v-row justify="center">
      <v-dialog
        v-model="openDelCon"
        max-width="600"
      >
        <v-card>
          <v-card-title class="headline">
            Are you sure you want to delete this record?
          </v-card-title>
          
          <v-card-actions>
            <v-row>
              <v-col class="px-5">
                <v-btn
                  color="green darken-1"
                  text
                  @click="openDelCon = false"
                >
                  Cancel
                </v-btn>

                <v-btn
                  color="green darken-1"
                  text
                  @click="deleteSprint"
                >
                  Confirm
                </v-btn>
              </v-col>
            </v-row>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-row>
  </v-main>
</template>

<script>
  import { DateTime, Duration } from "luxon";
  import { getUserDetails } from '../../../api/user'
  import { getAllRuns, deleteSprint } from '../../../api/user_activity'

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
        action: null,
        userDetails: {
          avatar_url: 'https://picsum.photos/id/11/10/6'
        },
        openDelCon: false,
        selectedSprintId: null
      }
    },
    methods: {
      async getUserDetails(){
        const event = await getUserDetails(this.userId);
        if(event == null) return alert('Error getting user details!')
        this.userDetails = event.data
        console.log(this.userDetails.avatar_url)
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
      },
      async deleteSprint(){
        let { selectedSprintId } = this;
        if(selectedSprintId === null) return alert(`Sprint id is null!`)

        const delRes = await deleteSprint(selectedSprintId);
        if(delRes === null) return alert(`There's a problem deleting this run record.`);
        this.openDelCon = false
        await this.getAllRuns()
        await this.getUserDetails()
      },
      onDeleteRun(id){
        this.selectedSprintId = id
        this.openDelCon = true
      }
    },
    async beforeMount(){
      let { id } = this.$route.params
      this.userId = id;
      await this.getUserDetails()
      await this.getAllRuns()
    }
  }
</script>
