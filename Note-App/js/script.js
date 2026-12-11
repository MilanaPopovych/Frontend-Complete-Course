// Key under which the notes are kept in localStorage
const STORAGE_KEY = 'notes';

const addNoteButton = document.getElementById('add_note');
const deleteAllButton = document.getElementById('delete_all');
const notesContainer = document.getElementById('notes');
const pinnedContainer = document.getElementById('pinned_notes');
const pinnedSection = document.getElementById('pinned_section');

// Every note is an object: { id, title, body, pinned, pinnedAt }
let notes = loadNotes();

// Storage

function loadNotes() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
        return [];
    }
}

function saveNotes() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
}

// Rendering

function render() {
    notesContainer.innerHTML = '';
    pinnedContainer.innerHTML = '';

    // Pinned notes in the order they were pinned. The container uses flex-row
    const pinned = notes
        .filter(note => note.pinned)
        .sort((a, b) => a.pinnedAt - b.pinnedAt);
    const unpinned = notes.filter(note => !note.pinned);

    pinned.forEach(note => pinnedContainer.appendChild(createNoteElement(note)));
    unpinned.forEach(note => notesContainer.appendChild(createNoteElement(note)));

    pinnedSection.hidden = pinned.length === 0;
    deleteAllButton.disabled = notes.length === 0;
}

function createNoteElement(note) {
    // Create Note Element
    const noteElement = document.createElement('div');
    noteElement.classList.add('col-md-3');
    noteElement.classList.toggle('pinned', note.pinned);
    noteElement.innerHTML = `
        <div class="card mb-3 shadow">
            <div class="card-header">
                <span class="note-title"></span>
                <button type="button" class="btn-close float-end" aria-label="Delete note"></button>
                <button type="button" class="pin-btn float-end me-1"></button>
            </div>
            <div class="card-body note-body"></div>
        </div>
    `;

    // textContent (not innerHTML) so typed text isn't treated as HTML
    const title = noteElement.querySelector('.note-title');
    const body = noteElement.querySelector('.note-body');
    title.textContent = note.title;
    body.textContent = note.body;

    // Title: click to edit, Enter to finish
    title.addEventListener('click', function () {
        this.setAttribute('contenteditable', 'true');
        this.focus();
    });
    title.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') {
            event.preventDefault();
            this.blur();
        }
    });
    title.addEventListener('input', function () {
        note.title = this.innerText;
        saveNotes();
    });
    title.addEventListener('blur', function () {
        this.removeAttribute('contenteditable');
    });

    // Body: click to edit, click outside to finish
    body.addEventListener('click', function () {
        this.setAttribute('contenteditable', 'true');
        this.focus();
    });
    body.addEventListener('input', function () {
        note.body = this.innerText;
        saveNotes();
    });
    body.addEventListener('blur', function () {
        this.removeAttribute('contenteditable');
    });

    // Pin / unpin
    const pinButton = noteElement.querySelector('.pin-btn');
    // innerHTML (not textContent) so the markup is drawn as an icon
    pinButton.innerHTML = '<svg fill="currentColor" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M16,12V4H17V2H7V4H8V12L6,14V16H11.2V22H12.8V16H18V14L16,12Z" /></svg>';
    pinButton.title = note.pinned ? 'Unpin' : 'Pin to top';
    pinButton.setAttribute('aria-label', pinButton.title);
    pinButton.classList.toggle('active', note.pinned);
    pinButton.addEventListener('click', function () {
        note.pinned = !note.pinned;
        note.pinnedAt = note.pinned ? Date.now() : null;
        saveNotes();
        render();
    });

    // Delete one note
    noteElement.querySelector('.btn-close').addEventListener('click', function () {
        notes = notes.filter(n => n.id !== note.id);
        saveNotes();
        render();
    });

    return noteElement;
}

// Buttons

function newNote() {
    notes.push({
        id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
        title: 'Note Title',
        body: 'Note Body',
        pinned: false,
        pinnedAt: null,
    });
    saveNotes();
    render();
}

function deleteAllNotes() {
    if (notes.length === 0) {
        return;
    }
    if (!confirm('Delete all notes? This cannot be undone.')) {
        return;
    }
    notes = [];
    saveNotes();
    render();
}

addNoteButton.addEventListener('click', newNote);
deleteAllButton.addEventListener('click', deleteAllNotes);

render();