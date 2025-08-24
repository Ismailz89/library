let library = [];

function Book(title, author, pages, read) {
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
}

// Function to display books
function addBookToLibrary() {
  const libraryDiv = document.getElementById("library");
  libraryDiv.innerHTML = "";  // yahan par we are clearing the display area before displaying the added book.

  library.forEach((book, index) => {
    const bookCard = document.createElement("div");
    bookCard.classList.add("book-card");

    bookCard.innerHTML = `
      <h3>${book.title}</h3>
      <p>by ${book.author}</p>
      <p>${book.pages} pages</p>
      <p>${book.read ? "✅ Read" : "❌ Not Read"}</p>
      <button onclick="removeBook(${index})">Remove</button>
    `;

    libraryDiv.appendChild(bookCard);
  });
}

// Function to remove a book
function removeBook(index) {
  library.splice(index, 1);
  addBookToLibrary();
}

// Add Book Event
document.getElementById("bookForm").addEventListener("submit", (e) => {
  e.preventDefault();

  let title = document.getElementById("title").value;
  let author = document.getElementById("author").value;
  let pages = document.getElementById("pages").value;
  let read = document.getElementById("read").checked;

  let newBook = new Book(title, author, pages, read);
  library.push(newBook); // yahan par we are adding the new book to the library array.

  addBookToLibrary();

  document.getElementById("bookForm").reset();
}); 

// Toggle form display
document.getElementById("newBookBtn").addEventListener("click", () => {
  document.getElementById("bookFormContainer").classList.toggle("hidden");
});

console.log(Book.prototype);
