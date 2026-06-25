import { useState, useEffect } from "react";
import api from "../../api/axios";
import BookForm from "../../components/BookForm";
import AlertMessage from "../../components/AlertMessage";
import SkeletonTable from "../../components/SkeletonTable";
import ConfirmModal from "../../components/ConfirmModal";

// Page admin : CRUD complet des livres avec tableau, formulaire et confirmation
function BooksPage() {
  const [books, setBooks] = useState([]);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [alert, setAlert] = useState(null);
  const [confirmModal, setConfirmModal] = useState({ isOpen: false, id: null });

  // Récupère tous les livres depuis l'API
  const fetchBooks = async () => {
    setLoading(true);
    try {
      const res = await api.get("/books");
      setBooks(res.data);
    } catch (err) {
      console.error(err);
      setAlert({ type: "error", message: "Erreur lors du chargement des livres." });
    } finally {
      setLoading(false);
    }
  };

  // Charge les livres au montage du composant
  useEffect(() => {
    fetchBooks();
  }, []);

  // Ajoute un nouveau livre via l'API puis rafraîchit la liste
  const handleAdd = async (data) => {
    setSubmitting(true);
    try {
      await api.post("/books", data);
      await fetchBooks();
      setShowForm(false);
      setAlert({ type: "success", message: "Livre ajouté avec succès." });
    } catch (err) {
      console.error(err);
      setAlert({ type: "error", message: "Erreur lors de l'ajout du livre." });
    } finally {
      setSubmitting(false);
    }
  };

  // Modifie un livre existant via l'API puis rafraîchit la liste
  const handleUpdate = async (data) => {
    setSubmitting(true);
    try {
      await api.put(`/books/${editing.id}`, data);
      await fetchBooks();
      setEditing(null);
      setAlert({ type: "success", message: "Livre modifié avec succès." });
    } catch (err) {
      console.error(err);
      setAlert({ type: "error", message: "Erreur lors de la modification du livre." });
    } finally {
      setSubmitting(false);
    }
  };

  // Ouvre la modale de confirmation avant suppression
  const requestDelete = (id) => {
    setConfirmModal({ isOpen: true, id });
  };

  // Supprime le livre après confirmation et rafraîchit la liste
  const handleDeleteConfirm = async () => {
    const id = confirmModal.id;
    setDeletingId(id);
    try {
      await api.delete(`/books/${id}`);
      await fetchBooks();
      setAlert({ type: "success", message: "Livre supprimé avec succès." });
    } catch (err) {
      console.error(err);
      setAlert({ type: "error", message: "Erreur lors de la suppression." });
    } finally {
      setDeletingId(null);
      setConfirmModal({ isOpen: false, id: null });
    }
  };

  return (
    <div className="page">
      <h1>📖 Gestion des Livres</h1>

      {alert && (
        <AlertMessage 
          type={alert.type} 
          message={alert.message} 
          onClose={() => setAlert(null)} 
        />
      )}

      <ConfirmModal
        isOpen={confirmModal.isOpen}
        title="Confirmation de suppression"
        message="Voulez-vous vraiment supprimer ce livre ?"
        loading={deletingId === confirmModal.id}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setConfirmModal({ isOpen: false, id: null })}
      />

      {!showForm && !editing && (
        <button className="btn btn-primary" onClick={() => setShowForm(true)} style={{ marginBottom: '20px' }}>
          + Ajouter un livre
        </button>
      )}

      {showForm && (
        <BookForm onSubmit={handleAdd} onCancel={() => setShowForm(false)} loading={submitting} />
      )}

      {editing && (
        <BookForm book={editing} onSubmit={handleUpdate} onCancel={() => setEditing(null)} loading={submitting} />
      )}

      {loading ? (
        <SkeletonTable columns={7} rows={5} />
      ) : (
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Titre</th>
                <th>Auteur</th>
                <th>ISBN</th>
                <th>Quantité</th>
                <th>Prix/jour</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {books.map((book) => (
                <tr key={book.id}>
                  <td>{book.id}</td>
                  <td>{book.title}</td>
                  <td>{book.author}</td>
                  <td>{book.ISBN || book.isbn}</td>
                  <td>{book.quantity}</td>
                  <td className="price">{book.price_per_day} DH</td>
                  <td>
                    <div className="action-buttons">
                      <button 
                        className="btn btn-small btn-secondary" 
                        onClick={() => { setEditing(book); setShowForm(false); window.scrollTo(0, 0); }}
                      >
                        Modifier
                      </button>
                      <button 
                        className="btn btn-small btn-danger" 
                        onClick={() => requestDelete(book.id)}
                      >
                        Supprimer
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {books.length === 0 && <p className="empty">Aucun livre trouvé.</p>}
        </div>
      )}
    </div>
  );
}

export default BooksPage;
