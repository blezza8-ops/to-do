import { initEditNoteModal } from "./editNoteModal.js";
import { initNewNoteModal } from "./newNoteModal.js";
import { renderNote, displayEmptyBlock } from "./render.js";
import { setState } from "./state.js";
import { getStorageJson } from "./storage.js";
import { initTheme } from "./theme.js";

getStorageJson('notes')
renderNote()
setState()
initTheme()
displayEmptyBlock()
initNewNoteModal()
initEditNoteModal()
