<template>
  <v-container fluid>
    <v-row>
      <!-- Left Panel: Course Info -->
      <v-col cols="3">
        <v-card class="info-card" elevation="2">
          <v-card-text>
            <div class="text-h1 font-weight-bold">
              {{ averageRating }}<span class="small-text">/5</span>
            </div>
            <div class="text-h3 font-weight-bold">{{ curCourse.courseName }}</div>
            <div class="text-h5">{{ curCourse.courseCode }}</div>
          </v-card-text>
        </v-card>
        <!-- Bar Chart -->
        <v-sheet class="mt-4">
          <BarChart
            :averageWorkload="averageWorkload"
            :averageClarity="averageClarity"
            :averageComplexity="averageComplexity"
          />
        </v-sheet>
      </v-col>

      <!-- Center Panel: Description & Reviews -->
      <v-col cols="6">
        <!-- Description Box -->
        <v-card class="mb-4" elevation="2">
          <v-card-title class="font-weight-bold">Description</v-card-title>
          <v-card-text
            >Pre-requisite: {{ displayPrerequisites }} | Co-requisite:
            {{ displayCorequisites }}</v-card-text
          >
          <v-card-text>{{ curCourse.description }}</v-card-text>
        </v-card>

        <!-- Review Button -->
        <v-btn color="#4169E1" class="mb-4" size="large" block @click="handleCreateReview">
          + Review
        </v-btn>

        <!-- Create Review Modal -->
        <v-dialog v-model="createReviewDialog" max-width="500px">
          <v-card class="edit-card" elevation="1">
            <v-card-title class="edit-title d-flex justify-space-between">
              Add Review
              <v-btn variant="text" color="black" @click="createReviewDialog = false">
                <v-icon left>mdi-close</v-icon>
              </v-btn>
            </v-card-title>

            <v-form ref="form">
              <v-card-text>
                <div class="input-label">Comment</div>
                <v-text-field
                  v-model="comment"
                  placeholder="Enter comment"
                  variant="outlined"
                  density="comfortable"
                  class="input-field"
                ></v-text-field>

                <div class="input-label">Rating (1-5)</div>
                <v-select
                  v-model="rating"
                  :items="[1, 2, 3, 4, 5]"
                  placeholder="Select rating"
                  variant="outlined"
                  density="comfortable"
                  class="input-field"
                ></v-select>

                <div class="input-label">Workload (1-5)</div>
                <v-select
                  v-model="workload"
                  :items="[1, 2, 3, 4, 5]"
                  placeholder="Select workload"
                  variant="outlined"
                  density="comfortable"
                  class="input-field"
                ></v-select>

                <div class="input-label">Teaching Clarity (1-5)</div>
                <v-select
                  v-model="teachingClarity"
                  :items="[1, 2, 3, 4, 5]"
                  placeholder="Select teaching clarity"
                  variant="outlined"
                  density="comfortable"
                  class="input-field"
                ></v-select>

                <div class="input-label">Content Complexity (1-5)</div>
                <v-select
                  v-model="contentComplexity"
                  :items="[1, 2, 3, 4, 5]"
                  placeholder="Select content complexity"
                  variant="outlined"
                  density="comfortable"
                  class="input-field"
                ></v-select>

                <div class="input-label">Grade (Optional)</div>
                <v-select
                  v-model="grade"
                  :items="['A', 'B', 'C', 'D', 'F', 'W']"
                  placeholder="Select grade (optional)"
                  variant="outlined"
                  density="comfortable"
                  class="input-field"
                ></v-select>
              </v-card-text>
              <v-card-actions class="dialog-actions">
                <v-btn
                  class="save-btn"
                  variant="outlined"
                  size="large"
                  height="50"
                  color="#4169E1"
                  @click="submitReview"
                >
                  Submit Review
                </v-btn>
              </v-card-actions>
            </v-form>
          </v-card>
        </v-dialog>

        <!-- Reviews List -->
        <v-card v-for="review in reviews" :key="review.courseId" class="mb-2" elevation="1">
          <v-card-text>
            <div class="font-weight-bold">
              {{ review.user.displayName }} | Rating: {{ review.rating }}
              <span v-if="review.grade">({{ review.grade }})</span>
            </div>
            <p class="comment">{{ review.comment }}</p>
            <v-row class="review-footer" align="center">
              {{ review.vote?.totalLikes }}
              <v-btn
                class="vote-btn"
                density="comfortable"
                icon=""
                @click="likeComment(review.reviewId, review.vote.userVote)"
              >
                <v-icon v-if="review.vote?.userVote === 'LIKE'">mdi-thumb-up</v-icon>
                <v-icon v-else>mdi-thumb-up-outline</v-icon>
              </v-btn>
              {{ review.vote?.totalDislikes }}
              <v-btn
                class="vote-btn"
                density="comfortable"
                icon=""
                @click="dislikeComment(review.reviewId, review.vote.userVote)"
              >
                <v-icon v-if="review.vote?.userVote === 'DISLIKE'">mdi-thumb-down</v-icon>
                <v-icon v-else>mdi-thumb-down-outline</v-icon>
              </v-btn>
              <div class="font-weight-bold">
                Workload: {{ review.workload }} | Content Complexity: {{ review.contentComplexity }}
                | Teaching Clarity:
                {{ review.teachingClarity }}
              </div>
              <v-spacer></v-spacer>
              <span class="text-caption">{{ review.date }}</span>
              <v-btn
                v-if="review.user.username === authStore.user.username"
                variant="text"
                color="red"
                icon="mdi-delete"
                @click="deleteReview(review.reviewId)"
              >
              </v-btn>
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
import { computed, onMounted, ref } from 'vue'
import axios from '@/plugins/axios.ts'
import { useRoute } from 'vue-router'
import { type Course, type Review, useAuthStore } from '@/stores'
import BarChart from '@/components/BarChart.vue'
import router from '@/router'

const authStore = useAuthStore()
const reviews = ref<Review[]>([])
const curCourse = ref<Course>({
  courseId: 0,
  courseCode: null,
  courseName: null,
  totalRatings: 0,
  numReviews: 0,
  prerequisites: null,
  corequisites: null,
  description: '-',
  difficulty: 0,
})

const displayPrerequisites = computed(() => curCourse.value.prerequisites ?? '-')
const displayCorequisites = computed(() => curCourse.value.corequisites ?? '-')

const createReviewDialog = ref(false)
const comment = ref('')
const rating = ref<number | null>(null)
const workload = ref<number | null>(null)
const teachingClarity = ref<number | null>(null)
const contentComplexity = ref<number | null>(null)
const grade = ref<string | null>(null)

async function fetchReviews() {
  try {
    const response = await axios.get('/api/review', {
      params: { courseId: useRoute().query.courseId },
    })
    reviews.value = response.data

    for (const review of reviews.value) {
      review.vote = await fetchVote(review.reviewId)
      console.log(review.vote)
    }
    console.log(reviews)
  } catch (error) {
    console.error('Get reviews failed:', error)
  }
}

async function fetchCourse() {
  try {
    const response = await axios.get('/api/courses/getCourse', {
      params: { courseId: useRoute().query.courseId },
    })

    curCourse.value = response.data
  } catch (error) {
    console.error('Get reviews failed:', error)
  }
}

async function fetchVote(reviewId: number) {
  try {
    console.log(authStore.user.userId)
    const response = await axios.get('/api/vote', {
      params: { userId: authStore.user.userId, reviewId: reviewId },
    })

    return response.data
  } catch (error) {
    console.error('Get votes failed:', error)
  }
}

// Delete review function
async function deleteReview(reviewId: number) {
  const username = authStore.user.username
  console.log(reviewId)
  if (reviewId === undefined) {
    console.error('No reviewId was found.')
    return
  }
  console.log('reviewId: ', reviewId)
  try {
    await axios.post('/api/review/delete', {
      reviewId: reviewId,
      username: username,
    })
    window.location.reload()
  } catch (error) {
    console.error('delete reviews failed:', error)
  }
}

function handleCreateReview() {
  if (!authStore.isLoggedIn) {
    router.push({ name: 'login' })
  } else {
    createReviewDialog.value = true
  }
}

async function submitReview() {
  if (!authStore.isLoggedIn) {
    await router.push({ name: 'login' })
    return
  }
  try {
    const response = await axios.post('/api/review/create', {
      courseId: curCourse.value.courseId,
      comment: comment.value,
      rating: rating.value,
      workload: workload.value,
      teachingClarity: teachingClarity.value,
      contentComplexity: contentComplexity.value,
      grade: grade.value,
      username: authStore.user.username,
    })

    if (response.data.success) {
      console.log('Review created successfully!')
      createReviewDialog.value = false
      window.location.reload()
    } else {
      console.error('Review creation failed:', response.data.message)
    }
  } catch (error) {
    console.error('Error creating review:', error)
  }
}

async function likeComment(reviewId: number, userVote: string | null) {
  if (!authStore.isLoggedIn) {
    await router.push({ name: 'login' })
    return
  }

  // Find the review
  const review = reviews.value.find((r) => r.reviewId === reviewId)
  if (!review) return

  if (userVote === 'LIKE') {
    // Remove like
    try {
      await axios.post('/api/vote/delete', {
        userId: authStore.user.userId,
        reviewId: reviewId,
      })

      // Update local state
      review.vote.totalLikes -= 1
      review.vote.userVote = null // Reset user vote
    } catch (error) {
      console.error('Error unliking review:', error)
    }
  } else {
    // Add like
    try {
      const response = await axios.post('/api/vote', {
        userId: authStore.user.userId,
        reviewId: reviewId,
        voteType: 'LIKE',
      })

      if (response.data.success) {
        // Update local state
        if (review.vote.userVote === 'LIKE') {
          review.vote.totalLikes -= 1
          review.vote.userVote = null
        } else {
          if (review.vote.userVote === 'DISLIKE') {
            review.vote.totalDislikes -= 1
          }
          review.vote.totalLikes += 1
          review.vote.userVote = 'LIKE'
        }
      } else {
        console.log(response.data.message)
      }
    } catch (error) {
      console.error('Error liking review:', error)
    }
  }
}

async function dislikeComment(reviewId: number, userVote: string | null) {
  if (!authStore.isLoggedIn) {
    await router.push({ name: 'login' })
    return
  }

  // Find the review
  const review = reviews.value.find((r) => r.reviewId === reviewId)
  if (!review) return

  if (userVote === 'DISLIKE') {
    // Remove dislike
    try {
      await axios.post('/api/vote/delete', {
        userId: authStore.user.userId,
        reviewId: reviewId,
      })

      // Update local state
      review.vote.totalDislikes -= 1
      review.vote.userVote = null // Reset user vote
    } catch (error) {
      console.error('Error removing dislike:', error)
    }
  } else {
    // Add dislike
    try {
      const response = await axios.post('/api/vote', {
        userId: authStore.user.userId,
        reviewId: reviewId,
        voteType: 'DISLIKE',
      })

      if (response.data.success) {
        // Update local state
        if (review.vote.userVote === 'DISLIKE') {
          review.vote.totalDislikes -= 1
          review.vote.userVote = null
        } else {
          if (review.vote.userVote === 'LIKE') {
            review.vote.totalLikes -= 1
          }
          review.vote.totalDislikes += 1
          review.vote.userVote = 'DISLIKE'
        }
      } else {
        console.log(response.data.message)
      }
    } catch (error) {
      console.error('Error disliking review:', error)
    }
  }
}

// Computed property to calculate the average rating
const averageRating = computed(() => {
  if (reviews.value.length === 0) return 0
  const total = reviews.value.reduce((sum, review) => sum + review.rating, 0)
  return (total / reviews.value.length).toFixed(1)
})

// Compute average workload
const averageWorkload = computed(() => {
  if (reviews.value.length === 0) return 0
  const total = reviews.value.reduce((sum, review) => sum + review.workload, 0)
  return total / reviews.value.length
})

// Compute average teaching clarity
const averageClarity = computed(() => {
  if (reviews.value.length === 0) return 0
  const total = reviews.value.reduce((sum, review) => sum + review.teachingClarity, 0)
  return total / reviews.value.length
})

// Compute average content complexity
const averageComplexity = computed(() => {
  if (reviews.value.length === 0) return 0
  const total = reviews.value.reduce((sum, review) => sum + review.contentComplexity, 0)
  return total / reviews.value.length
})

onMounted(() => {
  fetchReviews()
  fetchCourse()
})
</script>

<style scoped>
.info-card {
  padding: 16px;
  margin-bottom: 16px;
}

.small-text {
  font-size: 0.5em;
}

.vote-btn {
  box-shadow: none;
  font-size: 12px;
  margin-left: 5px;
  margin-right: 5px;
}

.vote-btn:hover {
  background-color: #333;
  color: #fff;
}

.comment {
  padding-left: 10px;
  margin: 16px 0;
}

.review-footer {
  padding-left: 14px;
  padding-right: 14px;
}

.dialog-actions {
  display: flex;
  justify-content: center;
}
</style>
