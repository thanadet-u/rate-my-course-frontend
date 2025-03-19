<!--<script setup lang="ts">-->
<!--import { ref, onMounted } from 'vue'-->
<!--import axios from '@/plugins/axios'-->
<!--// import {RouterLink} from "vue-router";-->

<!--// create a reactive variable to store the display name-->
<!--const displayName = ref<string>('')-->

<!--/**-->
<!-- * Function to fetch display name from the server-->
<!-- * @throws {Error} if there is an error fetching the display name-->
<!-- */-->
<!--const fetchDisplayName = async () => {-->
<!--  try {-->
<!--    // Get reqeust to fetch display name from /api/displayName-->
<!--    const response = await axios.get<string>('/api/displayName', {withCredentials: true});-->
<!--    // assign displayName to the response-->
<!--    displayName.value = response.data;-->
<!--  } catch (error) {-->
<!--    console.error('Error fetching display name:', error);-->
<!--  }-->
<!--};-->

<!--onMounted(fetchDisplayName);-->
<!--</script>-->

<!--<template>-->
<!--<main>-->
<!--  <h1>Home</h1>-->
<!--  <p>Welcome {{ displayName }} to the home page</p>-->
<!--</main>-->
<!--  <nav>-->
<!--    <RouterLink to="/">Home</RouterLink>-->
<!--    <RouterLink to="/about">About</RouterLink>-->
<!--    <RouterLink to="/login">Login</RouterLink>-->
<!--  </nav>-->
<!--</template>-->

<!--<style scoped>-->

<!--</style>-->
<template>
  <v-main class="bg-white">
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
                    <span class="text-h3 font-weight-bold">{{ course.numReviews === 0 ? 0 : course.totalRatings / course.numReviews }}</span>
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
import {type Course} from '@/stores'
import {onMounted, ref} from 'vue'
import {useRoute} from "vue-router";
import axios from '@/plugins/axios.ts'
import router from "@/router";

const courses = ref<Course[]>([])


async function fetchCourses() {
  try {
    const response = await axios.get('/api/courses',
      { params: { majorId: useRoute().query.majorId } })

    courses.value = response.data;
  } catch (error) {
    console.error('Get courses failed:', error)
  }
}

async function toReviews(courseId: number) {
  try {
    await router.push({ path: '/reviewsPage', query: { courseId: courseId } });
  } catch (error) {
    console.error('Get courses failed:', error);
  }
}

onMounted(() => { fetchCourses() });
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
