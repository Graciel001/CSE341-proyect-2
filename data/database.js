const { MongoClient } = require('mongodb');
require('dotenv').config();

let db;

const initDb = (callback) => {
  if (db) return callback(null, db);

  MongoClient.connect(process.env.MONGODB_URI)
    .then((client) => {
      db = client.db();
      console.log("Connected to MongoDB");
      callback(null, db);
    })
    .catch((err) => callback(err));
};

const getDatabase = () => {
  if (!db) throw new Error("Database not initialized");
  return db;
};

module.exports = { initDb, getDatabase };
