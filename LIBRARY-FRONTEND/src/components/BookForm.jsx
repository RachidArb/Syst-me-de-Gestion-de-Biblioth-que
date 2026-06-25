import { useState, useEffect } from "react";

// Formulaire d'ajout/modification d'un livre avec tous les champs (titre, auteur, ISBN, quantité, prix, image)
function BookForm({ book, onSubmit, onCancel, loading = false }) {
  const [form, setForm] = useState({
    title: "",
    author: "",
    isbn: "",
    quantity: 1,
    price_per_day: 0,
    image: "",
  });

  // Remplit le formulaire avec les données du livre en cas de modification
  useEffect(() => {
    if (book) {
      setForm({
        title: book.title || "",
        author: book.author || "",
        isbn: book.ISBN || book.isbn || "",
        quantity: book.quantity || 1,
        price_per_day: book.price_per_day || 0,
        image: book.image || "",
      });
    }
  }, [book]);

  // Met à jour le champ modifié dans le state
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Soumet le formulaire (ajout ou modification) et réinitialise si c'est un ajout
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    if (!book) {
      setForm({ title: "", author: "", isbn: "", quantity: 1, price_per_day: 0, image: "" });
    }
  };

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit} className="form">
        <h3>{book ? "Modifier le livre" : "Ajouter un livre"}</h3>
        <div className="form-group">
          <label>Titre</label>
          <input name="title" value={form.title} onChange={handleChange} required disabled={loading} />
        </div>
        <div className="form-group">
          <label>Auteur</label>
          <input name="author" value={form.author} onChange={handleChange} required disabled={loading} />
        </div>
        <div className="form-group">
          <label>ISBN</label>
          <input name="isbn" value={form.isbn} onChange={handleChange} required disabled={loading} />
        </div>
        <div className="form-group">
          <label>Quantité</label>
          <input name="quantity" type="number" value={form.quantity} onChange={handleChange} required disabled={loading} />
        </div>
        <div className="form-group">
          <label>Prix / jour (DH)</label>
          <input name="price_per_day" type="number" step="0.01" value={form.price_per_day} onChange={handleChange} required disabled={loading} />
        </div>
        <div className="form-group">
          <label>Image (URL)</label>
          <input name="image" value={form.image} onChange={handleChange} disabled={loading} />
        </div>
        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading && <span className="spinner spinner-small"></span>}
            {book ? "Modifier" : "Ajouter"}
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

export default BookForm;
