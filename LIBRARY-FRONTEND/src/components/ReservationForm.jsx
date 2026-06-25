import { useState, useEffect } from "react";

// Formulaire d'ajout/modification d'une réservation avec sélection client, livre et dates
function ReservationForm({ reservation, books, users, onSubmit, onCancel, loading = false }) {
  const [form, setForm] = useState({
    client_id: "",
    book_id: "",
    reserved_at: "",
    return_date: "",
  });

  // Remplit le formulaire avec les données de la réservation en cas de modification
  useEffect(() => {
    if (reservation) {
      setForm({
        client_id: reservation.client_id || "",
        book_id: reservation.book_id || "",
        reserved_at: reservation.reserved_at || "",
        return_date: reservation.return_date || "",
      });
    }
  }, [reservation]);

  // Met à jour le champ modifié dans le state
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Soumet le formulaire et réinitialise si c'est une nouvelle réservation
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    if (!reservation) {
      setForm({ client_id: "", book_id: "", reserved_at: "", return_date: "" });
    }
  };

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit} className="form">
        <h3>{reservation ? "Modifier la réservation" : "Ajouter une réservation"}</h3>

        {users && (
          <div className="form-group">
            <label>Client</label>
            <select name="client_id" value={form.client_id} onChange={handleChange} required disabled={loading}>
              <option value="">-- Choisir un client --</option>
              {users.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name} ({u.email})
                </option>
              ))}
            </select>
          </div>
        )}

        {books && (
          <div className="form-group">
            <label>Livre</label>
            <select name="book_id" value={form.book_id} onChange={handleChange} required disabled={loading}>
              <option value="">-- Choisir un livre --</option>
              {books.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.title}
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="form-group">
          <label>Date de réservation</label>
          <input type="date" name="reserved_at" value={form.reserved_at} onChange={handleChange} required disabled={loading} />
        </div>
        <div className="form-group">
          <label>Date de retour</label>
          <input type="date" name="return_date" value={form.return_date} onChange={handleChange} required disabled={loading} />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading && <span className="spinner spinner-small"></span>}
            {reservation ? "Modifier" : "Réserver"}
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

export default ReservationForm;
