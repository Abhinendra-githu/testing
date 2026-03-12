const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Book title is required']
  },
  author: {
    type: String,
    required: [true, 'Author Name is required']
  },
  ISBN: {
    type: String,
    required: [true, 'ISBN is required'],
    unique: true
  },
  genre: {
    type: String,
    required: [true, 'Genre is required']
  },
  publisher: {
    type: String,
    required: [true, 'Publisher is required']
  },
  publicationYear: {
    type: Number
  },
  totalCopies: {
    type: Number,
    required: [true, 'Total copies is required'],
    min: [1, 'Total copies must be positive']
  },
  availableCopies: {
    type: Number,
    default: function() {
      // defaults to totalCopies upon creation
      return this.totalCopies;
    }
  },
  shelfLocation: {
    type: String
  },
  bookType: {
    type: String,
    enum: ['Reference', 'Circulating'],
    default: 'Circulating'
  },
  status: {
    type: String,
    enum: ['Available', 'Checked Out'],
    default: 'Available'
  }
}, {
  timestamps: true
});

const Book = mongoose.model('Book', bookSchema);

module.exports = Book;
