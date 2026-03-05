const mongoose = require("mongoose");

const QuestionSchema = new mongoose.Schema({
  question: String,
  reponse: Boolean
});

module.exports = mongoose.model("Question", QuestionSchema);