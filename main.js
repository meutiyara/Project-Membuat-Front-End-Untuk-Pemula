// ===== Bookshelf App =====

// Key untuk localStorage
const STORAGE_KEY = 'BOOKSHELF_APPS';
let books = [];

// === DOM Element ===
const bookForm = document.getElementById('bookForm');
const bookTitleInput = document.getElementById('bookFormTitle');
const bookAuthorInput = document.getElementById('bookFormAuthor');
const bookYearInput = document.getElementById('bookFormYear');
const bookIsCompleteInput = document.getElementById('bookFormIsComplete');

const incompleteBookshelfList = document.getElementById('incompleteBookList');
const completeBookshelfList = document.getElementById('completeBookList');

// === Utility ===
function generateId() {
  return +new Date();
}

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
}

function loadData() {
  const data = localStorage.getItem(STORAGE_KEY);
  if (data) books = JSON.parse(data);
}

function findBookIndex(id) {
  return books.findIndex(book => book.id === id);
}

function renderBooks() {
  incompleteBookshelfList.innerHTML = '';
  completeBookshelfList.innerHTML = '';

  for (const book of books) {
    const bookElement = createBookElement(book);
    if (book.isComplete) {
      completeBookshelfList.append(bookElement);
    } else {
      incompleteBookshelfList.append(bookElement);
    }
  }
}

// === CRUD ===
function addBook() {
  const title = bookTitleInput.value.trim();
  const author = bookAuthorInput.value.trim();
  const year = Number(bookYearInput.value);
  const isComplete = bookIsCompleteInput.checked;

  if (!title || !author || !year) {
    alert('Harap isi semua kolom!');
    return;
  }

  const newBook = {
    id: generateId(),
    title,
    author,
    year,
    isComplete,
  };

  books.push(newBook);
  saveData();
  renderBooks();
  bookForm.reset();
}

function toggleBookStatus(id) {
  const index = findBookIndex(id);
  if (index === -1) return;

  books[index].isComplete = !books[index].isComplete;
  saveData();
  renderBooks();
}

function deleteBook(id) {
  const confirmDelete = confirm('Yakin ingin menghapus buku ini?');
  if (!confirmDelete) return;

  const index = findBookIndex(id);
  if (index === -1) return;

  books.splice(index, 1);
  saveData();
  renderBooks();
}

function editBook(id) {
  const index = findBookIndex(id);
  if (index === -1) return;

  const book = books[index];
  const newTitle = prompt('Ubah Judul:', book.title);
  const newAuthor = prompt('Ubah Penulis:', book.author);
  const newYear = prompt('Ubah Tahun:', book.year);

  if (newTitle && newAuthor && newYear) {
    books[index].title = newTitle;
    books[index].author = newAuthor;
    books[index].year = Number(newYear);
    saveData();
    renderBooks();
  }
}

// === Component Builder ===
function createBookElement(book) {
  const container = document.createElement('div');
  container.setAttribute('data-bookid', book.id);
  container.setAttribute('data-testid', 'bookItem');

  const titleEl = document.createElement('h3');
  titleEl.setAttribute('data-testid', 'bookItemTitle');
  titleEl.textContent = book.title;

  const authorEl = document.createElement('p');
  authorEl.setAttribute('data-testid', 'bookItemAuthor');
  authorEl.textContent = `Penulis: ${book.author}`;

  const yearEl = document.createElement('p');
  yearEl.setAttribute('data-testid', 'bookItemYear');
  yearEl.textContent = `Tahun: ${book.year}`;

  const buttonContainer = document.createElement('div');

  const toggleButton = document.createElement('button');
  toggleButton.setAttribute('data-testid', 'bookItemIsCompleteButton');
  toggleButton.textContent = book.isComplete ? 'Belum selesai dibaca' : 'Selesai dibaca';
  toggleButton.addEventListener('click', () => toggleBookStatus(book.id));

  const deleteButton = document.createElement('button');
  deleteButton.setAttribute('data-testid', 'bookItemDeleteButton');
  deleteButton.textContent = 'Hapus Buku';
  deleteButton.addEventListener('click', () => deleteBook(book.id));

  const editButton = document.createElement('button');
  editButton.setAttribute('data-testid', 'bookItemEditButton');
  editButton.textContent = 'Edit Buku';
  editButton.addEventListener('click', () => editBook(book.id));

  buttonContainer.append(toggleButton, deleteButton, editButton);
  container.append(titleEl, authorEl, yearEl, buttonContainer);

  return container;
}

// === Initialization ===
document.addEventListener('DOMContentLoaded', () => {
  loadData();
  renderBooks();

  bookForm.addEventListener('submit', (e) => {
    e.preventDefault();
    addBook();
  });
});
