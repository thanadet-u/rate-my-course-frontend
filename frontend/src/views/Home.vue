<script setup lang="ts">
import { ref, onMounted } from 'vue'
import axios from '@/plugins/axios'
import {RouterLink} from "vue-router";

// create a reactive variable to store the display name
const displayName = ref<string>('')

/**
 * Function to fetch display name from the server
 * @throws {Error} if there is an error fetching the display name
 */
const fetchDisplayName = async () => {
  try {
    // Get reqeust to fetch display name from /api/displayName
    const response = await axios.get<string>('/api/displayName', {withCredentials: true});
    // assign displayName to the response
    displayName.value = response.data;
  } catch (error) {
    console.error('Error fetching display name:', error);
  }
};

onMounted(fetchDisplayName);
</script>

<template>
<main>
  <h1>Home</h1>
  <p>Welcome {{ displayName }} to the home page</p>
</main>
  <nav>
    <RouterLink to="/">Home</RouterLink>
    <RouterLink to="/about">About</RouterLink>
    <RouterLink to="/login">Login</RouterLink>
  </nav>
</template>

<style scoped>

</style>
