import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createVuetify } from 'vuetify'

import App from './App.vue'
import router from './router'
import 'vuetify/styles'
// import axios from './plugins/axios'

const app = createApp(App)
const vuetify = createVuetify()

app.use(createPinia())
app.use(router)
app.use(vuetify)
// app.use(axios, { baseUrl: 'http://localhost:8080' }) // No need since we export an instance, not plugin

app.mount('#app')
