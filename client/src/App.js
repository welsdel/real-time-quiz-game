import { useState } from 'react';
import Accueil from './composants/Accueil';
import Jeu     
from './composants/Jeu';
function App() {

  const [nomJoueur, setNomJoueur] = useState(null);
return (
<>

{!nomJoueur ? (
<Accueil surRejoindre={setNomJoueur} />
) : (
<Jeu nom={nomJoueur} />
)}
</>
);
}
export default App