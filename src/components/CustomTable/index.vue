<template>
  <div class="mb-5 mb-md-0">
    <v-row class="pb-7 mt-0 pt-0 px-3 align-center">
      <v-flex lg6>
        <v-text-field
          v-model="search"
          append-icon="mdi-magnify"
          label="Search"
          single-line
          hide-details
          dark
          class="pt-0 mt-0"
        ></v-text-field>
      </v-flex>
     
      <!-- <v-spacer class="d-none d-sm-block d-print-block" />
      <v-spacer class="d-none d-xs-block d-print-block" /> -->
      <v-flex md6 class="d-flex justify-end">
        <v-btn elevation="0" tile large class="bg-orange poppins-regular text-white text-capitalize mt-5 mt-sm-0">
        Create New Event
      </v-btn>
      </v-flex>
      
    </v-row>
    <v-data-table
      dark
      :search="search"
      :headers="headers"
      :items="data"
      :page.sync="page"
      :items-per-page="itemsPerPage"
      hide-default-footer
      class="elevation-1"
      @page-count="pageCount = $event"
    >
    <template v-slot:[`item.actions`]="{  }">
        <v-btn
          small
          class="text-capitalize white--text px-5"
          @click="dialog = true"
          color="#00AEEF"
        >
          View
        </v-btn>
      </template>
    </v-data-table>
    <div class="text-center pt-2">
      <v-pagination
        dark
        circle
        v-model="page"
        :length="pageCount"
        :total-visible="7"
      ></v-pagination>
    </div>
  </div>
</template>

<script>
  export default {
    props: ['data', 'title', 'search', 'headers', 'modal', 'tableHeight', 'tableStyle', 'toolbar', 'showButton'],
    data: () => ({
      dialog: false,
      scrollable: false,
      page: 1,
      pageCount: 0,
      itemsPerPage: 10,
    }),
  }
</script>

<style>
  .theme--dark.v-data-table, .theme--dark.v-pagination .v-pagination__navigation{
    background-color: #0C0F33 !important;
  }
</style>