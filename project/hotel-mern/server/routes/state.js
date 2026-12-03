const express = require('express');
const AppState = require('../models/AppState');

const router = express.Router();
const STATE_KEY = 'staymatch-main';

router.get('/', async (req, res) => {
  try {
    const doc = await AppState.findOne({ key: STATE_KEY }).lean();
    if (!doc) {
      return res.json({ empty: true });
    }
    res.json({
      empty: false,
      hotels: doc.hotels || [],
      rooms: doc.rooms || [],
      bookings: doc.bookings || [],
      users: doc.users || [],
      updatedAt: doc.updatedAt,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/', async (req, res) => {
  try {
    const { hotels, rooms, bookings, users } = req.body || {};
    const update = {};
    if (Array.isArray(hotels)) update.hotels = hotels;
    if (Array.isArray(rooms)) update.rooms = rooms;
    if (Array.isArray(bookings)) update.bookings = bookings;
    if (Array.isArray(users)) update.users = users;

    const doc = await AppState.findOneAndUpdate(
      { key: STATE_KEY },
      { $set: update },
      { upsert: true, new: true }
    ).lean();

    res.json({
      ok: true,
      updatedAt: doc.updatedAt,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
