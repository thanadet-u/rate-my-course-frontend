import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import axios from './plugins/axios'

const app = createApp(App)

app.use(createPinia())
app.use(router)
// app.use(axios, { baseUrl: 'http://localhost:8080' }) // No need since we export an instance, not plugin

app.mount('#app')
