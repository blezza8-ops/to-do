import { getStorage, setStorage } from "./storage.js";

const THEME_STORAGE_KEY = "theme";
const THEME_DAY = "theme-day";
const THEME_NIGHT = "theme-night";

function initTheme() {
  const switchThemeButton = document.querySelector(".todo__head-button__theme");
  const bodyEl = document.querySelector("body");
  const inputEl = document.querySelectorAll('.custom-input');
  const newModal = document.querySelector('.new-note');
  const editModal = document.querySelector('.edit-note');

  function applyTheme(themeName) {
    const isNight = themeName === THEME_NIGHT;

    bodyEl.classList.remove(THEME_DAY, THEME_NIGHT);
    bodyEl.classList.add(themeName)

    isNight 
    ? inputEl.forEach(input => {
      input.classList.add("scheme-night")
    }) 
    : inputEl.forEach(input => {
      input.classList.remove("scheme-night")
    }) 
    
    switchThemeButton.style.backgroundImage 
    = isNight 
    ? "url('../images/sprite/icon-theme-day.svg')"
    : ''

    isNight?newModal.classList.add('scheme-night'):newModal.classList.remove('scheme-night')
    isNight?editModal.classList.add('scheme-night'):editModal.classList.remove('scheme-night')
  }

  function toggleTheme() {
    const isNight = bodyEl.classList.contains(THEME_NIGHT);
    const newTheme = isNight ? THEME_DAY : THEME_NIGHT;
    setStorage(THEME_STORAGE_KEY, newTheme);
    applyTheme(newTheme)
  }

  switchThemeButton.addEventListener("click", toggleTheme);

  const savedTheme = getStorage(THEME_STORAGE_KEY);
  applyTheme(savedTheme === THEME_NIGHT ? THEME_NIGHT : THEME_DAY);
}

export { initTheme };
