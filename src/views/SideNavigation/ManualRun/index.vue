<template>
  <v-main class='px-md-5 px-5 py-md-5 text-white'>
    <v-card>
      <v-row justify="space-between">
        <v-col md="4" class="text-center mt-5">
          <p class="py-5 py-md-0 word-wrap">Manual Runs</p>
        </v-col>
        <v-col md="4">
          <v-text-field
            v-model="userSearchKey"
            append-icon="mdi-magnify"
            v-on:input="getSubmissions"
            label="Search (Name, Bib Number)"
            single-line
            hide-details
          ></v-text-field>
        </v-col>
        <v-col md="4">
          <v-select
            light
            color='white'
            class="filter-status-select"
            :items="filters"
            label="Filter By Status"
            v-model="selectedFilter"
            v-on:input="getSubmissions"
          ></v-select>
        </v-col>
      </v-row>
    </v-card>
    <v-container fluid>
      <v-data-table
        :items="submissions"
        :custom-filter="filter"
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
              <v-col cols="5" sm="5" >
                <v-img :src="props.item.avatar_url" width="50"/>
              </v-col>
              <v-col cols="7" sm="7" >
                <span>{{ props.item.first_name + ' ' + props.item.last_name }}</span>
              </v-col>
            </v-row>
          </td>
        </template>
        <template slot="item.status" slot-scope="props">
          <td>
            <span :class="statusColor(props.item.status)">
              {{ props.item.status }}
            </span>
          </td>
        </template>
        <template slot="item.run_date" slot-scope="props">
          <td>{{ formatDate(props.item.run_date) }}</td>
        </template>
        <template slot="item.created_at" slot-scope="props">
          <td>{{ formatDate(props.item.created_at) }}</td>
        </template>
        <template slot="item.duration" slot-scope="props">
          <td>{{ formatDuration(props.item.duration) }}</td>
        </template>
        <template slot="item.image_url" slot-scope="props">
          <td>
            <v-btn plain v-on:click="viewImage(props.item.image_url)"> 
              <v-img :src="props.item.image_url" width="50"/>
            </v-btn>
          </td>
        </template>
        <template v-if="!['approved', 'rejected'].includes(props.item.status)" slot="item.actions" slot-scope="props">
          <v-icon
            small
            class="mr-2"
            @click="onAction('approve', props.item.id)"
          >
            mdi-check
          </v-icon>
          <v-icon
            small
            @click="onAction('reject', props.item.id)"
          >
            mdi-delete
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
      <v-dialog
        v-model="openConfirmation"
        max-width="600"
      >
        <v-card>
          <v-card-title class="headline">
            Are you sure you want to {{ action }} this submission?
          </v-card-title>
          
          <v-card-actions>
            <v-row>
              <v-col v-if="action === 'reject'" lg="12" md="12" class="px-12">
                <p class="red--text" v-if="actionErr != ''">
                  {{ actionErr }}
                </p>
                <v-select
                  light
                  color='white'
                  :items="remarks"
                  label="Remark"
                  v-model="rejectRemark"
                ></v-select>
              </v-col>
              <v-col class="px-5">
                <v-btn
                  color="green darken-1"
                  text
                  @click="openConfirmation = false"
                >
                  Cancel
                </v-btn>

                <v-btn
                  color="green darken-1"
                  text
                  @click="onCofirmAction"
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
  import { getSubmissions, approveSub, rejectSub } from '../../../api/user_activity'
  import { DateTime, Duration } from "luxon";

  export default {
    data () {
      return {
        limit: 10,
        page: 1,
        submissions: [],
        headers: [
          {
            text: 'User',
            value: 'user',
            width: 150
          },
          {
            text: 'Bib Number',
            value: 'bib_number',
            width: 5
          },
          {
            text: 'Distance',
            value: 'distance',
            width: 5
          },
          {
            text: 'Pacing',
            value: 'pacing',
            width: 5
          },
          {
            text: 'Duration',
            value: 'duration',
            width: 5
          },
          {
            text: 'Run Date',
            value: 'run_date',
            width: 100
          },
          {
            text: 'Proof',
            value: 'image_url',
            width: 40
          },
          {
            text: 'Status',
            value: 'status',
            width: 40
          },
          {
            text: 'Remark',
            value: 'remark',
            width: 40
          },
          {
            text: 'Date Submitted',
            value: 'created_at',
            width: 100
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
        action: null,
        openConfirmation: false,
        selectedSubId: null,
        filters: ['All', 'Pending', 'Approved', 'Rejected'],
        selectedFilter: null,
        userSearchKey: '',
        rejectRemark: '',
        remarks: ['Invalid Image', 'Unmatched Details', 'Duplicate Submission'],
        actionErr: ''
      }
    },
    methods: {
      async getSubmissions(){
        let { selectedFilter, limit, page, userSearchKey } = this;
        let status = selectedFilter ? selectedFilter.toLowerCase() : '';
        const submissions = await getSubmissions({ limit, page, status, user: userSearchKey })
        if(submissions === null ) return alert('Error getting submissions!')
        this.totalPages = Math.ceil(submissions.total_count / this.limit)
        this.submissions = submissions.data
        this.isLoading = false
      },
      async updatePage(page){
        this.isLoading = true
        this.page = page
        await this.getSubmissions()
      },
      formatDate(date){
        let dt = DateTime.fromISO(date)
        return dt.toLocaleString(DateTime.DATETIME_FULL)
      },
      filter(items, search, filter){
        search = search.toString().toLowerCase()
        return items.filter(row => filter(row["type"], search));
      },
      viewImage(src){
        this.openImg = true
        this.selectedImg = src
      },
      onAction(action, id){
        this.action = action
        this.selectedSubId = id
        this.openConfirmation = true
      },
      async onCofirmAction(){
        let id = this.selectedSubId
        if(id === null) return alert('Submission ID is empty!')
        if(this.action == 'approve'){
          const res = await approveSub(id)
          await this.getSubmissions()
          this.openConfirmation = false
          return alert(res.message)
        }
        if(this.rejectRemark === ''){
          this.actionErr = 'Remark is required.'
          return
        }
        let param = { remark: this.rejectRemark }
        const res = await rejectSub({ id, param })
        await this.getSubmissions()
        this.openConfirmation = false
        return alert(res.message)
      },
      statusColor(status){
        let statClass = '';
        switch(status){
          case 'approved':
            statClass = 'green--text'
            break;

          case 'rejected':
            statClass = 'red--text'
            break;

          default:
            statClass = 'grey--text'
            break;
        }
        return statClass;
      },
      formatDuration(duration){
        return Duration.fromObject({ milliseconds: duration }).toFormat('hh:mm:ss')
      }
    },
    async mounted() {
      await this.getSubmissions()
    }
  }
</script>
