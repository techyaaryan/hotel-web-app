const mongoose = require('mongoose');

const AppStateSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true },
    hotels: { type: Array, default: [] },
    rooms: { type: Array, default: [] },
    bookings: { type: Array, default: [] },
    users: { type: Array, default: [] },
  },
  { timestamps: true }
);

module.exports = mongoose.model('AppState', AppStateSchema);
