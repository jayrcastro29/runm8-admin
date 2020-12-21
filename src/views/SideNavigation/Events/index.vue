<template>
	<v-main class='px-md-5 px-5 py-md-5 text-white'>
    <p class="py-5 py-md-0 poppins-bold fs-20">Events</p>
    <CustomTable 
      :headers=leaveSummaryHeaders
      :data=leaveSummary
      toolbarStyle='ma-5'
      tableStyle='my-leave'
    />
  </v-main>
</template>

<script>
  import CustomTable from '../../../components/CustomTable/index.vue';
  export default {
    components: {
      CustomTable
    },
     data: () => ({
      dialog: false,
      leaveSummaryHeaders: [
        { text: 'Event Title', align: 'start', sortable: false, value: 'eventTitle' },
        { text: 'Categories', value: 'categories', sortable: false },
        { text: 'Reg. Start Date', value: 'regStartDate', sortable: false },
        { text: 'Reg. End Date', value: 'regEndDate', sortable: false },
        { text: 'Status', value: 'status', sortable: false },
        { text: 'Actions', value: 'actions', sortable: false }
      ],
      leaveSummary: [],
    }),
    created () {
      this.initialize()
    },
    methods: {
      initialize () {
        this.leaveSummary = [
          {
            eventTitle: 'A',
            categories: 15,
            regStartDate: 6,
            regEndDate: 9,
            status: 'pending',
          },
          {
            eventTitle: 'B',
            categories: 15,
            regStartDate: 5,
            regEndDate: 10,
            status: 'ongoing',
          },
          {
            eventTitle: 'C',
            categories: 1,
            regStartDate: 1,
            regEndDate: 0
          },{
            eventTitle: 'D',
            categories: 15,
            regStartDate: 6,
            regEndDate: 9
          },
          {
            eventTitle: 'E',
            categories: 15,
            regStartDate: 5,
            regEndDate: 10
          },
          {
            eventTitle: 'F',
            categories: 1,
            regStartDate: 1,
            regEndDate: 0
          },
          {
            eventTitle: 'G',
            categories: 15,
            regStartDate: 6,
            regEndDate: 9
          },
          {
            eventTitle: 'H',
            categories: 15,
            regStartDate: 5,
            regEndDate: 10
          },
          {
            eventTitle: 'I',
            categories: 1,
            regStartDate: 1,
            regEndDate: 0
          },
          {
            eventTitle: 'J',
            categories: 15,
            regStartDate: 6,
            regEndDate: 9
          },
          {
            eventTitle: 'K',
            categories: 15,
            regStartDate: 5,
            regEndDate: 10
          },
          {
            eventTitle: 'L',
            categories: 1,
            regStartDate: 1,
            regEndDate: 0
          },
          {
            eventTitle: 'M',
            categories: 15,
            regStartDate: 6,
            regEndDate: 9
          },
          {
            eventTitle: 'N',
            categories: 15,
            regStartDate: 5,
            regEndDate: 10
          },
          {
            eventTitle: 'O',
            categories: 1,
            regStartDate: 1,
            regEndDate: 0
          },{
            eventTitle: 'P',
            categories: 15,
            regStartDate: 6,
            regEndDate: 9
          },
          {
            eventTitle: 'Q',
            categories: 15,
            regStartDate: 5,
            regEndDate: 10
          },
          {
            eventTitle: 'R',
            categories: 1,
            regStartDate: 1,
            regEndDate: 0
          }
        ],
        this.leaveHistory = [
          {
            typeOfLeave: 'Vacation Leave',
            startDate: 'February 10, 2020',
            endDate: 'February 15, 2020'
          }
        ]
      }
    }
  }
</script>
