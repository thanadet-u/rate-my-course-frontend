// axios.ts

import axios from 'axios'
// import type {App} from 'vue'
//
// interface AxiosOptions {
//   baseUrl?: string
//   token?: string
// }
//
// export default {
//   install: (app: App, options: AxiosOptions) => {
//     const axiosInstance = axios.create({
//       baseURL: options.baseUrl,
//       headers: {
//         Authorization: options.token ? `Bearer ${options.token}` : '',
//       }
//     })
//     app.provide("axios", axiosInstance)
//   }
//
// }
const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '', // Use environment variable or fallback
  headers: {
    'Content-Type': 'application/x-www-form-urlencoded', // send URL-encoded form data instead of json
  },
  // withCredentials: true, // If your backend requires cookies for authentication
});

export default axiosInstance;

