import { ref } from 'vue'
import { defineStore } from 'pinia'

interface User {
  username: string | null;
  name: string | null;
  role: string;
}

export interface Major {
  major_id: number;
  majorCode: string | null;
  majorName: string | null;
}

export interface Course {
  course_id: number;
  courseCode: string | null;
  courseName: string | null;
  rating: number;
}

export const useAuthStore = defineStore('auth', () => {
  const isLoggedIn = ref(false);
  const user = ref<User>({ username: null, name: null, role: '' });

  function setLoggedInUser(payload: User) {
    isLoggedIn.value = true;
    user.value = payload;
  }

  function clearUser() {
    isLoggedIn.value = false;
    user.value = { username: null, name: null, role: '' };
  }

  return { isLoggedIn, user, setLoggedInUser, clearUser };
});

