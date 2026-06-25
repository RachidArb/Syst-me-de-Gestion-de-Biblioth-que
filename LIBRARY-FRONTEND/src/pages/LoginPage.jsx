import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import AlertMessage from "../components/AlertMessage";

// Page de connexion : CSRF cookie + login + redirection selon le rôle
function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Envoie les identifiants au backend et redirige selon le rôle de l'utilisateur
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // Récupère le cookie CSRF (obligatoire pour Sanctum SPA)
      await api.get("/sanctum/csrf-cookie");

      // Envoie email + mot de passe pour la connexion
      await api.post("/login", { email, password });

      // Récupère les infos de l'utilisateur connecté
      const res = await api.get("/user");
      const user = res.data;

      // Stocke l'utilisateur dans localStorage pour les routes protégées
      localStorage.setItem("user", JSON.stringify(user));

      // Redirige vers admin ou livres selon le rôle
      if (user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/books");
      }
    } catch (err) {
      setError("Email ou mot de passe incorrect.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>📚 Connexion</h2>
        
        <AlertMessage type="error" message={error} onClose={() => setError("")} />
        
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={loading}
            />
          </div>
          <div className="form-group">
            <label>Mot de passe</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={loading}
            />
          </div>
          <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
            {loading && <span className="spinner spinner-small"></span>}
            Se connecter
          </button>
        </form>
      </div>
    </div>
  );
}

export default LoginPage;
