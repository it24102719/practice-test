const mongoose = require('mongoose');
const express = require('express');
const router = express.Router();

const ItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  quantity: { type: Number, default: 1 },
  price: { type: Number, default: 0 },
  company: { type: String, default: '' }
});

const Item = mongoose.model('Item', ItemSchema);

// GET all items
router.get('/items', async (req, res, next) => {
  try {
    const items = await Item.find();
    res.json(items);
  } catch (err) {
    next(err);
  }
});

// POST new item
router.post('/items', async (req, res, next) => {
  try {
    const newItem = new Item(req.body);
    await newItem.save();
    res.status(201).json(newItem);
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ error: err.message });
    }

    next(err);
  }
});

module.exports = router;