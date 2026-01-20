import { defineStore } from "pinia";

export const useThemeStore = defineStore("theme", {
  state: () => ({
    isDark: false,
  }),

  actions: {
    setTheme(value) {
      this.isDark = value;

      if (value) {
        document.documentElement.classList.add("dark");
        localStorage.setItem("theme", "dark");
      } else {
        document.documentElement.classList.remove("dark");
        localStorage.setItem("theme", "light");
      }
    },

    initTheme() {
      const saved = localStorage.getItem("theme");
      this.setTheme(saved === "dark");
    },
  },
});
