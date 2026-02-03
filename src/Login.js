import { useState } from "react";
import axios from "axios";

export default function Login({ setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const API_URL = "";

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(API_URL, { email, password });

      if (res.data.success) {
        setUser(res.data.user);
        setMessage("Connexion réussie");
      } else {
        setMessage(res.data.message);
      }
    } catch (err) {
      setMessage("Erreur serveur");
    }
  };

  return (
    <div>
      <h1>Bienvenue</h1>

      <form onSubmit={handleSubmit}>
        email:<input type="text"value={email}onChange={(e) => setEmail(e.target.value)}required/>
        password:<input type="password" value={password} onChange={(e) => setPassword(e.target.value)}required/>
        <button type="submit">Connexion</button>
      </form>
        <p>{message}</p>
    </div>
  );
}
