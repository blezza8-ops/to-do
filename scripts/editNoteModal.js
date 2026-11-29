import { renderNote } from "./render.js";
import { incompleteNoteStatus } from "./state.js";
import { getStorageJson, setStorageJson } from "./storage.js";

function initEditNoteModal() {
  const inputEl = document.querySelector(".edit-note__input");
  const listEl = document.querySelector(".todo__list");
  const cancelModalButtonEl = document.querySelector(
    ".edit-note__button-cancel",
  );

  function openEditModal() {
    listEl.addEventListener("click", (event) => {
      const openEditModalButton = event.target.closest(".todo__item-btn__edit");
      if (!openEditModalButton) return;
      const id = openEditModalButton.getAttribute("data-id");
      document.querySelector(".edit-note").style.display = "flex";
      document.querySelector(".overlay").style.display = "block";
      editNote(id);
      inputEl.value = "";
    });
  }

  cancelModalButtonEl.addEventListener("click", () => {
    document.querySelector(".edit-note").style.display = "";
    document.querySelector(".overlay").style.display = "";
  });

  function editNote(id) {
    const applyModalButtonEl = document.querySelector(
      ".edit-note__button-apply",
    );
    const notes = getStorageJson("notes");

    applyModalButtonEl.addEventListener("click", () => {
      const errorText = document.querySelector(".edit-note__error");
      const newNote = inputEl.value;
      if (newNote !== null && newNote !== "" && newNote.trim().length !== 0) {
        errorText.style.display = "";
        saveNote(notes, id, newNote);
      } else errorText.style.display = "block";
    });
  }

  function saveNote(data, id, item) {
    data[id].note = item;
    data[id].status = incompleteNoteStatus;
    setStorageJson("notes", data);
    document.querySelector(".edit-note").style.display = "";
    document.querySelector(".overlay").style.display = "";
    renderNote();
  }

  openEditModal();
}

export { initEditNoteModal };
