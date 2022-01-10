<template>
  <v-main class='px-md-5 px-5 py-md-5 text-white'>
    <div
      class="d-flex justify-space-between mb-6"
      flat
      tile
    >
      <p class="py-5 py-md-0">EVENTS | <span>Create</span></p>
      <div>
        <v-btn
          class="mx-1"
          v-on:click="cancelEventCreation"
        >
          Cancel
        </v-btn>
        <v-btn
          class="mx-1 "
          depressed
          v-on:click="createEvent"
          :class="{'disable-save': !valid}"
        >
          Save
        </v-btn>
      </div>
    </div>
    <v-card
      class="mx-auto"
      max-width="900"
    >
      <p class="py-5 py-md-0">Event Info</p>
      <div
        v-for="i in errors"
        :key="i.toString()"
      >
        <v-alert
          border="top"
          color="red lighten-2"
          dark
        >
          {{ i.message }}
        </v-alert>
      </div>
      <v-form
        v-model="valid"
      >
        <div
          class="d-flex justify-around-between mb-6"
          flat
          tile
        >
          <v-text-field
            v-model="title"
            label="Title*"
            class="mx-3"
            required
            :rules="[v => !!v || 'Title is required']"
            v-on:click="removeErrors"
            >
          </v-text-field>
          <v-textarea
            v-model="description"
            label="Description*"
            class="mx-3"
            required
            :rules="[v => !!v || 'Description is required']"
            v-on:click="removeErrors"
          >
          </v-textarea>

        </div>
        <div
          v-for="n in 4"
          :key="n"
          class="d-flex justify-around-between mb-6"
          flat
          tile
        >
          <v-menu
            v-model="fromDateMenu[n-1]"
            :close-on-content-click="false"
            :nudge-right="40"
            transition="scale-transition"
            offset-y
            max-width="290px"
            min-width="290px"
          >
            <template v-slot:activator="{ on }">
              <v-text-field
                :label="`${dateLabels[n-1]}*`"
                readonly
                class="mx-3"
                required
                :value="fromDateDisp(n-1)"
                :rules="[ !!dates[n-1] || `${dateLabels[n-1]} is required`]"
                v-on="on"
                append-icon="mdi-calendar"
                v-on:click="removeErrors"
              ></v-text-field>
            </template>
            <v-time-picker
              v-model="times[n-1]"
            ></v-time-picker>
            <v-date-picker
              locale="en-in"
              :min="minDate"
              v-model="dates[n-1]"
              no-title
              @input="fromDateMenu[n-1] = false"
            ></v-date-picker>
          </v-menu>
        </div>
        <div
          class="d-flex justify-around-between mb-6 mx-5 my-5"
          flat
          tile
        >
          <v-btn
            :disabled="uploadingImages"
            color="primary"
            class="text-none"
            rounded
            depressed
            :loading="isSelecting"
            @click="selectImage"
          >
            Upload Image
          </v-btn>
          <input
            ref="uploader"
            class="d-none"
            type="file"
            accept="image/*"
            multiple
            @input="onFileChanged"
            :value="fileInputValue"
          >
        </div>
      </v-form>
      <v-row class="mx-5">
        <v-col
          v-for="image in eventImages"
          :key="image.id"
          cols="12"
          sm="2"
        >
          <v-card
            max-width="150"
          >
            <v-img
              lazy-src="https://picsum.photos/id/11/10/6"
              :key="image.id"
              :src="image.src">
            </v-img>
          </v-card>
        </v-col>

      </v-row>
    </v-card>
  </v-main>
</template>

<script>
  import { DateTime } from "luxon";
  import { uploadImages } from '../../../api/image'
  import { createEvent } from '../../../api/event'

  export default {
    data () {
      return {
        isSelecting: false,
        eventImages: [],
        uploadingImages: false,
        fileInputValue: null,
        title: '',
        description: '',
        dateLabels: [
          'Registration Start Date',
          'Registration End Date',
          'Start Date',
          'End Date'
        ],
        fromDateMenu: [false, false, false, false],
        minDate: new Date().toISOString().slice(0,10),
        times: ['00:00:00', '00:00:00', '00:00:00', '00:00:00'],
        dates: [],
        valid: false,
        errors: [],
        imgPos: 0
      }
    },
    methods: {
      formatDate(date){
        let dt = DateTime.fromISO(date)
        return dt.toLocaleString(DateTime.DATETIME_FULL)
      },
      cancelEventCreation(){
        if(confirm('Are you sure you want to cancel?')) this.currentPage = 'show'
      },
      selectImage() {
        this.isSelecting = true
        this.fileInputValue = null
        window.addEventListener('focus', () => {
          this.isSelecting = false
        }, { once: true })

        this.$refs.uploader.click()
      },
      async onFileChanged(e){
        this.errors = []
        this.uploadingImages = true
        this.valid = false

        const files = e.target.files
        if(files.length === 0 ){
          this.uploadingImages = false
          return
        }
        const hasError = this.validateImgSize(files)
        if(hasError){
          alert('An image has exceeded the file size limit of 2mb.')
          this.uploadingImages = false
          return
        }
        const data = await uploadImages({ type: 'event', files: Array.from(files) })
        if(data.error) return alert(data.error)
        this.imgPos++;
        data[0].position = this.imgPos;
        this.eventImages = [...this.eventImages, ...data]
        this.uploadingImages = false
        this.valid = true
      },
      validateImgSize(files){
        let i = 0, hasError = false;
        while(i < files.length){
          if(files[0].size / 1000 >= 2048 ){
            hasError = true;
            i = files.length
          }
          i++
        }
        return hasError
      },
      async createEvent(){
        this.errors = []
        let { title, description, dates, times, eventImages } = this;
        let params = {
          title,
          description,
          reg_start_date: new Date(`${dates[0]}T${times[0]}`),
          reg_end_date: new Date(`${dates[1]}T${times[1]}`),
          start_date: new Date(`${dates[2]}T${times[2]}`),
          end_date: new Date(`${dates[3]}T${times[3]}`),
          images: eventImages
        }
        const res = await createEvent(params);
        if(res.error){
          this.errors = Array.isArray(res.error) ? [...this.errors, ...res.error] : [res.error]
          return
        }
        this.$router.push({ name: 'Events' });
      },
      fromDateDisp(index){
        let date = this.dates[index]
        let time = this.times[index]
        if(!date || !time) return
        return this.formatDate(new Date(`${date}T${time}`).toISOString())
      },
      removeErrors(){
        this.errors = []
      }
    }
  }
</script>

<style scoped>
.disable-save{
  background: grey !important;
  pointer-events: none
}
</style>