<template>
  <v-container fluid>
    <v-row>
      <!-- Left Panel: Course Info -->
      <v-col cols="3">
        <div class="text-h4 font-weight-bold">{{ averageRating }}/5</div>
        <div class="text-h5 font-weight-bold">{{ curCourse.courseId }}</div>
        <div class="text-subtitle-1">{{ curCourse.courseName}}</div>

        <!-- Bar Chart -->
        <v-sheet class="mt-4">
          <apexchart type="bar" :options="chartOptions" :series="chartSeries"></apexchart>
        </v-sheet>
      </v-col>

      <!-- Center Panel: Description & Reviews -->
      <v-col cols="6">
        <!-- Description Box -->
        <v-card class="mb-4" elevation="2">
          <v-card-title class="font-weight-bold">Description</v-card-title>
          <v-card-text>{{ curCourse.description }}</v-card-text>
        </v-card>

        <!-- Review Button -->
        <v-btn color="blue" class="mb-4" size="large" block>+ Review</v-btn>

        <!-- Reviews List -->
        <v-card
          v-for="review in reviews"
          :key="review.courseId"
          class="mb-2"
          elevation="1"
        >
          <v-card-text>
            <div class="font-weight-bold">
              {{ review.user.displayName }} - {{ review.rating }}
              <span v-if="review.grade">({{ review.grade }})</span>
            </div>
            <p>{{ review.comment }}</p>
            <v-row align="center">
              <v-btn class="vote-btn">+</v-btn>
              <v-btn class="vote-btn">-</v-btn>
              <div class="font-weight-bold">
                {{ review.workload }} - {{ review.contentComplexity }} - {{review.teachingClarity}}
              </div>
              <v-spacer></v-spacer>
              <span class="text-caption">{{ review.date }}</span>
              <v-menu>
                <template v-slot:activator="{ props }">
                  <v-btn icon v-bind="props">
                    <v-icon>mdi-dots-vertical</v-icon>
                  </v-btn>
                </template>
                <v-list>
                  <v-list-item>
                    <v-btn variant="outlined" color="red" @click="deleteReview(review.reviewId)">
                      Delete
                    </v-btn>
                  </v-list-item>
                </v-list>
              </v-menu>
            </v-row>
          </v-card-text>
        </v-card>
      </v-col>

      <!-- Advertisement Sidebar -->
      <v-col cols="12" md="3">
        <v-card height="600" class="bg-grey-lighten-3 d-flex align-center justify-center">
          <div class="text-h4 font-weight-bold">AD</div>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import {computed, onMounted, ref} from 'vue'
import axios from '@/plugins/axios.ts'
import { useRoute } from 'vue-router'
import type {Course, Review} from '@/stores'

const reviews = ref<Review[]>([])
const curCourse = ref<Course>({
  courseId: 0,
  courseCode: null,
  courseName: null,
  totalRatings: 0,
  numReviews: 0,
  prerequisites: null,
  corequisites: null,
  description: "-",
  difficulty: 0,
})

async function fetchReviews() {
  try {
    const response = await axios.get('/api/review', {
      params: { courseId: useRoute().query.courseId },
    })

    reviews.value = response.data
    console.log(reviews)
  } catch (error) {
    console.error('Get reviews failed:', error)
  }
}

async function fetchCourse(){
  try {
    const response = await axios.get('/api/courses/getCourse', {
      params: { courseId: useRoute().query.courseId },
    })

    curCourse.value = response.data
    console.log(reviews)
  } catch (error) {
    console.error('Get reviews failed:', error)
  }

}

// Delete review function
const deleteReview = (index: number) => {
  reviews.value.splice(index, 1)
}

// Bar chart data
const chartOptions = ref({
  chart: { type: 'bar' },
  xaxis: { categories: ['Workload', 'Complexity', 'Teaching'] },
})

const chartSeries = ref([{ data: [2, 5, 8] }])

// Computed property to calculate the average rating
const averageRating = computed(() => {
  if (reviews.value.length === 0) return 0
  const total = reviews.value.reduce((sum, review) => sum + review.rating, 0)
  return total / reviews.value.length
})

onMounted(() => {
  fetchReviews();
  fetchCourse();
});
</script>

<style scoped>
.vote-btn {
  box-shadow: none;
  font-size: 12px;
  padding: 4px 8px;
  margin-top: 16px;
}
.vote-btn:hover {
  background-color: #333; /* Darker background color on hover */
  color: #fff; /* Optional: Change text color to white for better contrast */
}
</style>
