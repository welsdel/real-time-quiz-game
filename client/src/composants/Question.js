
import { useEffect, useState } from "react";
import axios from "axios";

function QuestionForm() {
  const [question, setQuestion] = useState("");
  const [reponse, setReponse] = useState(true);
  const [questions, setQuestions] = useState([]);
  const [editId, setEditId] = useState(null);

  const chargerQuestions = async () => {
    const res = await axios.get("http://localhost:4000/questions");
    setQuestions(res.data);
  };

  useEffect(() => {
    chargerQuestions();
  }, []);

  const envoyer = async () => {
    if (question === "") return;

    if (editId) {
      await axios.put(
        "http://localhost:4000/questions/update/" + editId,
        { question, reponse }
      );
      setEditId(null);
    } else {
      await axios.post(
        "http://localhost:4000/questions/add",
        { question, reponse }
      );
    }

    setQuestion("");
    setReponse(true);
    chargerQuestions();
  };

  const modifier = (item) => {
    setQuestion(item.question);
    setReponse(item.reponse);
    setEditId(item._id);
  };

  



  return (
  <div className="page">
    <h1>Jeu Vrai ou Faux</h1>

   
    <div className="form">
      <input
        placeholder="Question"
        value={question}
        onChange={e => setQuestion(e.target.value)}
      />

      <select
        value={reponse}
        onChange={e => setReponse(e.target.value === "true")}
      >
        <option value="true">Vrai</option>
        <option value="false">Faux</option>
      </select>

      <button onClick={envoyer}>
        {editId ? "Mettre à jour" : "Ajouter"}
      </button>
    </div>

    
    <div className="liste">
      {questions.map(item => (
        <div className="question-card" key={item._id}>
          <div className="question-texte">
            {item.question} ({item.reponse ? "Vrai" : "Faux"})
          </div>

          <div className="actions">
            <button onClick={() => modifier(item)}>Modifier</button>
          </div>
        </div>
      ))}
    </div>
  </div>
);
}

export default QuestionForm;