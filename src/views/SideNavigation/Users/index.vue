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
        <v-col md="4">
          <v-text-field
            v-model="userSearchKey"
            append-icon="mdi-magnify"
            v-on:input="getUsers"
            label="Search (Name, Bib Number)"
            single-line
            hide-details
          ></v-text-field>
        </v-col>
        <v-col md="4" lg="4">
          <v-select
            light
            color='white'
            class="filter-status-select"
            :items="filterByStatus"
            label="Filter By Active"
            v-model="selectedStatus"
            v-on:input="getUsers"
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
        <template slot="item.status" slot-scope="props">
          <td>
            {{ props.item.active ? 'Active' : 'Inactive' }}
          </td>
        </template>
        <template slot="item.login" slot-scope="props">
          <td>{{ loginMethod(props.item) }}</td>
        </template>
        <template slot="item.created_at" slot-scope="props">
          <td>{{ formatDate(props.item.created_at) }}</td>
        </template>
        <template slot="item.address" slot-scope="props">
          <td>{{ `${props.item.address_line}, ${props.item.city}, ${props.item.province}` }}</td>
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
  import { getUsers } from '../../../api/user'
  import { DateTime } from "luxon";

  export default {
    data () {
      return {
        limit: 10,
        page: 1,
        users: [],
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
            text: 'Email',
            value: 'email',
            width: 5
          },
          {
            text: 'Status',
            value: 'status',
            width: 5
          },
          {
            text: 'Login Type',
            value: 'login',
            width: 5
          },
          {
            text: 'Address',
            value: 'address',
            width: 5
          },
          {
            text: 'Contact No.',
            value: 'mobile_number',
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
            text: 'Users',
            disabled: false,
            href: 'users',
          }
        ],
        filterByStatus: ['All', 'Active', 'Inactive'],
        selectedStatus: null,
        userSearchKey: ''
      }
    },
    methods: {
      async getUsers(){
        let { limit, page, selectedStatus, userSearchKey } = this;
        let active =  selectedStatus === null || selectedStatus === 'All' ? null : (selectedStatus === 'Active' ? 1 : 0 )
        const users = await getUsers({ limit, page, active, user: userSearchKey })
        if(users == null) return alert('Error getting users!')
        this.users = users.data
        this.totalPages = Math.ceil(users.user_total / limit)
        this.isLoading = false
      },
      async updatePage(page){  
        this.isLoading = true
        this.page = page
        await this.getUsers()
      },
      formatDate(date){
        let dt = DateTime.fromISO(date)
        return dt.toLocaleString(DateTime.DATETIME_FULL)
      },
      viewImage(src){
        this.openImg = true
        this.selectedImg = src
      },
      viewRunHistory(id){
        this.$router.push({ name: 'RunHistory', params:{ id }});
      },
      loginMethod(user){
        if(user.is_fb_login) return 'Facebook'
        if(user.is_apple_id_login) return 'Apple'
        return 'Runm8'
      }
    },
    async mounted(){
      await this.getUsers()
    }
  }
</script>
