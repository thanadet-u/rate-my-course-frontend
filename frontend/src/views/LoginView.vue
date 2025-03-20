<template>
  <v-container class="main-content" fluid>
    <v-row justify="center" align="center" class="fill-height">
      <v-col cols="12" xs="4" sm="6" md="8" lg="6" xl="4">
        <v-card class="login-card" elevation="1">
          <v-card-title class="login-title">Log In</v-card-title>

          <v-form ref="form" @submit="submit">
            <v-card-text>
              <div class="input-label">Username</div>
              <v-text-field
                v-model="username"
                :rules="usernameRules"
                placeholder="Enter your username"
                variant="outlined"
                density="comfortable"
                class="input-field">
              </v-text-field>

              <div class="input-label">Password</div>
              <v-text-field
                v-model="password"
                :rules="passwordRules"
                placeholder="Enter your password"
                variant="outlined"
                density="comfortable"
                type="password"
                class="input-field">
              </v-text-field>
            </v-card-text>

            <v-card-actions>
              <v-btn class="login-btn" block size="large" height="50" type="submit" @click="submit">
                Log In
              </v-btn>
            </v-card-actions>

            <div class="login-links">
              <p>Don't have an account? <router-link to="/signup" class="link">Sign Up</router-link></p>
              <p><router-link to="/forgot-password" class="link">Forgot Password?</router-link></p>
            </div>
          </v-form>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import axios from '@/plugins/axios'
import router from "@/router"

const form = ref()
const username = ref("")
const password = ref("")

const usernameRules = ref([ (v: string) => !!v || 'Username is required', ])
const passwordRules = ref([ (v: string) => !!v || 'Password is required', ])

const backendUrl = '/api/login'

async function submit() {
  if (form.value.validate()) {
    try {
      const response = await axios.post(backendUrl, {
        username: username.value,
        password: password.value
      })
      if (response.data.success) {
        await router.push({ path: '/home' })
      }
    } catch (error) {
      console.error(error)
    }
  }
}
</script>

<style scoped>
.main-content {
  height: 100%;
  padding: 0;
  display: flex;
  align-items: center;
  background-color: transparent;
}

.fill-height {
  height: 100%;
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
</style>
