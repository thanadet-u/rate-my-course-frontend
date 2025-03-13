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
          <v-btn class="nav-btn" variant="outlined" to="/login">Log In</v-btn>
          <v-btn class="signup-btn" variant="outlined" to="/signup">Sign Up</v-btn>
        </div>
      </div>
    </v-app-bar>

<!--     Main Content -->
    <v-main class="main-content">
        <v-row justify="center" align="center">
          <v-col cols="12"  xs="4" sm="6" md="8" lg="12" xl="12">
            <v-card class="login-card" elevation="1">
              <v-card-title class="login-title">Log In</v-card-title>

              <v-form ref="form">
                <v-card-text>
                  <div class="input-label">Username</div>
                  <v-text-field v-model="username" :rules="usernameRules" placeholder="Enter your username" variant="outlined" density="comfortable" class="input-field"></v-text-field>

                  <div class="input-label">Password</div>
                  <v-text-field v-model="password" :rules="passwordRules" placeholder="Enter your password" variant="outlined" density="comfortable" type="password" class="input-field"></v-text-field>
                </v-card-text>

                <v-card-actions>
                  <v-btn class="login-btn" block size="large" height="50" @click="submit">Log In</v-btn>
                </v-card-actions>

                <div class="login-links">
                  <p>Don't have an account? <router-link to="/signup" class="link">Sign Up</router-link></p>
                  <p><router-link to="/forgot-password" class="link">Forgot Password?</router-link></p>
                </div>
              </v-form>
            </v-card>
          </v-col>
        </v-row>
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
import { ref } from 'vue'
import axios from '@/plugins/axios'
import router from "@/router";

const form = ref()
const username = ref("")
const password = ref("")

const usernameRules = ref([ (v: string) => !!v || 'Username is required',])
const passwordRules = ref([ (v: string) => !!v || 'Password is required',])

const backendUrl = '/api/login'

async function submit() {
  if (form.value.validate()) {
    try {
      const response = await axios.post(backendUrl, {
        username: username.value,
        password: password.value
      })

      if (response.data.success) {
        await router.push({ path: '/'})
      }
    } catch (error) {
      console.error(error)
    }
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

.main-content {
  background-color: #F5F5F5;
  width: 100vw;
  margin: 0;
  align-content: center;
}

.login-card {
  max-width: 600px;
  margin: auto;
  padding: 32px;
  border-radius: 8px;
}

.login-title {
  text-align: center;
  font-weight: bold;
  font-size: 1.8rem;
  margin-bottom: 16px;
}

.input-label {
  font-size: 1rem;
  margin-bottom: 4px;
}

.input-field {
  margin-bottom: 16px;
}

.login-btn {
  background-color: #4169E1;
  color: white;
}

.login-links {
  text-align: center;
  margin-top: 16px;
}

.link {
  color: #4169E1;
  text-decoration: none;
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
