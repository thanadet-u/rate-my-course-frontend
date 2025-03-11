<template>
  <v-sheet class="mx-auto" width="300">
    <div class="text-h2 pa-2 text-center"> Login </div>

    <v-form ref="form">
      <v-text-field
        v-model="username"
        :rules="usernameRules"
        label="Username"
        required
      ></v-text-field>

      <v-text-field
        type="password"
        v-model="password"
        :rules="passwordRules"
        label="Password"
        required
      ></v-text-field>

      <div class="d-flex flex-column">
        <v-btn class="mt-4" color="success" block @click="submit"> Login </v-btn>

        <v-btn class="mt-4" color="error" block @click="reset"> Reset </v-btn>

      </div>
    </v-form>
  </v-sheet>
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
        // Handle successful login (e.g., store authentication token, redirect, etc.)
         await router.push({ path: '/'})
      }
    } catch (error) {
      console.error(error)
    }
  }
}

function reset() {
  form.value.reset()
}
</script>
