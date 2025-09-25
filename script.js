const addBtn = document.getElementById('add-note');
const notesList = document.getElementById('notes-list');

function getNotes() {
  return JSON.parse(localStorage.getItem('notes')) || [];
}

function saveNotes(notes) {
  localStorage.setItem('notes', JSON.stringify(notes));
}

function displayNotes() {
  const notes = getNotes();
  notesList.innerHTML = '';
  notes.forEach((note, index) => {
    const noteDiv = document.createElement('div');
    noteDiv.classList.add('note');
    noteDiv.innerHTML = `
      <h3>${note.title}</h3>
      <p>${note.content}</p>
      <button onclick="deleteNote(${index})">Delete</button>
    `;
    notesList.appendChild(noteDiv);
  });
}

function deleteNote(index) {
  const notes = getNotes();
  notes.splice(index, 1);
  saveNotes(notes);
  displayNotes();
}

addBtn.addEventListener('click', () => {
  const title = document.getElementById('note-title').value;
  const content = document.getElementById('note-content').value;
  if (!title || !content) return alert("Please enter title and content");

  const notes = getNotes();
  notes.push({ title, content });
  saveNotes(notes);
  displayNotes();

  document.getElementById('note-title').value = '';
  document.getElementById('note-content').value = '';
});

displayNotes();
