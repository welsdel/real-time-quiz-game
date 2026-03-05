const express = require("express");
const http = require("http");
const cors = require("cors");
const mongoose = require("mongoose");
const { Server } = require("socket.io");

const Question = require("./models/Question");

const app = express();   // ✅ renommé correctement
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/quizdb")
  .then(() => console.log("MongoDB connecté"))
  .catch(err => console.log(err));

const server = http.createServer(app);  // ✅ utilise app

const io = new Server(server, {
  cors: { origin: "*" }
});

let joueurs = [];
let questionActuelle = null;
let reponses = [];
let partieCommencee = false;

io.on("connection", (socket) => {   // ✅ "connection" pas "connexion"

  socket.on("rejoindreLaPartie", async (nom) => {

    if (!joueurs.find(j => j.id === socket.id)) {
      joueurs.push({ id: socket.id, nom: nom });
    }

    console.log("Joueurs actifs :", joueurs.map(j => j.nom).join(" - "));

    await verifierEtDemarrerPartie();
  });

  socket.on("soumettreReponse", (donnees) => {

    reponses.push({
      idJoueur: socket.id,
      reponse: donnees.reponse,
      temps: donnees.temps
    });

    if (reponses.length === 2) {
      calculerGagnant();
    }
  });

});

async function verifierEtDemarrerPartie() {

  const socketsConnectes = io.sockets.sockets.size;

  if (socketsConnectes >= 2 && joueurs.length >= 2 && !partieCommencee) {
    partieCommencee = true;
    await demarrerPartie();
  }
}

async function demarrerPartie() {

  const toutesLesQuestions = await Question.find();
  if (!toutesLesQuestions.length) return;

  questionActuelle =
    toutesLesQuestions[Math.floor(Math.random() * toutesLesQuestions.length)];

  io.emit("nouvelleQuestion", {
    question: questionActuelle.question
  });

  reponses = [];
}

function calculerGagnant() {

  const joueursBonneReponse = reponses.filter(
    r => r.reponse === questionActuelle.reponse
  );

  if (!joueursBonneReponse.length) {

    joueurs.forEach(joueur => {
      io.to(joueur.id).emit("resultatPartie", {
        bonneReponse: questionActuelle.reponse,
        gagnant: null,
        message: "Aucun joueur n'a trouvé la bonne réponse."
      });
    });

  } else {

    const plusRapide =
      joueursBonneReponse.sort((a, b) => a.temps - b.temps)[0];

    const gagnant =
      joueurs.find(j => j.id === plusRapide.idJoueur);

    joueurs.forEach(joueur => {

      if (joueur.id === gagnant.id) {
        io.to(joueur.id).emit("resultatPartie", {
          bonneReponse: questionActuelle.reponse,
          gagnant: true,
          temps: plusRapide.temps,
          message: "Bravo ! Vous avez gagné la partie !"
        });
      } else {
        io.to(joueur.id).emit("resultatPartie", {
          bonneReponse: questionActuelle.reponse,
          gagnant: false,
          message: "Mauvaise réponse ! Vous avez perdu."
        });
      }

    });
  }

  joueurs = [];
  reponses = [];
  partieCommencee = false;
}

server.listen(4001, () => {   
  console.log("Serveur démarré sur le port 4001");
});