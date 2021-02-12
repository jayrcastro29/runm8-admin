<template>
	<v-main class='px-md-5 px-5 py-md-5 text-white'>
    <v-card>
      <v-row align="center" justify="space-between">
        <v-col lg="10" md="10">
          <v-breadcrumbs :items="items">
            <template v-slot:divider>
              <v-icon>mdi-chevron-right</v-icon>
            </template>
          </v-breadcrumbs>
        </v-col>
        <v-col lg="1" md="1">
          <v-icon
            x-large
            @click="createEvent()"
          >
            mdi-shape-rectangle-plus
          </v-icon>
        </v-col>
      </v-row>
    </v-card>

    <v-container fluid>
      <v-data-table
        :items="events"
        :custom-filter="filter"
        :headers="headers"
        :items-per-page="limit"
        item-key="id"
        :loading="isLoading"
        :page="page"
        hide-default-footer
        disable-sort
        class="elevation-1"
      >
        <template slot="item.active" slot-scope="props">
          <td>{{ props.item.active ? 'Active' : 'Inactive' }}</td>
        </template>
        <template slot="item.start_date" slot-scope="props">
          <td>{{ formatDate(props.item.start_date) }}</td>
        </template>
        <template slot="item.end_date" slot-scope="props">
          <td>{{ formatDate(props.item.end_date) }}</td>
        </template>
        <template slot="item.reg_start_date" slot-scope="props">
          <td>{{ formatDate(props.item.reg_start_date) }}</td>
        </template>
        <template slot="item.reg_end_date" slot-scope="props">
          <td>{{ formatDate(props.item.reg_end_date) }}</td>
        </template>
        <template slot="item.sub_end_date" slot-scope="props">
          <td>{{ formatDate(props.item.sub_end_date) }}</td>
        </template>
        <template slot="item.actions" slot-scope="props">
          <v-icon
            small
            class="mr-2"
            @click="vieEventParticipant(props.item.id)"
          >
            mdi-account-group
          </v-icon>
          <v-icon
            small
            @click="editEvent(props.item)"
          >
            mdi-pencil-outline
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
  </v-main>
</template>

<script>
  import { getEvents } from '../../../api/event'
  import { DateTime } from "luxon";

  export default {
    data () {
      return {
        limit: 10,
        page: 1,
        events: [],
        headers: [
          {
            text: 'Title',
            value: 'title',
            width: 200
          },
          {
            text: 'Reg. Start Date',
            value: 'reg_start_date',
          },
          {
            text: 'Reg. End Date',
            value: 'reg_end_date',
          },
          {
            text: 'Start Date',
            value: 'start_date',
          },
          {
            text: 'End_date',
            value: 'end_date',
          },
          {
            text: 'Submission End Date',
            value: 'sub_end_date',
          },
          {
            text: 'Status',
            value: 'active',
          },
          {
            text: 'Actions',
            value: 'actions'
          },
        ],
        isLoading: true,
        totalPages: 0,
        items: [
          {
            text: 'Events',
            disabled: false,
            href: 'events',
          }
        ],
      }
    },
    methods: {
      async getEvents(){
        let { limit, page } = this;
        const events = await getEvents({ limit, page })
        if(events === null ) return alert('Error getting events!')
        this.totalPages = Math.ceil(events.total_count / limit)
        this.events = events.data
        this.isLoading = false
      },
      async updatePage(page){
        this.isLoading = true
        this.page = page
        await this.getEvents()
      },
      formatDate(date){
        let dt = DateTime.fromISO(date)
        return dt.toLocaleString(DateTime.DATETIME_FULL)
      },
      filter(items, search, filter){
        search = search.toString().toLowerCase()
        return items.filter(row => filter(row["type"], search));
      },
      vieEventParticipant(id){
        this.$router.push({ name: 'Participants', params:{ id }});
      },
      createEvent(){
        this.$router.push({ name: 'CreateEvent' });
      },
      editEvent(event){
        console.log(event)
        this.$router.push({ name: 'EditEvent', params: { event }});
      }
    },
    async mounted() {
      await this.getEvents()
    }
  }
</script>
