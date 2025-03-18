<template>
  <v-main class="bg-white">
    <v-container fluid>
      <!-- Major Buttons Grid -->
      <v-row>
        <v-col
          v-for="major in majors"
          :key="major.major_id"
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
              @click="toCourses(major.major_id)"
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
  </v-main>
</template>

<script setup lang="ts">
import { type Major } from '@/stores'
import { onMounted, ref } from 'vue'
import router from "@/router";
import axios from '@/plugins/axios.ts'

const majors = ref<Major[]>([])

async function fetchMajors() {
  try {
    const response = await axios.get('/api/majors')
    majors.value = response.data
  } catch (error) {
    console.error('Get majors failed:', error)
  }
}

async function toCourses(major_id: number) {
  try {
    await router.push({ path: '/courses', query: { major_id: major_id } });
  } catch (error) {
    console.error('Get courses failed:', error);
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
</style>
