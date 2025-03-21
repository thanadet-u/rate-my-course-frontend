<template>
  <v-app>
    <!-- Navigation Bar -->
    <v-app-bar class="app-bar" app dark flat>
      <div class="nav-container" style="height: 64px;">
        <!-- Logo -->
        <router-link to="/" class="logo">RMC</router-link>

        <!-- Search Section -->
        <div class="search-section">
          <v-btn class="courses-btn" variant="outlined">Courses</v-btn>
          <div class="search-container text-pls">
            <v-menu
              class="text-pls"
              v-model="showResults"
              transition="scale-transition"
              offset-y
              open-on-focus
              max-width="600"
              v-bind:close-on-content-click="false"
            >
              <template #activator="{ props }">
                <v-text-field
                  v-model="searchQuery"
                  class="search-input text-pls"
                  placeholder="Course name"
                  variant="outlined"
                  bg-color="white"
                  density="compact"
                  hide-details
                  v-bind="props"
                  @input="debouncedSearch"
                ></v-text-field>
              </template>
              <v-list v-if="searchResults.length > 0">
                <v-list-item
                  v-for="course in searchResults.slice(0, 4)"
                  :key="course.courseId"
                  class="search-result-item"
                  @mousedown="selectCourse(course.courseId)"
                >
                  <v-list-item-title class="course-code">{{ course.courseCode }}</v-list-item-title>
                  <v-list-item-subtitle class="course-name">{{ course.courseName }}</v-list-item-subtitle>
                </v-list-item>
              </v-list>
            </v-menu>
          </div>
        </div>

        <!-- Navigation Buttons -->
        <div class="nav-buttons">
          <v-btn v-if="authStore.isLoggedIn" class="nav-btn" variant="outlined"
                 @click="logout">
            Log Out
          </v-btn>
          <v-btn v-else class="nav-btn" variant="outlined" to="/login">Log In</v-btn>

          <!-- Button to Open Edit User Modal -->
          <v-btn v-if="authStore.isLoggedIn" class="signup-btn" variant="outlined" @click="editUserDialog = true">
            Edit User
          </v-btn>
          <v-btn v-else class="signup-btn" variant="outlined" to="/signup">Sign Up</v-btn>
        </div>
      </div>
    </v-app-bar>

    <!-- Main Content -->
    <v-main class="main-content">
      <slot />
    </v-main>

    <!-- Edit User Modal -->
    <v-dialog v-model="editUserDialog" max-width="500px">
      <v-card class="edit-card" elevation="1">
        <v-card-title class="edit-title">Edit User</v-card-title>

        <v-form ref="form">
          <v-card-text>
            <div class="input-label">Display Name</div>
            <v-text-field
              v-model="displayName"
              :rules="displayNameRules"
              placeholder="Enter new display name"
              variant="outlined"
              density="comfortable"
              class="input-field"
            >
            </v-text-field>

            <div class="input-label">New Password</div>
            <v-text-field
              v-model="password"
              :rules="passwordRules"
              placeholder="Enter new password"
              variant="outlined"
              density="comfortable"
              type="password"
              class="input-field"
            >
            </v-text-field>

            <div class="input-label">Confirm Password</div>
            <v-text-field
              v-model="confirmPassword"
              :rules="confirmPasswordRules"
              placeholder="Confirm new password"
              variant="outlined"
              density="comfortable"
              type="password"
              class="input-field"
            >
            </v-text-field>
          </v-card-text>

          <v-card-actions class="dialog-actions">
            <v-btn variant="outlined" color="red" @click="editUserDialog = false">Cancel</v-btn>
            <v-btn class="save-btn" block size="large" height="50" @click="submit">
              Save Changes
            </v-btn>
          </v-card-actions>
        </v-form>
      </v-card>
    </v-dialog>

    <!-- Footer -->
    <v-footer class="footer" app absolut>
      <v-container>
        <div class="footer-content">
          <div>
            <div class="footer-title">RateMyClass</div>
          </div>
          <div>
            <div class="footer-title">Contact Us</div>
            <p>Email: support@ratemyclass.edu</p>
            <p>Phone: (123) 456-7890</p>
          </div>
        </div>
      </v-container>
    </v-footer>
  </v-app>
</template>



<script setup lang="ts">
import { ref } from "vue";
import { useAuthStore, type Course } from "@/stores";
import axios from "@/plugins/axios.ts";
import router from "@/router";

const authStore = useAuthStore(); // To check if user is logged in

const editUserDialog = ref(false); // Controls modal visibility
const form = ref();
const displayName = ref("");
const password = ref("");
const confirmPassword = ref("");

const displayNameRules = ref([
  (v: string) => !!v || "Display Name is required",
]);

const passwordRules = ref([
  (v: string) => !!v || "Password is required",
]);

const confirmPasswordRules = ref([
  (v: string) => !!v || "Confirm password is required",
  (v: string) => v === password.value || "Passwords must match",
]);

// Search functionality
const searchQuery = ref("");
const searchResults = ref<Course[]>([]);
const showResults = ref(false);
let searchTimeout: number | null = null;

const backendUrl = "/api/update";

async function submit() {
  const isValid = await form.value?.validate();
  if (!isValid) return;

  try {
    const response = await axios.post(backendUrl, {
      displayName: displayName.value,
      password: password.value,
      confirmPassword: confirmPassword.value,
    });

    if (response.data.success) {
      console.log("User updated successfully!");
      editUserDialog.value = false; // Close modal after saving
    } else {
      console.error("Update failed:", response.data.message);
    }
  } catch (error) {
    console.error("Error updating user:", error);
  }
}

async function logout() {
  try {
    const response = await axios.get("/api/logout");
    if (response.data.success) {
      await router.push({ path: "/login" });
    }
  } catch (error) {
    console.error(error);
  }
}

/**
 * Debounced search function to prevent excessive API calls
 */
function debouncedSearch() {
  if (searchTimeout) {
    clearTimeout(searchTimeout);
  }

  if (searchQuery.value.length < 2) {
    searchResults.value = [];
    return;
  }

  searchTimeout = setTimeout(() => {
    fetchSearchResults();
  }, 300) as unknown as number;
}

/**
 * Fetch search results from the backend
 */
async function fetchSearchResults() {
  if (!searchQuery.value.trim()) {
    searchResults.value = [];
    return;
  }

  try {
    const response = await axios.get('/api/courses/search', {
      params: { query: searchQuery.value }
    });

    searchResults.value = response.data;
  } catch (error) {
    console.error('Error fetching search results:', error);
    searchResults.value = [];
  }
}

/**
 * Navigate to course reviews page when a course is selected
 */
function selectCourse(courseId: number) {
  router.push({
    path: '/reviewsPage',
    query: { courseId: courseId }
  });

  // Clear search after selection
  searchQuery.value = '';
  searchResults.value = [];
  showResults.value = false;
}
</script>


<style scoped>


v-app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  overflow: visible !important;
}

.app-bar {
  background-color: black;
}

.nav-container {
  color: white;
  background-color: black;
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  overflow: visible;
}

.logo {
  font-weight: bold;
  font-size: 1.5rem;
  text-decoration: none;
  color: #4169E1;
}

.search-section {
  display: flex;
  align-items: center;
  flex-grow: 1;
  margin: 0 16px;
  position: relative;
  overflow: visible;
}

.courses-btn, .nav-btn, .signup-btn {
  text-transform: uppercase;
  border-radius: 50px;
  margin: 0 8px;
}

.signup-btn {
  background-color: #4169E1;
  color: white;
}

.main-content {
  flex: 1 1 auto;
  display: flex;
  background-color: transparent;
}

.footer {
  background-color: black;
  color: white;
  flex-shrink: 0;
}

.footer-content {
  display: flex;
  justify-content: space-between;
}

.footer-title {
  font-size: 1.2rem;
  margin-bottom: 8px;
}

.dialog-actions {
  display: flex;
  justify-content: space-between;
}

.edit-card {
  padding: 32px;
  border-radius: 8px;
}

.edit-title {
  text-align: center;
  font-weight: bold;
  font-size: 1.5rem;
  margin-bottom: 16px;
}

.input-label {
  font-size: 1rem;
  margin-bottom: 4px;
}

.input-field {
  margin-bottom: 16px;
}

.save-btn {
  background-color: #28a745;
  color: white;
  font-size: 0.875rem;
  padding: 6px 12px;
  min-width: 100px;
}

.search-container {
  position: relative;
  flex-grow: 1;
  overflow: visible;
}

.text-pls {
  cursor: text !important;
}

.search-input {
  width: 100%;
}

.search-result-item {
  cursor: pointer;
}


.course-code {
  font-weight: bold;
  color: #333;
}

.course-name {
  color: #666;
  font-size: 0.9rem;
}

:deep(.v-text-field input) {
  cursor: text !important;
}
</style>
