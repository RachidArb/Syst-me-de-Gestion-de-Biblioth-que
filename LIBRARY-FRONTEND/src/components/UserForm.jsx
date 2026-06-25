import { useState, useEffect } from "react";

// Formulaire d'ajout/modification d'un utilisateur avec nom, email, mot de passe et rôle
function UserForm({ user, onSubmit, onCancel, loading = false }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "client",
  });

  // Remplit le formulaire avec les données de l'utilisateur en cas de modification
  useEffect(() => {
    if (user) {
      setForm({
        name: user.name || "",
        email: user.email || "",
        password: "",
        role: user.role || "client",
      });
    }
  }, [user]);

  // Met à jour le champ modifié dans le state
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Soumet le formulaire et réinitialise si c'est un nouvel utilisateur
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    if (!user) {
      setForm({ name: "", email: "", password: "", role: "client" });
    }
  };

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit} className="form">
        <h3>{user ? "Modifier l'utilisateur" : "Ajouter un utilisateur"}</h3>
        <div className="form-group">
          <label>Nom</label>
          <input name="name" value={form.name} onChange={handleChange} required disabled={loading} />
        </div>
        <div className="form-group">
          <label>Email</label>
          <input name="email" type="email" value={form.email} onChange={handleChange} required disabled={loading} />
        </div>
        <div className="form-group">
          <label>Mot de passe {user && "(Laisser vide pour ne pas modifier)"}</label>
          <input name="password" type="password" value={form.password} onChange={handleChange} required={!user} disabled={loading} />
        </div>
        <div className="form-group">
          <label>Rôle</label>
          <select name="role" value={form.role} onChange={handleChange} required disabled={loading}>
            <option value="client">Client</option>
            <option value="admin">Administrateur</option>
          </select>
        </div>
        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading && <span className="spinner spinner-small"></span>}
            {user ? "Modifier" : "Ajouter"}
          </button>
          {onCancel && (
            <button type="button" className="btn btn-secondary" onClick={onCancel} disabled={loading}>
              Annuler
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default UserForm;
