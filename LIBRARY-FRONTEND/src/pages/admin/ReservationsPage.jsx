import { useState, useEffect } from "react";
import api from "../../api/axios";
import ReservationForm from "../../components/ReservationForm";
import AlertMessage from "../../components/AlertMessage";
import SkeletonTable from "../../components/SkeletonTable";
import ConfirmModal from "../../components/ConfirmModal";

// Page admin : CRUD complet des réservations avec liste déroulante livres et utilisateurs
function ReservationsPage() {
  const [reservations, setReservations] = useState([]);
  const [books, setBooks] = useState([]);
  const [users, setUsers] = useState([]);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [alert, setAlert] = useState(null);
  const [confirmModal, setConfirmModal] = useState({ isOpen: false, id: null });

  // Récupère toutes les réservations depuis l'API
  const fetchReservations = async () => {
    try {
      const res = await api.get("/reservations");
      setReservations(res.data);
    } catch (err) {
      console.error(err);
      setAlert({ type: "error", message: "Erreur lors du chargement des réservations." });
    }
  };

  // Récupère la liste des livres pour le formulaire
  const fetchBooks = async () => {
    try {
      const res = await api.get("/books");
      setBooks(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // Récupère la liste des clients pour le formulaire
  const fetchUsers = async () => {
    try {
      const res = await api.get("/clients");
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // Charge toutes les données nécessaires au montage du composant
  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true);
      await Promise.all([fetchReservations(), fetchBooks(), fetchUsers()]);
      setLoading(false);
    };
    fetchAll();
  }, []);

  // Ajoute une nouvelle réservation via l'API
  const handleAdd = async (data) => {
    setSubmitting(true);
    try {
      await api.post("/reservations", data);
      await fetchReservations();
      setShowForm(false);
      setAlert({ type: "success", message: "Réservation ajoutée avec succès." });
    } catch (err) {
      console.error(err);
      setAlert({ type: "error", message: "Erreur lors de l'ajout de la réservation." });
    } finally {
      setSubmitting(false);
    }
  };

  // Modifie une réservation existante via l'API
  const handleUpdate = async (data) => {
    setSubmitting(true);
    try {
      await api.put(`/reservations/${editing.id}`, data);
      await fetchReservations();
      setEditing(null);
      setAlert({ type: "success", message: "Réservation modifiée avec succès." });
    } catch (err) {
      console.error(err);
      setAlert({ type: "error", message: "Erreur lors de la modification de la réservation." });
    } finally {
      setSubmitting(false);
    }
  };

  // Ouvre la modale de confirmation avant suppression
  const requestDelete = (id) => {
    setConfirmModal({ isOpen: true, id });
  };

  // Supprime la réservation après confirmation
  const handleDeleteConfirm = async () => {
    const id = confirmModal.id;
    setDeletingId(id);
    try {
      await api.delete(`/reservations/${id}`);
      await fetchReservations();
      setAlert({ type: "success", message: "Réservation supprimée avec succès." });
    } catch (err) {
      console.error(err);
      setAlert({ type: "error", message: "Erreur lors de la suppression." });
    } finally {
      setDeletingId(null);
      setConfirmModal({ isOpen: false, id: null });
    }
  };

  // Cherche le titre du livre à partir de son ID
  const getBookTitle = (bookId) => {
    const book = books.find((b) => b.id === bookId);
    return book ? book.title : bookId;
  };

  return (
    <div className="page">
      <h1>📅 Gestion des Réservations</h1>

      {alert && (
        <AlertMessage 
          type={alert.type} 
          message={alert.message} 
          onClose={() => setAlert(null)} 
        />
      )}

      <ConfirmModal
        isOpen={confirmModal.isOpen}
        title="Confirmation d'annulation"
        message="Voulez-vous vraiment annuler cette réservation ?"
        loading={deletingId === confirmModal.id}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setConfirmModal({ isOpen: false, id: null })}
      />

      {!showForm && !editing && (
        <button className="btn btn-primary" onClick={() => setShowForm(true)} style={{ marginBottom: '20px' }}>
          + Ajouter une réservation
        </button>
      )}

      {showForm && (
        <ReservationForm
          books={books}
          users={users}
          onSubmit={handleAdd}
          onCancel={() => setShowForm(false)}
          loading={submitting}
        />
      )}

      {editing && (
        <ReservationForm
          reservation={editing}
          books={books}
          users={users.length > 0 ? users : null}
          onSubmit={handleUpdate}
          onCancel={() => setEditing(null)}
          loading={submitting}
        />
      )}

      {loading ? (
        <SkeletonTable columns={7} rows={4} />
      ) : (
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Client ID</th>
                <th>Livre</th>
                <th>Date réservation</th>
                <th>Date retour</th>
                <th>Prix total</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {reservations.map((r) => (
                <tr key={r.id}>
                  <td>{r.id}</td>
                  <td>{r.client_id}</td>
                  <td>{getBookTitle(r.book_id)}</td>
                  <td>{r.reserved_at}</td>
                  <td>{r.return_date}</td>
                  <td className="price">{r.total_price} DH</td>
                  <td>
                    <div className="action-buttons">
                      <button 
                        className="btn btn-small btn-secondary" 
                        onClick={() => { setEditing(r); setShowForm(false); window.scrollTo(0, 0); }}
                      >
                        Modifier
                      </button>
                      <button 
                        className="btn btn-small btn-danger" 
                        onClick={() => requestDelete(r.id)}
                      >
                        Supprimer
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {reservations.length === 0 && <p className="empty">Aucune réservation trouvée.</p>}
        </div>
      )}
    </div>
  );
}

export default ReservationsPage;
