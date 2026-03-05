import { useState, useEffect } from 'react';
import io from 'socket.io-client';

const socket = io('http://localhost:4001', {
  autoConnect: false  
});

function Jeu({ nom }) {
  const [question,       setQuestion]      = useState(null);
  const [resultat,       setResultat]      = useState(null);
  const [heureDebut,     setHeureDebut]    = useState(null);
  const [aRepondu,       setARepondu]      = useState(false);
  
   useEffect(() => {
    socket.connect();
    socket.emit('rejoindreLaPartie', nom);
    socket.on('nouvelleQuestion', (donnees) => {
      setQuestion(donnees.question);
      setHeureDebut(Date.now()); 
      setResultat(null);         
      setARepondu(false);        
    });
    
    socket.on('resultatPartie', (donnees) => {
      setResultat(donnees);
    });
  }, [nom]);

   const envoyerReponse = (reponse) => {
    if (aRepondu) return;
    const tempsReponse = Date.now() - heureDebut;
    socket.emit('soumettreReponse', {
      reponse: reponse,
      temps:   tempsReponse
    });
    setARepondu(true); 
  };



   return (
    <div className='conteneur-jeu'>
      <div className='carte'>
        <h2 className='titre'>Question</h2>
        <div className='boite-question'>
          {question ? question : 'En attente d\'un autre joueur...'}
        </div>
        {question && (
          <div className='boutons-reponse'>
            <button
              className='bouton'
              onClick={() => envoyerReponse(true)}
              disabled={aRepondu}
            >
              Vrai
            </button>
            <button
              className='bouton'
              onClick={() => envoyerReponse(false)}
              disabled={aRepondu}
            >
              Faux
            </button>
          </div>
        )}
        {resultat && (
          <div className='boite-resultat'>
            <h3>Bonne réponse : {resultat.bonneReponse ? 'Vrai' : 'Faux'}</h3>
            {resultat.gagnant === true && (
              <>
                <p className='victoire'>Bravo ! Vous avez gagné !</p>
                <p>Temps de réponse : {resultat.temps} ms</p>
              </>
            )}
            {resultat.gagnant === false && (
              <p className='defaite'>Mauvaise réponse ! Vous avez perdu.</p>
            )}
            {resultat.gagnant === null && (
              <p>Aucun gagnant pour cette question.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
export default Jeu;