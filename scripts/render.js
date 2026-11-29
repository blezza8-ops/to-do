import { getStorageJson, setStorageJson } from "./storage.js";
import { onSearchNote } from "./search.js";
import { getState } from "./state.js";

const ulEl = document.querySelector(".todo__list");

function renderNote() {
  ulEl.innerHTML = "";
  const notes = getStorageJson("notes");
  notes.forEach((item, id) => {
    const liEl = document.createElement("li");
    liEl.className = "todo__item";
    liEl.setAttribute("data-id", id);
    liEl.innerHTML = `
            <div class="todo__item-left">
                <input class="todo__item-checkbox" type="checkbox" data-id=${id}>
                <p class="todo__item-text"></p>
            </div>
            <div class="todo__item-right">
                <button class="todo__item-btn__edit btn__item" data-id=${id}></button>
                <button class="todo__item-btn__delete btn__item" data-id=${id}></button>
            </div>
        `;
    ulEl.append(liEl);
    const textEl = liEl.querySelector(".todo__item-text");
    textEl.textContent = item.note;
  });
  getState()
  onSearchNote()
  displayEmptyBlock()
}

ulEl.addEventListener("click", (event) => {
  const removeButton = event.target.closest(".todo__item-btn__delete");
  if (!removeButton) return;
  const id = removeButton.getAttribute("data-id");
  console.log(removeButton);
  removeNote(id);
});

function removeNote(id) {
  const notes = getStorageJson("notes");
  notes.splice(id, 1)
  setStorageJson("notes", notes);
  renderNote()
}

function displayEmptyBlock() {
  const emptyBlockEl = document.querySelector(".todo__body-empty");
  const itemListArr = document.querySelectorAll(".todo__item");
  itemListArr.length > 0
    ? (emptyBlockEl.style.display = "none")
    : (emptyBlockEl.style.display = "");
}

export { renderNote, displayEmptyBlock };
