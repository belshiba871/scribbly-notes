
const addNoteBtn = document.getElementById("addNoteBtn");
const noteModal = document.getElementById("noteModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const saveNoteBtn = document.getElementById("saveNoteBtn");

const noteTitle = document.getElementById("noteTitle");
const noteContent = document.getElementById("noteContent");
const noteColor = document.getElementById("noteColor");

const notesContainer = document.getElementById("notesContainer");
const searchInput = document.getElementById("searchInput");
const modalTitle = document.getElementById("modalTitle");

let notes = JSON.parse(localStorage.getItem("scribblyNotes")) || [];
let editNoteId = null;

// Open Add Note Popup
addNoteBtn.addEventListener("click", () => {
    editNoteId = null;

    modalTitle.textContent = "Create New Note";
    noteTitle.value = "";
    noteContent.value = "";
    noteColor.value = "#fff2a8";

    noteModal.style.display = "flex";
});

// Close Popup
closeModalBtn.addEventListener("click", () => {
    noteModal.style.display = "none";
});

// Save Note
saveNoteBtn.addEventListener("click", () => {
    const title = noteTitle.value.trim();
    const content = noteContent.value.trim();
    const color = noteColor.value;

    if (title === "" || content === "") {
        alert("Please enter both title and note content!");
        return;
    }

    if (editNoteId !== null) {

        notes = notes.map(note => {
            if (note.id === editNoteId) {
                return { ...note, title, content, color };
            }
            return note;
        });

    } else {

        const newNote = {
            id: Date.now(),
            title: title,
            content: content,
            color: color
        };

        notes.unshift(newNote);
    }

    saveNotes();
    displayNotes(searchInput.value);

    noteModal.style.display = "none";
});

// Save to Local Storage
function saveNotes() {
    localStorage.setItem("scribblyNotes", JSON.stringify(notes));
}

// Display Notes
function displayNotes(searchText = "") {

    notesContainer.innerHTML = "";

    const filteredNotes = notes.filter(note =>
        note.title.toLowerCase().includes(searchText.toLowerCase()) ||
        note.content.toLowerCase().includes(searchText.toLowerCase())
    );

    if (filteredNotes.length === 0) {
        notesContainer.innerHTML = `
            <div class="empty-message">
                <h2>📝 No Notes Found!</h2>
                <p>Click "Add New Note" to create your first note.</p>
            </div>
        `;
        return;
    }

    filteredNotes.forEach(note => {

        const noteCard = document.createElement("div");
        noteCard.className = "note-card";
        noteCard.style.backgroundColor = note.color;

        const title = document.createElement("h3");
        title.textContent = note.title;

        const content = document.createElement("p");
        content.textContent = note.content;

        const actions = document.createElement("div");
        actions.className = "note-actions";

        const editBtn = document.createElement("button");
        editBtn.textContent = "✏️ Edit";

        editBtn.addEventListener("click", () => {
            editNoteId = note.id;

            modalTitle.textContent = "Edit Your Note";
            noteTitle.value = note.title;
            noteContent.value = note.content;
            noteColor.value = note.color;

            noteModal.style.display = "flex";
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "🗑️ Delete";

        deleteBtn.addEventListener("click", () => {

            if (confirm("Are you sure you want to delete this note?")) {
                notes = notes.filter(item => item.id !== note.id);

                saveNotes();
                displayNotes(searchInput.value);
            }

        });

        actions.appendChild(editBtn);
        actions.appendChild(deleteBtn);

        noteCard.appendChild(title);
        noteCard.appendChild(content);
        noteCard.appendChild(actions);

        notesContainer.appendChild(noteCard);

    });
}

// Search Notes
searchInput.addEventListener("input", () => {
    displayNotes(searchInput.value);
});

// Load Saved Notes
displayNotes();
