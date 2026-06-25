// Modale de confirmation : demande à l'utilisateur de confirmer une action destructive (suppression)
function ConfirmModal({ isOpen, title = "Confirmation", message, onConfirm, onCancel, loading = false }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h3 className="modal-title">{title}</h3>
        </div>
        <div className="modal-body">
          <p>{message}</p>
        </div>
        <div className="modal-footer">
          <button 
            className="btn btn-secondary" 
            onClick={onCancel} 
            disabled={loading}
          >
            Annuler
          </button>
          <button 
            className="btn btn-danger" 
            onClick={onConfirm} 
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner spinner-small"></span> Suppression...
              </>
            ) : (
              "Supprimer"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmModal;
