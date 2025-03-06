<script setup lang="ts">

import {RouterLink} from "vue-router";
</script>

<template>
<main>
  <h1>Home</h1>
</main>
  <nav>
    <RouterLink to="/">Home</RouterLink>
    <RouterLink to="/about">About</RouterLink>
    <RouterLink to="/login">Login</RouterLink>
  </nav>
</template>

<style scoped>

</style>
