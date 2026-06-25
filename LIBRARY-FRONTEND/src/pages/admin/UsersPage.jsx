import { useState, useEffect } from "react";
import api from "../../api/axios";
import UserForm from "../../components/UserForm";
import AlertMessage from "../../components/AlertMessage";
import SkeletonTable from "../../components/SkeletonTable";
import ConfirmModal from "../../components/ConfirmModal";

// Page admin : CRUD des utilisateurs avec gestion des rôles (admin/client)
function UsersPage() {
  const [users, setUsers] = useState([]);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [alert, setAlert] = useState(null);
  const [confirmModal, setConfirmModal] = useState({ isOpen: false, id: null });

  // Récupère tous les utilisateurs depuis l'API
  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await api.get("/clients");
      setUsers(res.data);
    } catch (err) {
      setAlert({ type: "warning", message: "Impossible de charger les utilisateurs (endpoint manquant ?)." });
    } finally {
      setLoading(false);
    }
  };

  // Charge les utilisateurs au montage du composant
  useEffect(() => {
    fetchUsers();
  }, []);

  // Ajoute un nouvel utilisateur via l'API
  const handleAdd = async (data) => {
    setSubmitting(true);
    try {
      await api.post("/clients", data);
      await fetchUsers();
      setShowForm(false);
      setAlert({ type: "success", message: "Utilisateur ajouté avec succès." });
    } catch (err) {
      console.error(err);
      setAlert({ type: "error", message: "Erreur lors de l'ajout de l'utilisateur." });
    } finally {
      setSubmitting(false);
    }
  };

  // Modifie un utilisateur existant (ne met à jour le mot de passe que s'il est rempli)
  const handleUpdate = async (data) => {
    setSubmitting(true);
    try {
      const payload = { ...data };
      if (!payload.password) {
        delete payload.password;
      }
      await api.put(`/clients/${editing.id}`, payload);
      await fetchUsers();
      setEditing(null);
      setAlert({ type: "success", message: "Utilisateur modifié avec succès." });
    } catch (err) {
      console.error(err);
      setAlert({ type: "error", message: "Erreur lors de la modification de l'utilisateur." });
    } finally {
      setSubmitting(false);
    }
  };

  // Ouvre la modale de confirmation avant suppression
  const requestDelete = (id) => {
    setConfirmModal({ isOpen: true, id });
  };

  // Supprime l'utilisateur après confirmation
  const handleDeleteConfirm = async () => {
    const id = confirmModal.id;
    setDeletingId(id);
    try {
      await api.delete(`/clients/${id}`);
      await fetchUsers();
      setAlert({ type: "success", message: "Utilisateur supprimé avec succès." });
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
      <h1>👥 Utilisateurs</h1>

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
        message="Voulez-vous vraiment supprimer cet utilisateur ?"
        loading={deletingId === confirmModal.id}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setConfirmModal({ isOpen: false, id: null })}
      />

      {!showForm && !editing && (
        <button className="btn btn-primary" onClick={() => setShowForm(true)} style={{ marginBottom: '20px' }}>
          + Ajouter un utilisateur
        </button>
      )}

      {showForm && (
        <UserForm onSubmit={handleAdd} onCancel={() => setShowForm(false)} loading={submitting} />
      )}

      {editing && (
        <UserForm user={editing} onSubmit={handleUpdate} onCancel={() => setEditing(null)} loading={submitting} />
      )}

      {loading ? (
        <SkeletonTable columns={5} rows={5} />
      ) : (
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nom</th>
                <th>Email</th>
                <th>Rôle</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>
                    <span className={`badge badge-${user.role}`}>
                      {user.role}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button 
                        className="btn btn-small btn-secondary" 
                        onClick={() => { setEditing(user); setShowForm(false); window.scrollTo(0, 0); }}
                      >
                        Modifier
                      </button>
                      <button 
                        className="btn btn-small btn-danger" 
                        onClick={() => requestDelete(user.id)}
                      >
                        Supprimer
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {users.length === 0 && (
            <p className="empty">
              Aucun utilisateur trouvé. (L'endpoint /users n'est peut-être pas disponible dans le backend.)
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export default UsersPage;
