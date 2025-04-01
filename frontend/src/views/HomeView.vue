<template>
  <v-main>
    <v-container fluid>
      <!-- Major Buttons Grid -->
      <v-row>

        <v-col
          v-if="isAdmin"
          cols="12" sm="6" md="3"
          class="d-flex justify-center"
        >
          <v-btn
            class="major-btn add-major-btn"
            height="120"
            min-width="220"
            @click="openAddMajorDialog"
          >
            <v-icon size="48" color="white">mdi-plus</v-icon>
          </v-btn>
        </v-col>


        <v-col
          v-for="major in majors"
          :key="major.majorId"
          cols="12" sm="6" md="3"
          class="d-flex justify-center"
        >
          <v-hover v-slot="{ isHovering, props }">
            <v-btn
              v-bind="props"
              :elevation="isHovering ? 4 : 1"
              :class="['major-btn', { 'is-hovering': isHovering }]"
              variant="outlined"
              height="120"
              min-width="220"
              @click="toCourses(major.majorId)"
            >
              <div class="major-content">
                <div class="major-code extra-bold" :class="{ 'hide': isHovering }">
                  {{ major.majorCode }}
                </div>
                <div class="major-name" :class="{ 'show': isHovering }">
                  {{ major.majorName }}
                </div>
              </div>
            </v-btn>
          </v-hover>
        </v-col>
      </v-row>
    </v-container>

    <!-- Dialog for Add Major -->
    <v-dialog v-model="dialog" max-width="500px">
      <v-card>
        <v-card-title>
          <span class="headline">Add New Major</span>
        </v-card-title>
        <v-card-text>
          <!-- Major Code Field -->
          <v-text-field
            v-model="newMajor.majorCode"
            label="Major Code"
            required
          ></v-text-field>

          <!-- Major Name Field -->
          <v-text-field
            v-model="newMajor.majorName"
            label="Major Name"
            required
          ></v-text-field>
        </v-card-text>
        <v-card-actions>
          <v-btn text @click="closeDialog">Cancel</v-btn>
          <v-btn color="primary" @click="submit">Add Major</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>


  </v-main>
</template>

<script setup lang="ts">
import { type Major } from '@/stores'
import { onMounted, ref, computed } from 'vue'
import router from "@/router";
import axios from '@/plugins/axios.ts'
import { useAuthStore } from '@/stores'

const majors = ref<Major[]>([])


// Access authentication store
const authStore = useAuthStore()

// Computed property to check if the user is an admin
const isAdmin = computed(() => authStore.user.role === 'ADMIN')

const dialog = ref(false) // Dialog visibility
const newMajor = ref({
  majorCode: '',
  majorName: ''
})

async function fetchMajors() {
  try {
    const response = await axios.get('/api/majors')
    majors.value = response.data
  } catch (error) {
    console.error('Get majors failed:', error)
  }
}

function openAddMajorDialog() {
  dialog.value = true
}

function closeDialog() {
  dialog.value = false
}

async function toCourses(majorId: number) {
  try {
    await router.push({ path: '/courses', query: { majorId: majorId } });
  } catch (error) {
    console.error('Get courses failed:', error);
  }
}

const backendUrl = "/api/majors/add";

async function submit() {
  try {
    // Basic validation for form fields
    if (!newMajor.value.majorCode || !newMajor.value.majorName) {
      console.error("Major Code and Major Name are required.");
      return;
    }

    const response = await axios.post(backendUrl, {
      majorCode: newMajor.value.majorCode,
      majorName: newMajor.value.majorName
    });

    if (response.data.success) {
      console.log("A Major has been added successfully!");
      closeDialog();
      fetchMajors();
    } else {
      console.error("Adding failed:", response.data.message);
    }
  } catch (error) {
    console.error("Error Adding Major:", error);
  }
}


onMounted(() => { fetchMajors() })
</script>

<style scoped>
.major-btn {
  position: relative;
  font-weight: 900;
  text-transform: uppercase;
  border-radius: 50px;
  font-size: 1.5rem;
  letter-spacing: 1px;
  transition: all 0.3s ease;
  overflow: hidden;
  border-width: 4px !important;
  margin: 12px;
  border-color: currentColor !important;
}

.major-btn:hover {
  transform: scale(1.05);
}

.major-content {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 16px;
}

.major-code, .major-name {
  position: absolute;
  width: 100%;
  text-align: center;
  transition: all 0.3s ease;
  line-height: 1.2;
}

.major-code {
  opacity: 1;
  transform: translateY(0);
}

.major-name {
  opacity: 0;
  transform: translateY(20px);
  font-size: 1.2rem;
  font-weight: bold;
  white-space: normal;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  width: fit-content;
}

.major-code.hide {
  opacity: 0;
  transform: translateY(-20px);
}

.major-name.show {
  opacity: 1;
  transform: translateY(0);
}

/* Responsive adjustments */
@media (max-width: 600px) {
  .major-btn {
    height: 80px;
    min-width: 160px;
    font-size: 1rem;
  }
}

.extra-bold {
  text-shadow: 0px 1px, 1px 0px, 1px 1px;
}

.add-major-btn {
  background-color: green !important;
  color: white !important;
  border: none !important;
  font-size: 2rem;
  font-weight: bold;
  border-radius: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.3s ease;
}

.add-major-btn:hover {
  transform: scale(1.1);
}

</style>
