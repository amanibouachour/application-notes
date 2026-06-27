import React, { useEffect } from 'react';

const Modal = ({ children, onClose }) => {
  // Fermer avec la touche Échap
  useEffect(() => {
    const handleEsc = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  // Fermer si clic à l'extérieur
  const handleOutsideClick = (e) => {
    if (e.target.className === 'modal-overlay') {
      onClose();
    }
  };

  return (
    <div
      className="modal-overlay"
      onClick={handleOutsideClick}
      style={styles.overlay}
      aria-modal="true"
      role="dialog"
    >
      <div style={styles.modal} className="modal-content">
        <button
          onClick={onClose}
          style={styles.closeButton}
          aria-label="Fermer la fenêtre modale"
        >
          &times;
        </button>
        {children}
      </div>
    </div>
  );
};

const styles = {
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
    animation: "fadeIn 0.3s ease-in-out",
  },
  modal: {
    background: "#fff",
    padding: "24px",
    borderRadius: "16px",
    width: "90%",
    maxWidth: "500px",
    position: "relative",
    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.2)",
    animation: "scaleIn 0.3s ease-in-out",
  },
  closeButton: {
    position: "absolute",
    top: "8px",
    right: "12px",
    background: "none",
    border: "none",
    fontSize: "28px",
    fontWeight: "bold",
    color: "#888",
    cursor: "pointer",
  },
};

export default Modal;
