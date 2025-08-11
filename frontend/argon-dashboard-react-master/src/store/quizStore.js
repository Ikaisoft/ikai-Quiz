// src/store/quizStore.js
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useQuizStore = create(
  persist(
    (set) => ({
      createdQuiz: null,
      setCreatedQuiz: (quiz) => set({ createdQuiz: quiz }),
      clearQuiz: () => set({ createdQuiz: null }),
    }),
    {
      name: 'quiz-storage', //store in localStorage
    }
  )
);

export default useQuizStore;
