import { getStorageJson } from "./storage.js";
import { renderNote } from "./render.js";

function onSearchNote() {
  const searchInputEl = document.querySelector(".todo__head-input__search");
  const liArr = document.querySelectorAll(".todo__item");
  searchInputEl.addEventListener("input", () => {
    const value = searchInputEl.value.trim().toLowerCase();
    liArr.forEach((item) => {
      const text = item.querySelector(".todo__item-text");
      text.textContent.includes(value)
        ? (item.style.display = "")
        : (item.style.display = "none");
    });
  });
}

export { onSearchNote };
