const mongoose = require('mongoose');

const QuestionSchema = new mongoose.Schema({
  room: String,
  question: String,
  timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Question', QuestionSchema);
