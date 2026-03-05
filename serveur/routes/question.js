const express  = require('express');
const Question = require('../modeles/Question');
const routeur = express.Router();


routeur.get('/', async (req, res) => {
  const questions = await Question.find();
  res.json(questions);
});

routeur.post('/ajouter', async (req, res) => {
  const nouvelleQuestion = new Question(req.body);
  await nouvelleQuestion.save();
  res.json('Question ajoutée');
});


routeur.put('/modifier/:id', async (req, res) => {
  await Question.findByIdAndUpdate(req.params.id, req.body);
  res.json('Question modifiée');
});
module.exports = routeur;
