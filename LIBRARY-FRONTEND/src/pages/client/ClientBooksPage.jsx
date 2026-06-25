import { useState, useEffect } from "react";
import api from "../../api/axios";
import AlertMessage from "../../components/AlertMessage";
import SkeletonCard from "../../components/SkeletonCard";

// Page client : affiche tous les livres et permet de réserver avec dates
function ClientBooksPage() {
  const [books, setBooks] = useState([]);
  const [reserving, setReserving] = useState(null);
  const [form, setForm] = useState({ reserved_at: "", return_date: "" });
  
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [alert, setAlert] = useState(null);

  const user = JSON.parse(localStorage.getItem("user"));

  // Charge la liste des livres au montage du composant
  useEffect(() => {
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
    fetchBooks();
  }, []);

  // Met à jour les champs du formulaire de réservation
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Envoie la réservation au backend (client_id, book_id, dates)
  const handleReserve = async (bookId) => {
    setSubmitting(true);
    setAlert(null);
    try {
      await api.post("/reservations", {
        client_id: user.id,
        book_id: bookId,
        reserved_at: form.reserved_at,
        return_date: form.return_date,
      });
      
      setAlert({ type: "success", message: "Réservation effectuée avec succès !" });
      setReserving(null);
      setForm({ reserved_at: "", return_date: "" });
    } catch (err) {
      console.error(err);
      if (err.response && err.response.data && err.response.data.message) {
        setAlert({ type: "error", message: "Erreur : " + err.response.data.message });
      } else {
        setAlert({ type: "error", message: "Erreur lors de la réservation." });
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page">
      <h1>📖 Livres disponibles</h1>

      {alert && (
        <AlertMessage 
          type={alert.type} 
          message={alert.message} 
          onClose={() => setAlert(null)} 
        />
      )}

      {loading ? (
        <SkeletonCard count={8} />
      ) : (
        <>
          <div className="books-grid">
            {books.map((book) => (
              <div key={book.id} className="book-card">
                {book.image && (
                  <img
                    src={book.image === "default-book.png" ? "https://via.placeholder.com/150x200?text=Livre" : book.image}
                    alt={book.title}
                    className="book-image"
                  />
                )}
                <h3>{book.title}</h3>
                <p><strong>Auteur :</strong> {book.author}</p>
                <p><strong>ISBN :</strong> {book.ISBN || book.isbn}</p>
                <p><strong>Quantité :</strong> {book.quantity}</p>
                <p className="price"><strong>Prix/jour :</strong> {book.price_per_day} DH</p>

                <div className="book-card-actions">
                  {reserving === book.id ? (
                    <div className="reserve-form">
                      <div className="form-group">
                        <label>Date de réservation</label>
                        <input type="date" name="reserved_at" value={form.reserved_at} onChange={handleChange} required disabled={submitting} />
                      </div>
                      <div className="form-group">
                        <label>Date de retour</label>
                        <input type="date" name="return_date" value={form.return_date} onChange={handleChange} required disabled={submitting} />
                      </div>
                      <div className="form-actions">
                        <button className="btn btn-primary" onClick={() => handleReserve(book.id)} disabled={submitting}>
                          {submitting && <span className="spinner spinner-small"></span>}
                          Confirmer
                        </button>
                        <button className="btn btn-secondary" onClick={() => setReserving(null)} disabled={submitting}>
                          Annuler
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button className="btn btn-primary btn-full" onClick={() => { setReserving(book.id); setAlert(null); }}>
                      Réserver
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {books.length === 0 && <p className="empty">Aucun livre disponible.</p>}
        </>
      )}
    </div>
  );
}

export default ClientBooksPage;
