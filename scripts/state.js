import { getStorageJson, setStorageJson } from "./storage.js";

const incompleteNoteStatus = "INCOMPLETE";
const completeNoteStatus = "COMPLETE";

function getState() {
  const notes = getStorageJson("notes");
  const noteText = document.querySelectorAll(".todo__item-text");
  const checkboxEl = document.querySelectorAll(".todo__item-checkbox");

  notes.forEach((note, id) => {
    if (!checkboxEl[id] || !noteText[id]) return;

    if (note.status === completeNoteStatus) {
      noteText[id].style.textDecoration = "line-through";
      noteText[id].style.opacity = 0.5;
      checkboxEl[id].checked = true;
    } else {
      noteText[id].style.textDecoration = "";
      checkboxEl[id].checked = false;
    }
  });
}

function setState() {
  const listEl = document.querySelector(".todo__list");
  listEl.addEventListener("click", (e) => {
    const checkboxEl = e.target.closest(".todo__item-checkbox");
    if (!checkboxEl) return;

    const noteText = document.querySelectorAll(".todo__item-text");
    const notes = getStorageJson("notes");
    const id = checkboxEl.getAttribute("data-id");

    if (!notes[id]) return;

    if (checkboxEl.checked) {
      noteText[id].style.textDecoration = "line-through";
      notes[id].status = completeNoteStatus;
      noteText[id].style.opacity = 0.5;
    } else {
      notes[id].status = incompleteNoteStatus;
      noteText[id].style.textDecoration = "";
      noteText[id].style.opacity = '';
    }

    setStorageJson("notes", notes);
  });
}

export { getState, setState, completeNoteStatus, incompleteNoteStatus };
