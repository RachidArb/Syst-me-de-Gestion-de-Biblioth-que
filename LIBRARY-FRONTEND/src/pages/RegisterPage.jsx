import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";
import AlertMessage from "../components/AlertMessage";

// Page d'inscription : envoie les données au backend et connecte automatiquement
function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Met à jour le champ du formulaire au fur et à mesure que l'utilisateur tape
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Envoie l'inscription, puis connecte et redirige selon le rôle
  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // Récupère le cookie CSRF (obligatoire pour Sanctum SPA)
      await api.get("/sanctum/csrf-cookie");

      // Envoie les données d'inscription
      await api.post("/register", form);

      // Récupère l'utilisateur créé et connecté
      const res = await api.get("/user");
      const user = res.data;

      // Stocke l'utilisateur pour les routes protégées
      localStorage.setItem("user", JSON.stringify(user));

      // Redirige selon le rôle
      if (user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/books");
      }
    } catch (err) {
      if (err.response && err.response.data && err.response.data.errors) {
        const messages = Object.values(err.response.data.errors).flat();
        setError(messages.join(" "));
      } else {
        setError("Erreur lors de l'inscription.");
      }
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>📚 Inscription</h2>
        
        <AlertMessage type="error" message={error} onClose={() => setError("")} />
        
        <form onSubmit={handleRegister}>
          <div className="form-group">
            <label>Nom</label>
            <input name="name" value={form.name} onChange={handleChange} required disabled={loading} />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input name="email" type="email" value={form.email} onChange={handleChange} required disabled={loading} />
          </div>
          <div className="form-group">
            <label>Mot de passe</label>
            <input name="password" type="password" value={form.password} onChange={handleChange} required disabled={loading} />
          </div>
          <div className="form-group">
            <label>Confirmer le mot de passe</label>
            <input name="password_confirmation" type="password" value={form.password_confirmation} onChange={handleChange} required disabled={loading} />
          </div>
          <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
            {loading && <span className="spinner spinner-small"></span>}
            S'inscrire
          </button>
        </form>
        <p className="auth-link">
          Déjà un compte ? <Link to="/login">Connexion</Link>
        </p>
      </div>
    </div>
  );
}

export default RegisterPage;
