<template>
  <main class="login-container">
    <h1>Login</h1>
    <form @submit.prevent="login" class="login-form">
      <input type="text" v-model="username" placeholder="Username" class="input-field" />
      <input type="password" v-model="password" placeholder="Password" class="input-field" />
      <button type="submit" class="login-button">Login</button>
    </form>
  </main>
</template>
