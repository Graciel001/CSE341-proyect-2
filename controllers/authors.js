// controllers/authors.js
const authorSchema = require("../validation/authors");


const authors = [
  { id: 1, name: "Stephen King", country: "USA" },
  { id: 2, name: "J.K. Rowling", country: "UK" }
];

// GET all authors
const getAuthors = (req, res) => {
  try {
    res.status(200).json(authors);
  } catch (error) {
    res.status(500).json({ message: "Error getting authors", error });
  }
};

// GET author by ID
const getAuthorById = (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const author = authors.find(a => a.id === id);

    if (!author) {
      return res.status(404).json({ message: "Author not found" });
    }

    res.status(200).json(author);
  } catch (error) {
    res.status(500).json({ message: "Error getting author", error });
  }
};

// POST author
const createAuthor = (req, res) => {
  try {
    const { error } = authorSchema.validate(req.body);

    if (error) {
      return res.status(400).json({ message: error.details[0].message });
    }

    const newAuthor = {
      id: authors.length + 1,
      ...req.body
    };

    authors.push(newAuthor);
    res.status(201).json(newAuthor);
  } catch (err) {
    res.status(500).json({ message: "Error creating author", err });
  }
};

// PUT author
const updateAuthor = (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const index = authors.findIndex(a => a.id === id);

    if (index === -1) {
      return res.status(404).json({ message: "Author not found" });
    }

    const { error } = authorSchema.validate(req.body);

    if (error) {
      return res.status(400).json({ message: error.details[0].message });
    }

    authors[index] = { id, ...req.body };
    res.status(200).json(authors[index]);
  } catch (err) {
    res.status(500).json({ message: "Error updating author", err });
  }
};

// DELETE author
const deleteAuthor = (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const index = authors.findIndex(a => a.id === id);

    if (index === -1) {
      return res.status(404).json({ message: "Author not found" });
    }

    const removed = authors.splice(index, 1);
    res.status(200).json(removed[0]);
  } catch (error) {
    res.status(500).json({ message: "Error deleting author", error });
  }
};

module.exports = {
  getAuthors,
  getAuthorById,
  createAuthor,
  updateAuthor,
  deleteAuthor
};
