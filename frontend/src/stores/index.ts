import { ref } from 'vue'
import { defineStore } from 'pinia'

interface User {
  username: string | null;
  name: string | null;
  role: string;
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

