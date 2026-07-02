const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

// Books array
let books = [
  { id: 1, title: "Harry Potter", author: "J.K. Rowling" },
  { id: 2, title: "The Alchemist", author: "Paulo Coelho" }
];

// GET - Get all books
app.get("/books", (req, res) => {
  res.json(books);
});

// POST - Add a new book
app.post("/books", (req, res) => {
  const newBook = req.body;
  books.push(newBook);
  res.json({
    message: "Book added successfully",
    book: newBook
  });
});

// PUT - Update a book
app.put("/books/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const book = books.find(b => b.id === id);

  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }

  book.title = req.body.title;
  book.author = req.body.author;

  res.json({
    message: "Book updated",
    book
  });
});

// DELETE - Delete a book
app.delete("/books/:id", (req, res) => {
  const id = parseInt(req.params.id);

  books = books.filter(b => b.id !== id);

  res.json({
    message: "Book deleted"
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});