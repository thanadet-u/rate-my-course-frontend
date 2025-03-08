import { createRouter, createWebHistory } from 'vue-router'
// import HomeView from '../views/HomeView.vue'
import Home from "@/views/Home.vue";
import { useAuthStore } from "@/stores";
import axios from '@/plugins/axios'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home,
    },
    {
      path: '/about',
      name: 'about',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/About.vue'),
    },    {
      path: '/login',
      name: 'login',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/login.vue'),
    },
  ],
})

// Setup beforeEach hook to check the logged in sync the login states with backend
router.beforeEach(async (to, from, next) => {
  const authStore = useAuthStore();
  try {
    const response = await axios.get('/api/whoami');
    console.log('Auth Response:', response.data);

    if (response.data.username) {
      authStore.setLoggedInUser({
        username: response.data.username,
        name: response.data.name,
        role: response.data.role,
      });
    } else {
      authStore.clearUser();
    }
  } catch (error) {
    console.error('Auth check failed:', error);
    authStore.clearUser();
  }

  if (authStore.isLoggedIn && to.name === 'login') {
    next({ name: 'home' }) // make sure authenticated user cannot access login page
  }

  if (!authStore.isLoggedIn && to.name !== 'login') {
    next({ name: 'login' }); // redirects to /login if the user is not logged in
  } else {
    next();
  }
});

export default router
