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
  <v-main>
    <v-container fluid>

      <v-row>
        <!-- Add Course Button (Visible only for Admins) -->
        <v-col
          v-if="isAdmin"
          cols="12" sm="6" md="3"
          class="d-flex justify-center"
        >
          <v-btn
            class="add-course-btn"
            @click="openAddCourseDialog"
          >
            + Add Course
          </v-btn>
        </v-col>
      </v-row>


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

                <v-btn
                  v-if="isAdmin"
                  icon
                  class="ml-auto"
                  color="green"
                @click="() => openEditCourseDialog(course)"
                >
                  <v-icon color="white">mdi-pencil</v-icon>
                </v-btn>

                <v-btn
                  v-if="isAdmin"
                  class="mx-1"
                  color="red"
                  icon
                  @click.stop="openDeleteDialog(course)"
                >
                  <v-icon color="white">mdi-delete</v-icon> <!-- White icon with red background -->
                </v-btn>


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

    <v-dialog v-model="dialog" max-width="500px">
      <v-card>
        <v-card-title>
          <span class="headline">Add New Course</span>
        </v-card-title>
        <v-card-text>
          <!-- Course Code Field -->
          <v-text-field
            v-model="newCourse.courseCode"
            label="Course Code"
            required
          ></v-text-field>

          <!-- Course Name Field -->
          <v-text-field
            v-model="newCourse.courseName"
            label="Course Name"
            required
          ></v-text-field>

          <!-- Course Description Field -->
          <v-text-field
            v-model="newCourse.description"
            label="Course Description"
          ></v-text-field>

          <!-- Pre-requisites Field -->
          <v-text-field
            v-model="newCourse.prerequisites"
            label="Pre-requisites (Optional)"
          ></v-text-field>

          <!-- Co-requisites Field -->
          <v-text-field
            v-model="newCourse.corequisites"
            label="Co-requisites (Optional)"
          ></v-text-field>
        </v-card-text>
        <v-card-actions>
          <v-btn text @click="closeDialog">Cancel</v-btn>
          <v-btn color="primary" @click="submit">Add Course</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-dialog v-model="editDialog" max-width="500px">
      <v-card>
        <v-card-title>
          <span class="headline">Edit Course</span>
        </v-card-title>
        <v-card-text>
          <v-text-field
            v-model="editCourse.courseCode"
            label="Course Code"
            required
          ></v-text-field>

          <v-text-field
            v-model="editCourse.courseName"
            label="Course Name"
            required
          ></v-text-field>

          <v-text-field
            v-model="editCourse.description"
            label="Course Description"
          ></v-text-field>

          <v-text-field
            v-model="editCourse.prerequisites"
            label="Pre-requisites (Optional)"
          ></v-text-field>

          <v-text-field
            v-model="editCourse.corequisites"
            label="Co-requisites (Optional)"
          ></v-text-field>
        </v-card-text>
        <v-card-actions>
          <v-btn text @click="closeEditDialog">Cancel</v-btn>
          <v-btn color="primary" @click="submitEdit">Save Changes</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-dialog v-model="deleteDialog" max-width="500px">
      <v-card>
        <v-card-title>
          <span class="headline">Delete Course</span>
        </v-card-title>
        <v-card-text>
          <p>Are you sure you want to delete the course: <strong>{{ courseToDelete?.courseName }}</strong>?</p>
        </v-card-text>
        <v-card-actions>
          <v-btn text @click="closeDeleteDialog">Cancel</v-btn>
          <v-btn color="red" @click="deleteCourse">Delete</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>


  </v-main>
</template>

<script setup lang="ts">
import {type Course} from '@/stores'
import {onMounted, ref, computed} from 'vue'
import {useRoute} from "vue-router";
import { useAuthStore } from '@/stores'
import axios from '@/plugins/axios.ts'
import router from "@/router";


const courses = ref<Course[]>([])


const route = useRoute();

// Extracting majorId from query
const majorId = ref<number>(parseInt(route.query.majorId as string));

const newCourse = ref({
  majorId: majorId.value,
  courseCode: '',
  courseName: '',
  description: '',
  prerequisites: '',
  corequisites: ''
})
const dialog = ref(false)

const authStore = useAuthStore()

const isAdmin = computed(() => authStore.user.role === 'ADMIN')

function openAddCourseDialog() {
  dialog.value = true
}
function closeDialog() {
  dialog.value = false
}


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


const backendUrl = '/api/courses/add'

async function submit() {
  try {

    if (!newCourse.value.courseCode || !newCourse.value.courseName) {
      console.error('Course Code and Course Name are required.')
      return
    }

    const response = await axios.post(backendUrl, {
      majorId: majorId.value,
      courseCode: newCourse.value.courseCode,
      courseName: newCourse.value.courseName,
      description: newCourse.value.description,
      prerequisites: newCourse.value.prerequisites ||'',
      corequisites: newCourse.value.corequisites ||''
    })

    if (response.data.success) {
      console.log('A Course has been added successfully!')
      closeDialog()
      fetchCourses()
    } else {
      console.error('Adding failed:', response.data.message)
    }
  } catch (error) {
    console.error('Error Adding Course:', error)
  }
}


const editDialog = ref(false);
const editCourse = ref({
  courseId: 0,
  majorId: majorId.value,
  courseCode: '',
  courseName: '',
  description: '',
  prerequisites: '',
  corequisites: ''
});

function openEditCourseDialog(course: Course) {

  editCourse.value = {
    courseId: course.courseId,
    majorId: majorId.value,
    courseCode: course.courseCode || '',
    courseName: course.courseName ||'',
    description: course.description || '',
    prerequisites: course.prerequisites || '',
    corequisites: course.corequisites || ''
  };
  editDialog.value = true;
}

function closeEditDialog() {
  editDialog.value = false;
}

async function submitEdit() {
  try {
    if (!editCourse.value.courseCode || !editCourse.value.courseName) {
      console.error('Course Code and Course Name are required.');
      return;
    }

    const response = await axios.post('/api/courses/editCourse', {
      courseId: editCourse.value.courseId,
      majorId: editCourse.value.majorId,
      courseCode: editCourse.value.courseCode,
      courseName: editCourse.value.courseName,
      description: editCourse.value.description,
      prerequisites: editCourse.value.prerequisites || '',
      corequisites: editCourse.value.corequisites || ''
    });

    if (response.data.success) {
      console.log('Course has been edited successfully!');
      closeEditDialog();
      fetchCourses();
    } else {
      console.error('Edit failed:', response.data.message);
    }
  } catch (error) {
    console.error('Error Editing Course:', error);
  }
}

const deleteDialog = ref(false);
const courseToDelete = ref<Course | null>(null);

function openDeleteDialog(course: Course) {
  courseToDelete.value = course;
  deleteDialog.value = true;
}

function closeDeleteDialog() {
  deleteDialog.value = false;
  courseToDelete.value = null;
}

async function deleteCourse() {

  if (!courseToDelete.value) return;

  try {
    const response = await axios.post('/api/courses/delete', {
      courseId: courseToDelete.value.courseId
    });

    if (response.data.success) {
      console.log('Course successfully deleted');
      fetchCourses();
    } else {
      console.error('Delete failed:', response.data.message);
    }

    closeDeleteDialog();
  } catch (error) {
    console.error('Error deleting course:', error);
    closeDeleteDialog();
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

.add-course-btn {
  background-color: green !important;
  color: white !important;
  font-size: 1.2rem;
  height: 50px;
  width: 220px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px 12px;
  text-transform: uppercase;
  font-weight: bold;
  transition: transform 0.3s ease;
}

.add-course-btn:hover {
  transform: scale(1.05);
}



</style>
