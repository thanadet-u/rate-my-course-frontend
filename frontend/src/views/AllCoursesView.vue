<template>
  <v-main>
    <v-container fluid>
      <v-row>
        <!-- Main Content Area -->
        <v-col cols="12" md="9">
          <!-- Course List -->
          <div class="course-list">
            <v-card
              v-for="course in courses"
              :key="course.courseId"
              class="mb-4 rounded-lg"
              elevation="1"
              @click="toReviews(course.courseId)"
            >
              <v-card-text class="d-flex align-center pa-4">
                <!-- Course Rating Square -->
                <div class="rating-square mr-4">
                  <div
                    class="rating-box bg-light-green-accent-3 d-flex align-center justify-center"
                  >
                    <span class="text-h3 font-weight-bold">{{ course.numReviews === 0 ? 0 : (course.totalRatings / course.numReviews).toFixed(1) }}</span>
                  </div>
                  <div class="text-caption text-center mt-1">{{ course.numReviews }} ratings</div>
                </div>

                <!-- Course Information -->
                <div>
                  <div class="text-h5 font-weight-bold">{{ course.courseCode }} {{ course.courseName }}</div>
                </div>
              </v-card-text>
            </v-card>

          </div>
        </v-col>

        <!-- Advertisement Sidebar -->
        <v-col cols="12" md="3">
          <v-card height="600" class="bg-grey-lighten-3 d-flex align-center justify-center">
            <div class="text-h4 font-weight-bold">AD</div>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </v-main>
</template>

<script setup lang="ts">
import { type Course } from '@/stores'
import { onMounted, ref } from 'vue'
import axios from '@/plugins/axios.ts'
import router from "@/router"

const courses = ref<Course[]>([])

async function toReviews(courseId: number) {
  try {
    await router.push({ path: '/reviewsPage', query: { courseId: courseId } })
  } catch (error) {
    console.error('Get courses failed:', error)
  }
}

async function fetchAllCourses() {
  try {
    const response = await axios.get('/api/courses/getAllCourses')
    courses.value = response.data
  } catch (error) {
    console.error('Get courses failed:', error)
  }
}

onMounted(() => {
  fetchAllCourses()
})
</script>

<style scoped>
.rating-square {
  width: 80px;
}

.rating-box {
  width: 80px;
  height: 80px;
  border-radius: 8px;
}

/* Responsive adjustments */
@media (max-width: 600px) {
  .rating-box {
    width: 60px;
    height: 60px;
  }

  .rating-square {
    width: 60px;
  }
}

</style>
