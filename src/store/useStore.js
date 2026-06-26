import { create } from "zustand";
import { persist } from "zustand/middleware";

const useStore = create(
  persist(
    (set) => ({
      user: [],

      categories: [],

      setUser: (userData) =>
        set({
          user: userData,
        }),

      setCategories: (selectedCategories) =>
        set({
          categories: selectedCategories,
        }),
    }),
    {
      name: "super-app-storage",
    }
  )
);

export default useStore;