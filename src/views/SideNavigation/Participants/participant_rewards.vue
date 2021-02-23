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
          {{ userPackage }}
          <v-spacer></v-spacer>
        </v-card-title>
        <v-data-table
          :items="rewards"
          :headers="headers"
          :items-per-page="limit"
          item-key="event_registration_id"
          :loading="isLoading"
          :page="page"
          hide-default-footer
          class="elevation-1"
        >
          <template slot="item.name" slot-scope="props">
            <td>
              {{ props.item.name.toUpperCase() }}
            </td>
          </template>
          <template slot="item.src" slot-scope="props">
            <td>
              <v-btn v-if="props.item.src" plain v-on:click="viewImage(props.item.src)"> 
                <v-img v-if="props.item.src" :src="props.item.src" width="50"/>
              </v-btn>
            </td>
          </template>
          <template slot="item.attributes" slot-scope="props">
            <td>
              {{ displayAttr(props.item.attributes) }}
            </td>
          </template>
        </v-data-table>
      </v-card>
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
  import { getParticipantRewards } from '../../../api/participant'

  export default {
    data () {
      return {
        limit: 10,
        page: 1,
        rewards: [],
        headers: [
          {
            text: 'Name',
            value: 'name',
            width: 5
          },
          {
            text: 'Image',
            value: 'src',
            width: 5
          },
          {
            text: 'Attributes',
            value: 'attributes',
            width: 5
          }
        ],
        isLoading: true,
        openImg: false,
        selectedImg: null,
        items: [
          {
            text: '',
            disabled: true,
          },
          {
            text: 'Participants',
            disabled: true,
          }
        ],
        registrationId: null,
        participant: null,
        userPackage: null
      }
    },
    methods: {
      viewImage(src){
        this.openImg = true
        this.selectedImg = src
      },
      async getParticipantRewards(){
        this.isLoading = true
        let { registrationId } = this;
        const rewards = await getParticipantRewards(registrationId);
        if(rewards === null) return alert(`There's a problem loading participants rewards.`)
        this.rewards = rewards.data
        this.isLoading = false
      },
      displayAttr(attrs){
        if(!attrs) return ''
        let attr = JSON.parse(attrs);
        return Object.values(attr).join('-').toUpperCase()
      }
    },
    async mounted(){
      let { participant } = this.$route.params
      if(!participant) return this.$router.back()

      let { event_registration_id, first_name,
        last_name, package_name, package_fee } = participant
      this.registrationId = event_registration_id
      this.items[0].text = first_name + ' ' + last_name
      this.userPackage = package_name + ' P' + package_fee
      await this.getParticipantRewards();
    }
  }
</script>
