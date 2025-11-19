const mongoose = require('mongoose');

const KudosSchema = new mongoose.Schema({
  room: String,
  sender: String,
  message: String,
  timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Kudos', KudosSchema);
