import { renderNote } from "./render.js";
import { getStorageJson, setStorageJson } from "./storage.js";

function initNewNoteModal() {
  const openModalButtonEl = document.querySelector(".todo__head-button__add");
  const cancelModalButtonEl = document.querySelector(".new-note__button-cancel");
  const applyModalButtonEl = document.querySelector(".new-note__button-apply");
  const inputEl = document.querySelector(".new-note__input");

  openModalButtonEl.addEventListener("click", () => {
    document.querySelector(".new-note").style.display = "flex";
    document.querySelector(".overlay").style.display = "block";
  });

  cancelModalButtonEl.addEventListener("click", () => {
    document.querySelector(".new-note").style.display = "";
    document.querySelector(".overlay").style.display = "";
  });

  applyModalButtonEl.addEventListener("click", handleInputApply);

  function handleInputApply() {
    const incompleteNoteStatus = 'INCOMPLETE';

    const errorText = document.querySelector(".new-note__error");
    const note = inputEl.value;

    if (note !== null && note !== "" && note.trim().length !== 0) {
      errorText.style.display = "";
      let newNote = {
        status: incompleteNoteStatus,
        note,
      };
      setNote(newNote);
    } else errorText.style.display = "block";
  }

  function setNote(note) {
    const notes = getStorageJson("notes");
    notes.push(note);
    setStorageJson("notes", notes);
    document.querySelector(".new-note").style.display = "";
    document.querySelector(".overlay").style.display = "";
    inputEl.value = '';
    renderNote()
  }
}

export { initNewNoteModal };
