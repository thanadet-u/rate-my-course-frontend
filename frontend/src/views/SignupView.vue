<template>
  <v-container class="main-content">
    <v-row justify="center" align="center">
      <v-col cols="12" xs="4" sm="6" md="8" lg="12" xl="12">
        <v-card class="signup-card" elevation="1">
          <v-card-title class="signup-title">Sign up</v-card-title>

          <v-form ref="form">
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
              <div class="input-label">Display Name</div>
              <v-text-field
                v-model="displayName"
                :rules="displayNameRules"
                placeholder="Enter your Display name"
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

              <div class="input-label">Confirm Password</div>
              <v-text-field
                v-model="confirmPassword"
                :rules="confirmPasswordRules"
                placeholder="Renter your password"
                variant="outlined"
                density="comfortable"
                type="password"
                class="input-field">
              </v-text-field>
            </v-card-text>

            <v-card-actions>
              <v-btn class="signup-btn" block size="large" height="50" @click="submit">
                Sign up
              </v-btn>
            </v-card-actions>
            <div class="signup-links">
              <p>Already have an account? <router-link to="/login" class="link">Log in</router-link></p>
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
const displayName = ref("")
const username = ref("")
const password = ref("")
const confirmPassword = ref("")

const displayNameRules = ref([ (v: string) => !!v || 'DisplayName is required', ])
const usernameRules = ref([ (v: string) => !!v || 'Username is required', ])
const passwordRules = ref([ (v: string) => !!v || 'Password is required', ])
const confirmPasswordRules = ref([
  (v: string) => !!v || 'Confirm password is required',
  (v: string) => v === password.value || 'Passwords must match'
])

const backendUrl = '/api/signup'

// async function submit() {
//   if (form.value.validate()) {
//     try {
//       const response = await axios.post(backendUrl, {
//         username: username.value,
//         password: password.value,
//         displayName: displayName.value
//       })
//       if (response.data.success) {
//         await router.push({ path: '/home' })
//       }
//     } catch (error) {
//       console.error(error)
//     }
//   }
// }
async function submit() {
  if (form.value.validate()) {
    try {
      const formData = new URLSearchParams();
      formData.append("username", username.value);
      formData.append("password", password.value);
      formData.append("displayName", displayName.value);

      const response = await axios.post(backendUrl, formData, {
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
      });

      if (response.data.success) {
        await router.push({ path: "/home" });
      }
    } catch (error) {
      console.error(error);
    }
  }
}

</script>

<style scoped>
.main-content {
  background-color: #F5F5F500;
  width: 100vw;
  height: 100%;
  margin: 0 auto;
  display: flex;
  justify-content: center;
  align-items: center;
}

.signup-card {
  max-width: 600px;
  margin: auto;
  padding: 32px;
  border-radius: 8px;
}

.signup-title {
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

.signup-btn {
  background-color: #4169E1;
  color: white;
}

.signup-links {
  text-align: center;
  margin-top: 16px;
}

.link {
  color: #4169E1;
  text-decoration: none;
}
</style>
