const mongodb = require('../data/database');
const bookSchema = require("../validation/books");
const { ObjectId } = require('mongodb');

// GET ALL
const getAll = async (req, res) => {
  try {
    const db = mongodb.getDatabase();
    const books = await db.collection('books').find().toArray();
    res.status(200).json(books);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET ONE
const getSingle = async (req, res) => {
  try {
    const id = new ObjectId(req.params.id);
    const db = mongodb.getDatabase();
    const book = await db.collection('books').findOne({ _id: id });

    if (!book) return res.status(404).json({ error: 'Book not found' });

    res.status(200).json(book);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// CREATE
const createBook = async (req, res) => {
  try {
    const { error } = bookSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ message: error.details[0].message });
    }

    const db = mongodb.getDatabase();
    const result = await db.collection('books').insertOne(req.body);

    res.status(201).json({
      message: "Book created",
      bookId: result.insertedId
    });
  } catch (err) {
    res.status(500).json({ message: "Error creating book", err });
  }
};

// UPDATE
const updateBook = async (req, res) => {
  try {
    const id = new ObjectId(req.params.id);

    const { error } = bookSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ message: error.details[0].message });
    }

    const db = mongodb.getDatabase();
    const result = await db.collection('books').replaceOne(
      { _id: id },
      req.body
    );

    if (result.modifiedCount === 0) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.status(200).json({ message: "Book updated" });
  } catch (err) {
    res.status(500).json({ message: "Error updating book", err });
  }
};

// DELETE
const deleteBook = async (req, res) => {
  try {
    const id = new ObjectId(req.params.id);
    const db = mongodb.getDatabase();
    const result = await db.collection('books').deleteOne({ _id: id });

    if (result.deletedCount === 0) {
      return res.status(404).json({ error: "Book not found" });
    }

    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getAll, getSingle, createBook, updateBook, deleteBook };
