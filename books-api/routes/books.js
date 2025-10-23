const express = require('express');
const router = express.Router();

// Import in-memory book data
const books = require('../data/booksData'); // correct path from routes to data

// GET all books
router.get('/', (req, res) => {
    res.json(books);
});

// POST a new book
router.post('/', (req, res) => {
    const { title, author } = req.body;
    const id = books.length ? books[books.length - 1].id + 1 : 1;
    const newBook = { id, title, author };
    books.push(newBook);
    res.status(201).json(newBook);
});

// PUT to update a book
router.put('/:id', (req, res) => {
    const bookId = parseInt(req.params.id);
    const book = books.find(b => b.id === bookId);
    if (book) {
        book.title = req.body.title || book.title;
        book.author = req.body.author || book.author;
        res.json(book);
    } else {
        res.status(404).json({ message: 'Book not found' });
    }
});

// DELETE a book
router.delete('/:id', (req, res) => {
    const bookId = parseInt(req.params.id);
    const index = books.findIndex(b => b.id === bookId);
    if (index !== -1) {
        const deleted = books.splice(index, 1);
        res.json(deleted[0]);
    } else {
        res.status(404).json({ message: 'Book not found' });
    }
});

module.exports = router;
