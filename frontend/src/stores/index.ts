import { ref } from 'vue'
import { defineStore } from 'pinia'

interface User {
  username: string | null;
  displayName: string | null;
  role: string;
  userId: number | null;
}

export interface Major {
  majorId: number;
  majorCode: string | null;
  majorName: string | null;
}

export interface Course {
  courseId: number;
  courseCode: string | null;
  courseName: string | null;
  totalRatings: number;
  numReviews: number;
  prerequisites: string | null;
  corequisites: string | null;
  description: string;
  difficulty: number;
}

export interface Review {
  review_id: number;
  courseId: number;
  user: User;
  rating: number;
  comment: string;
  workload: number;
  teachingClarity: number;
  contentComplexity: number;
  likes: number;
  dislikes: number;
  grade: string;
  date: string;

}


export const useAuthStore = defineStore('auth', () => {
  const isLoggedIn = ref(false);
  const user = ref<User>({ username: null, displayName: null, role: '', userId: null });

  function setLoggedInUser(payload: User) {
    isLoggedIn.value = true;
    user.value = payload;
  }

  function clearUser() {
    isLoggedIn.value = false;
    user.value = { username: null, displayName: null, role: '', userId: null };
  }

  return { isLoggedIn, user, setLoggedInUser, clearUser };
});

