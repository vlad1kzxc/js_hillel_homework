const express = require('express');
const { MongoClient, ObjectId } = require('mongodb');

const app = express();
app.use(express.json());

const MONGO_URI = 'mongodb+srv://qauto_user:Qauto2024!@cluster0.2tgkq7q.mongodb.net/';
const DB_NAME = 'qauto_db';

let db;

MongoClient.connect(MONGO_URI)
  .then(client => {
    db = client.db(DB_NAME);
    console.log('Connected to MongoDB Atlas');
    app.listen(3000, () => console.log('Server running on http://localhost:3000'));
  })
  .catch(err => {
    console.error('Connection failed:', err);
    process.exit(1);
  });

// ==================== CRUD ENDPOINTS ====================

// POST /action/insertOne — CREATE
app.post('/action/insertOne', async (req, res) => {
  try {
    const { collection, document } = req.body;
    // Convert $date strings to Date objects
    if (document.createdAt && document.createdAt.$date) {
      document.createdAt = new Date(document.createdAt.$date);
    }
    const result = await db.collection(collection).insertOne(document);
    res.status(201).json({ insertedId: result.insertedId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /action/findOne — READ ONE
app.post('/action/findOne', async (req, res) => {
  try {
    const { collection, filter } = req.body;
    const doc = await db.collection(collection).findOne(filter);
    res.status(200).json({ document: doc });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /action/find — READ MANY
app.post('/action/find', async (req, res) => {
  try {
    const { collection, filter, limit } = req.body;
    let cursor = db.collection(collection).find(filter || {});
    if (limit) cursor = cursor.limit(limit);
    const docs = await cursor.toArray();
    res.status(200).json({ documents: docs });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /action/updateOne — UPDATE
app.post('/action/updateOne', async (req, res) => {
  try {
    const { collection, filter, update } = req.body;
    const result = await db.collection(collection).updateOne(filter, update);
    res.status(200).json({
      matchedCount: result.matchedCount,
      modifiedCount: result.modifiedCount
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /action/deleteOne — DELETE
app.post('/action/deleteOne', async (req, res) => {
  try {
    const { collection, filter } = req.body;
    const result = await db.collection(collection).deleteOne(filter);
    res.status(200).json({ deletedCount: result.deletedCount });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
