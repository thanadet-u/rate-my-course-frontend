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
          <v-text-field class="search-input" placeholder="Course name" variant="outlined" bg-color="white" density="compact" hide-details></v-text-field>
        </div>

        <!-- Navigation Buttons -->
        <div class="nav-buttons">
          <v-btn v-if="authStore.isLoggedIn" class="nav-btn" variant="outlined"
                  @click="logout">
            Log Out
          </v-btn>
          <v-btn v-else class="nav-btn" variant="outlined" to="/login">Log In</v-btn>

          <v-btn v-if="authStore.isLoggedIn" class="signup-btn" variant="outlined" to="/edituser">Edit User</v-btn>
          <v-btn v-else class="signup-btn" variant="outlined" to="/signup">Sign Up</v-btn>


        </div>
      </div>
    </v-app-bar>
    <!-- Main Content (Injected Page Content) -->
    <v-main>
      <slot />  <!-- This is where LoginView or other pages will be rendered -->
    </v-main>
  <v-footer class="footer" app>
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
import { useAuthStore } from "@/stores";
import axios from "@/plugins/axios.ts";
import router from "@/router";

const authStore = useAuthStore(); // to get if the user is logged in or not

const backendUrl = "/api/logout"

async function logout() {
  try {
    const response = await axios.get(backendUrl);
    if (response.data.success) {
      await router.push({ path: '/login' })
    }
  } catch (error) {
    console.error(error)
  }
}
</script>

<style scoped>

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

.footer {
  background-color: black;
  color: white;
  padding: 16px 0;
}

.footer-content {
  display: flex;
  justify-content: space-between;
}

.footer-title {
  font-size: 1.2rem;
  margin-bottom: 8px;
}
</style>
