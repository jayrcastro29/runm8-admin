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
        <v-col md="4" lg="4">
          <v-select
            light
            color='white'
            class="filter-status-select"
            :items="filters"
            label="Filter By Status"
            v-model="selectedFilter"
            v-on:input="getEventParticipants"
          ></v-select>
        </v-col>
      </v-row>
    </v-card>
     <v-container fluid>
      <v-data-table
        :items="participants"
        :headers="headers"
        :items-per-page="limit"
        item-key="event_registration_id"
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
        <template slot="item.status" slot-scope="props">
          <td>
            {{ props.item.is_rejected ? 'Rejected' : props.item.is_registered ? 'Registered' : 'Pending' }}
          </td>
        </template>
        <template slot="item.image_url" slot-scope="props">
        <td>
          <v-btn v-if="props.item.image_url" plain v-on:click="viewImage(props.item.image_url)"> 
            <v-img v-if="props.item.image_url" :src="props.item.image_url" width="50"/>
          </v-btn>
        </td>
      </template>
        <template slot="item.created_at" slot-scope="props">
          <td>{{ formatDate(props.item.created_at) }}</td>
        </template>
        <template slot="item.actions" slot-scope="props">
            <v-icon
              small
              v-if="!props.item.is_registered && !props.item.is_rejected && props.item.image_url "
              @click="onAction('approve', props.item.registration_number)"
            >
              mdi-check
            </v-icon>
            <v-icon
              small
              v-if="!props.item.is_registered && !props.item.is_rejected && props.item.image_url "
              @click="onAction('reject', props.item.registration_number)"
            >
              mdi-delete
            </v-icon>
          <v-icon
            small
            @click="viewRewards(props.item)"
          >
            mdi-medal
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
            Are you sure you want to {{ action }} user's registration?
          </v-card-title>

          <v-card-actions>
            <v-spacer></v-spacer>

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
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-row>
    
  </v-main>
</template>

<script>
  import { getEventParticipants, activeRegistration,
    rejectPayment } from '../../../api/participant'
  import { getEventDetails } from '../../../api/event'
  import { DateTime } from "luxon";

  export default {
    data () {
      return {
        limit: 10,
        page: 1,
        participants: [],
        eventId: '',
        eventTitle: '',
        headers: [
          {
            text: 'Name',
            value: 'user',
            width: 150
          },
          {
            text: 'Bib Number',
            value: 'bib_number',
            width: 5
          },
          {
            text: 'Registration Code',
            value: 'registration_number',
            width: 5
          },
          {
            text: 'Package',
            value: 'package_name',
            width: 5
          },
          {
            text: 'Package Fee',
            value: 'package_fee',
            width: 5
          },
          {
            text: 'Status',
            value: 'status',
            width: 5
          },
          {
            text: 'Proof',
            value: 'image_url',
            width: 5
          },
          {
            text: 'Date Registered',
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
        items: [
          {
            text: '',
            disabled: false,
            href: '/events',
            exact: true
          },
          {
            text: 'Participants',
            disabled: false,
            href: 'participants'
          }
        ],
        openConfirmation: false,
        action: null,
        selectedCode: '',
        filters: ['All', 'Pending', 'Registered', 'Rejected'],
        selectedFilter: ''
      }
    },
    methods: {
      async getEventDetails(){
        const event = await getEventDetails(this.eventId);
        if(event == null) return alert('Error getting event!')
        this.eventDetails = event.data
        this.items[0].text = event.data.title;
      },
      async getEventParticipants(){
        let { limit, page, eventId, selectedFilter } = this;
        let status = selectedFilter ? selectedFilter.toLowerCase() : '';
        const participants = await getEventParticipants({ id: eventId, limit, page, status })
        if(participants == null) return alert('Error getting participants!')
        this.participants = participants.data
        this.totalPages = Math.ceil(participants.total_count / limit)
        this.isLoading = false
      },
      async updatePage(page){  
        this.isLoading = true
        this.page = page
        await this.getEventParticipants()
      },
      formatDate(date){
        let dt = DateTime.fromISO(date)
        return dt.toLocaleString(DateTime.DATETIME_FULL)
      },
      viewImage(src){
        this.openImg = true
        this.selectedImg = src
      },
      onAction(action, code){
        this.action = action
        this.selectedCode = code
        this.openConfirmation = true
      },
      viewRewards(participant){
        this.$router.push({ name: 'ParticipantRewards', params: { participant } });
      },
      async onCofirmAction(){
        let regCode = this.selectedCode
        if(regCode === null) return alert('Registration code is empty!')
        if(this.action == 'approve'){
          const res = await activeRegistration(regCode)
          if(res === null) alert(`A problem occured while activating participant's registration.`)
          await this.getEventParticipants();
          this.openConfirmation = false
          return alert(res.message)
        }
        const res = await rejectPayment(regCode)
        await this.getEventParticipants()
        if(res === null) alert(`A problem occured while invalidating participant's payment proof.`)
        this.openConfirmation = false
        return alert(res.message)
      }
    },
    async mounted(){
      let { id } = this.$route.params
      this.eventId = id;
      await this.getEventParticipants()
      await this.getEventDetails()
    }
  }
</script>
