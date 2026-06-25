import { useState, useEffect } from "react";
import api from "../../api/axios";
import AlertMessage from "../../components/AlertMessage";
import SkeletonTable from "../../components/SkeletonTable";
import ConfirmModal from "../../components/ConfirmModal";

// Page client : affiche les réservations du client connecté et permet d'annuler
function MyReservationsPage() {
  const [reservations, setReservations] = useState([]);
  const [books, setBooks] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));
  
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const [alert, setAlert] = useState(null);
  const [confirmModal, setConfirmModal] = useState({ isOpen: false, id: null });

  // Récupère les réservations et les livres, puis filtre celles du client connecté
  const fetchData = async () => {
    setLoading(true);
    try {
      const [resReservations, resBooks] = await Promise.all([
        api.get("/reservations"),
        api.get("/books"),
      ]);
      const myReservations = resReservations.data.filter(
        (r) => r.client_id === user.id
      );
      setReservations(myReservations);
      setBooks(resBooks.data);
    } catch (err) {
      console.error(err);
      setAlert({ type: "error", message: "Erreur lors du chargement de vos réservations." });
    } finally {
      setLoading(false);
    }
  };

  // Charge les données au montage du composant
  useEffect(() => {
    fetchData();
  }, []);

  // Ouvre la modale de confirmation avant annulation
  const requestCancel = (id) => {
    setConfirmModal({ isOpen: true, id });
  };

  // Annule la réservation après confirmation et rafraîchit les données
  const handleCancelConfirm = async () => {
    const id = confirmModal.id;
    setDeletingId(id);
    try {
      await api.delete(`/reservations/${id}`);
      await fetchData();
      setAlert({ type: "success", message: "Réservation annulée avec succès." });
    } catch (err) {
      console.error(err);
      setAlert({ type: "error", message: "Erreur lors de l'annulation." });
    } finally {
      setDeletingId(null);
      setConfirmModal({ isOpen: false, id: null });
    }
  };

  // Cherche le titre d'un livre à partir de son ID
  const getBookTitle = (bookId) => {
    const book = books.find((b) => b.id === bookId);
    return book ? book.title : bookId;
  };

  return (
    <div className="page">
      <h1>📋 Mes Réservations</h1>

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
        onConfirm={handleCancelConfirm}
        onCancel={() => setConfirmModal({ isOpen: false, id: null })}
      />

      {loading ? (
        <SkeletonTable columns={6} rows={4} />
      ) : (
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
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
                  <td>{getBookTitle(r.book_id)}</td>
                  <td>{r.reserved_at}</td>
                  <td>{r.return_date}</td>
                  <td className="price">{r.total_price} DH</td>
                  <td>
                    <button className="btn btn-small btn-danger" onClick={() => requestCancel(r.id)}>
                      Annuler
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {reservations.length === 0 && <p className="empty">Vous n'avez aucune réservation.</p>}
        </div>
      )}
    </div>
  );
}

export default MyReservationsPage;
