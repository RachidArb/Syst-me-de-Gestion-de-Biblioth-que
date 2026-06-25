import { NavLink, Link, useNavigate } from "react-router-dom";
import api from "../api/axios";

// Barre de navigation : affiche les liens selon le rôle et gère la déconnexion
function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  // Déconnecte l'utilisateur côté serveur et côté client, puis redirige vers login
  const handleLogout = async () => {
    try {
      await api.post("/logout");
    } catch (err) {
      console.error(err);
    }
    localStorage.removeItem("user");
    navigate("/login");
  };

  // N'affiche rien si l'utilisateur n'est pas connecté
  if (!user) return null;

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">📚 Bibliothèque</Link>
      </div>
      <div className="navbar-links">
        {user.role === "admin" && (
          <>
            <NavLink to="/admin" end>Tableau de bord</NavLink>
            <NavLink to="/admin/books">Livres</NavLink>
            <NavLink to="/admin/reservations">Réservations</NavLink>
            <NavLink to="/admin/clients">Utilisateurs</NavLink>
          </>
        )}
        {user.role === "client" && (
          <>
            <NavLink to="/books">Livres</NavLink>
            <NavLink to="/my-reservations">Mes réservations</NavLink>
          </>
        )}
        <button onClick={handleLogout} className="btn btn-logout">
          Déconnexion
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
