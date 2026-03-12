const Book = require('../models/Book');

// @desc    Add a new book
// @route   POST /books
// @access  Public
const addBook = async (req, res, next) => {
  try {
    const { title, author, ISBN, genre, publisher, publicationYear, totalCopies, availableCopies, shelfLocation, bookType, status } = req.body;

    const bookExists = await Book.findOne({ ISBN });
    if (bookExists) {
      res.status(400);
      throw new Error('Book with this ISBN already exists');
    }

    const book = await Book.create({
      title,
      author,
      ISBN,
      genre,
      publisher,
      publicationYear,
      totalCopies,
      availableCopies,
      shelfLocation,
      bookType,
      status
    });

    res.status(201).json(book);
  } catch (error) {
    if (error.name === 'ValidationError') {
      res.status(400);
    }
    next(error);
  }
};

// @desc    Get all books
// @route   GET /books
// @access  Public
const getBooks = async (req, res, next) => {
  try {
    const books = await Book.find({});
    res.status(200).json(books);
  } catch (error) {
    next(error);
  }
};

// @desc    Search books by title or author
// @route   GET /books/search
// @access  Public
const searchBooks = async (req, res, next) => {
  try {
    const { title, author } = req.query;
    
    // Check if query is provided
    if (!title && !author) {
       res.status(400);
       throw new Error('Please provide a title or author to search');
    }

    // Build the query object for fuzzy matching (case insensitive)
    const query = {};
    if (title) query.title = { $regex: title, $options: 'i' };
    if (author) query.author = { $regex: author, $options: 'i' };

    const books = await Book.find(query);
    res.status(200).json(books);
  } catch (error) {
    next(error);
  }
};

// @desc    Get a book by ID
// @route   GET /books/:id
// @access  Public
const getBookById = async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id);
    
    if (book) {
      res.status(200).json(book);
    } else {
      res.status(404);
      throw new Error('Book not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Update book details
// @route   PUT /books/:id
// @access  Public
const updateBook = async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id);

    if (book) {
      const updatedBook = await Book.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true }
      );
      res.status(200).json(updatedBook);
    } else {
      res.status(404);
      throw new Error('Book not found');
    }
  } catch (error) {
    if (error.name === 'ValidationError') {
      res.status(400);
    }
    next(error);
  }
};

// @desc    Delete a book
// @route   DELETE /books/:id
// @access  Public
const deleteBook = async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id);

    if (book) {
      await Book.deleteOne({ _id: req.params.id });
      res.status(200).json({ message: 'Book removed successfully' });
    } else {
      res.status(404);
      throw new Error('Book not found');
    }
  } catch (error) {
    next(error);
  }
};

module.exports = {
  addBook,
  getBooks,
  searchBooks,
  getBookById,
  updateBook,
  deleteBook
};
