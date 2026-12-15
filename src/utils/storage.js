import { createDemoData } from "./finance.js";

const STORAGE_KEY = "studentspend-data-v1";
const THEME_KEY = "studentspend-theme-v1";

export function loadAppData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return { ...createDemoData(), ...JSON.parse(saved) };
    const initialData = createDemoData();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialData));
    return initialData;
  } catch (error) {
    console.error("Could not load StudentSpend data from LocalStorage.", error);
    return createDemoData();
  }
}

export function saveAppData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error("Could not save StudentSpend data to LocalStorage.", error);
  }
}

export function loadTheme() {
  try {
    return localStorage.getItem(THEME_KEY) === "dark" ? "dark" : "light";
  } catch (error) {
    console.error("Could not load StudentSpend theme preference.", error);
    return "light";
  }
}

export function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (error) {
    console.error("Could not save StudentSpend theme preference.", error);
  }
}
