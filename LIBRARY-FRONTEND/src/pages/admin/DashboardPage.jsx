import { Link } from "react-router-dom";

// Dashboard admin : affiche 3 cartes liens vers la gestion des livres, réservations et utilisateurs
function DashboardPage() {
  return (
    <div className="page">
      <h1>Tableau de bord</h1>
      <div className="dashboard-cards">
        <Link to="/admin/books" className="dashboard-card">
          <span className="dashboard-icon">📖</span>
          <h3>Livres</h3>
          <p>Gérer les livres</p>
        </Link>
        <Link to="/admin/reservations" className="dashboard-card">
          <span className="dashboard-icon">📅</span>
          <h3>Réservations</h3>
          <p>Gérer les réservations</p>
        </Link>
        <Link to="/admin/clients" className="dashboard-card">
          <span className="dashboard-icon">👥</span>
          <h3>Utilisateurs</h3>
          <p>Gérer les utilisateurs</p>
        </Link>
      </div>
    </div>
  );
}

export default DashboardPage;
