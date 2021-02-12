<template>
  <v-main class='px-md-5 px-5 py-md-5 text-white'>
    <div
      class="d-flex justify-space-between mb-6"
      flat
      tile
    >
      <p class="py-5 py-md-0">EVENTS | <span>EDIT</span></p>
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
            v-model="event.title"
            label="Title*"
            class="mx-3"
            readonly
            >
          </v-text-field>
          <v-textarea
            v-model="event.description"
            class="mx-3"
            required
            readonly
          >
          </v-textarea>
        </div>
      </v-form>

      <div>
        <v-btn
          color="blue darken-2"
          text
          @click="addCategory"
        >
          Add Category
        </v-btn>
      </div>
    </v-card>
    <v-row justify="center">
      <v-dialog
        v-model="categoryModal"
        max-width="750"
      >
        <v-card>
          <v-card-title class="headline">
            Add Category
          </v-card-title>
          <v-divider>
          </v-divider>
          <div class="my-6">
            <v-row>
              <v-col cols="3">
                <v-btn
                  :disabled="uploadingImages"
                  class="text-none"
                  rounded
                  depressed
                  :loading="isSelecting"
                  @click="selectImage"
                >
                  <v-img :src="categoryImgHolder" width="150" />
                </v-btn>
                <input
                  ref="uploader"
                  class="d-none"
                  type="file"
                  accept="image/*"
                  @input="onFileChanged"
                >
              </v-col>
              <v-col cols="4">
                <v-text-field
                  v-model="distance"
                  label="Distance*"
                  required
                  class="mx-3"
                >
                </v-text-field>
              </v-col>
              <v-col cols="5">
                <v-text-field
                  v-model="description"
                  label="Description*"
                  class="mx-3"
                  required
                >
                </v-text-field>
              </v-col>
            </v-row>
          </div>
          <v-card-actions>
            <v-btn
              color="blue darken-2"
              text
              @click="saveCategory"
            >
              Save
            </v-btn>
             <v-btn
              color="red darken-2"
              text
              @click="cancelAddCategory"
            >
              Cancel
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-row>
  </v-main>
</template>

<script>
  import { uploadImages, deleteImage } from '../../../api/image'
  import { createCategory } from '../../../api/category'

  export default {
    data () {
      return {
        event: {},
        eventId: null,
        categoryModal: false,
        categoryImgHolder: "https://picsum.photos/id/11/10/6",
        errors: [],
        valid: false,
        categories: [],
        distance: null,
        description: null,
        image_id: null,
        isSelecting: false,
        fileInputValue: null
      }
    },
    methods: {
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
        this.valid = false

        const files = e.target.files
        if(files.length === 0 ){
          return
        }
        const hasError = this.validateImgSize(files)
        if(hasError){
          alert('An image has exceeded the file size limit of 2mb.')
          return
        }
        const data = await uploadImages({ type: 'badge', files: Array.from(files) })
        if(data.error) return alert(data.error)
        this.categoryImgHolder = data[0].src
        this.image_id = data[0].id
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
      addCategory(){
        this.categoryModal = true
      },
      async saveCategory(){
        let { distance, image_id, description, eventId } = this;
        let params = { distance, image_id, description }
        const res = await createCategory({ eventId, params });
        if(res.error){
          this.errors = Array.isArray(res.error) ? [...this.errors, ...res.error] : [res.error]
          return
        }
        this.distance = null
        this.description = null
        this.image_id = null
        this.categoryModal = false
        this.errors = []
        this.categories.push(params)
      },
      async cancelAddCategory(){
        let { image_id } = this;
        await deleteImage(image_id);
        this.distance = null
        this.description = null
        this.image_id = null
        this.categoryModal = false
      }
    },
    mounted() {
      let { event } = this.$route.params
      this.event = event;
      this.eventId = event.id
    }
  }
</script>
