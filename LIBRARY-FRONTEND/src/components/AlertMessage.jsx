import { useState, useEffect } from "react";

// Affiche une notification temporaire (succès, erreur, avertissement) avec fermeture automatique
function AlertMessage({ type = "info", message, onClose, duration = 5000 }) {
  if (!message) return null;

  // Ferme automatiquement l'alerte après 'duration' millisecondes
  useEffect(() => {
    if (duration > 0 && onClose) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [message, duration, onClose]);

  return (
    <div className="alert-message-container">
      <div className={`alert-message alert-${type}`}>
        <span>{message}</span>
        {onClose && (
          <button className="alert-dismiss" onClick={onClose} aria-label="Fermer">
            &times;
          </button>
        )}
      </div>
    </div>
  );
}

export default AlertMessage;
