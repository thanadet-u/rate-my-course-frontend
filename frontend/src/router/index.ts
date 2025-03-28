import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from "@/views/HomeView.vue";
import { useAuthStore } from "@/stores";
import axios from '@/plugins/axios'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/home',
    },
    {
      path: '/home',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/about',
      name: 'about',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/AboutView.vue'),
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('../views/LoginView.vue'),
    },
    {
      path: '/signup',
      name: 'signup',
      component: () => import('../views/SignupView.vue'),
    },
    {
      path: '/courses',
      name: 'courses',
      component: () => import('../views/CoursesView.vue'),
    },
    {
      path: '/editUser',
      name: 'editUser',
      component: () => import('../views/EditUserView.vue'),
    },
    {
      path: '/reviewsPage',
      name: 'reviewsPage',
      component: () => import('../views/ReviewsView.vue'),
    }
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
        displayName: response.data.displayName,
        role: response.data.role,
        userId: response.data.id,
      });
    } else {
      authStore.clearUser();
    }
  } catch (error) {
    console.error('Auth check failed:', error);
    authStore.clearUser();
  }

  if (authStore.isLoggedIn && (to.name === 'login' || to.name === 'signup')) {
    next({ name: 'home' }) // make sure authenticated user cannot access login page
    /*
    Perth, Please Implement
      } else if (!authStore.isLoggedIn && to.name === 'review/add') {
      next({ name: 'login' }); // redirects to /login if the user is not logged in
    */
  } else {
    next();
  }
});

export default router
