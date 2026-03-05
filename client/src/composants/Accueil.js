import { useState } from 'react';
function Accueil({ surRejoindre }) {

  const [nom, setNom] = useState('');
  
  const gererRejoindre = () => {
    if (nom.trim() === '') return;
    surRejoindre(nom);
  };

  return (
     <div className='conteneur-jeu'>
    <div className='carte'>

      <h1 className='titre'>Jeu Questionnaire</h1>

      <div className='boutons-reponse'>
        <input
          type='text'
          placeholder='Entre ton prénom'
          value={nom}
          onChange={(e) => setNom(e.target.value)}
          style={{
            padding: '12px',
            borderRadius: '6px',
            border: '1px solid #555',
            background: '#000',
            color: '#fff',
            fontSize: '16px',
            width: '220px'
          }}
        />
        <button className='bouton' onClick={gererRejoindre}>
          Rejoindre
        </button>
      </div>

    </div>
  </div>
  );
}
export default Accueil