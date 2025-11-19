const mongoose = require('mongoose');

const PulseSchema = new mongoose.Schema({
  room: String,
  value: Number,
  timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Pulse', PulseSchema);
