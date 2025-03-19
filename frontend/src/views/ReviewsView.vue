<template>
  <v-container fluid>
    <v-row>
      <!-- Left Panel: Course Info -->
      <v-col cols="3">
        <div class="text-h4 font-weight-bold">Score/10</div>
        <div class="text-h5 font-weight-bold">Course Code</div>
        <div class="text-subtitle-1">Course Name</div>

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
          <v-card-text>lorem ipsum blah blah</v-card-text>
        </v-card>

        <!-- Review Button -->
        <v-btn color="blue" class="mb-4" size="large" block>+ Review</v-btn>

        <!-- Reviews List -->
        <v-card v-for="(review, index) in reviews" :key="index" class="mb-2" elevation="1">
          <v-card-text>
            <div class="font-weight-bold">
              {{ review.username }} - {{ review.score }}
              <span v-if="review.grade">({{ review.grade }})</span>
            </div>
            <p>{{ review.comment }}</p>
            <v-row align="center">
              <v-icon class="mr-2">mdi-thumb-up</v-icon>
              <v-icon class="mr-2">mdi-thumb-down</v-icon>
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
                    <v-btn variant="outlined" color="red" @click="deleteReview(index)">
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
import { ref } from "vue";

// Sample review data
const reviews = ref([
  { username: "User1", score: 8, grade: "A", comment: "Great course!", date: "12/03/25" },
  { username: "User2", score: 7, comment: "Good but challenging.", date: "10/02/25" }
]);

// Delete review function
const deleteReview = (index: number) => {
  reviews.value.splice(index, 1);
};

// Bar chart data
const chartOptions = ref({
  chart: { type: "bar" },
  xaxis: { categories: ["Workload", "Complexity", "Teaching"] }
});

const chartSeries = ref([{ data: [2, 5, 8] }]);
</script>

<style scoped>
</style>
