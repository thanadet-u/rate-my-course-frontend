import { ref } from 'vue'
import { defineStore } from 'pinia'

interface User {
  username: string | null;
  displayName: string | null;
  role: string;
  userId: number | 0;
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
  reviewId: number;
  courseId: number;
  user: User;
  rating: number;
  comment: string;
  workload: number;
  teachingClarity: number;
  contentComplexity: number;
  grade: string;
  date: string;
  vote: Votes;
}

export interface Votes {
  reviewId: number;
  totalLikes: number | 0;
  totalDislikes: number | 0;
  userVote: string | null;
}

export const useAuthStore = defineStore('auth', () => {
  const isLoggedIn = ref(false);
  const user = ref<User>({ username: null, displayName: null, role: '', userId: 0 });

  function setLoggedInUser(payload: User) {
    isLoggedIn.value = true;
    user.value = payload;
  }

  function clearUser() {
    isLoggedIn.value = false;
    user.value = { username: null, displayName: null, role: '', userId: 0 };
  }

  return { isLoggedIn, user, setLoggedInUser, clearUser };
});

