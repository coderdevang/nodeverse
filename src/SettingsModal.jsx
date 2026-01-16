// ⚙️ SettingsModal.jsx
import React from 'react';

const SettingsModal = ({ isOpen, onClose, systemPrompt, setSystemPrompt, handleSave, handleRestoreDefault }) => {
  if (!isOpen) return null;

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <h2 style={styles.title}>Settings</h2>
        <p style={styles.description}>
          Customize the AI's instructions to tailor its responses for your specific needs.
        </p>
        <textarea
          value={systemPrompt}
          onChange={(e) => setSystemPrompt(e.target.value)}
          style={styles.textarea}
        />
        <div style={styles.buttonContainer}>
          <button onClick={handleSave} style={styles.saveButton}>
            Save
          </button>
          <button onClick={handleRestoreDefault} style={styles.restoreButton}>
            Restore Default
          </button>
          <button onClick={onClose} style={styles.closeButton}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

// 🎨 Styles
const styles = {
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  modal: {
    backgroundColor: '#333',
    padding: '2rem',
    borderRadius: '12px',
    width: '500px',
    boxShadow: '0 5px 15px rgba(0, 0, 0, 0.5)',
    color: '#fff',
  },
  title: {
    margin: '0 0 1rem 0',
  },
  description: {
    margin: '0 0 1.5rem 0',
    color: '#ccc',
  },
  textarea: {
    width: '100%',
    height: '150px',
    padding: '10px',
    borderRadius: '8px',
    border: '1px solid #555',
    backgroundColor: '#222',
    color: '#fff',
    fontSize: '14px',
    resize: 'vertical',
  },
  buttonContainer: {
    display: 'flex',
    justifyContent: 'flex-end',
    marginTop: '1.5rem',
    gap: '0.75rem',
  },
  saveButton: {
    padding: '10px 20px',
    backgroundColor: '#00bcd4',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    fontWeight: 'bold',
    cursor: 'pointer',
  },
  restoreButton: {
    padding: '10px 20px',
    backgroundColor: '#ff9800',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    fontWeight: 'bold',
    cursor: 'pointer',
  },
  closeButton: {
    padding: '10px 20px',
    backgroundColor: '#555',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    fontWeight: 'bold',
    cursor: 'pointer',
  },
};

export default SettingsModal;
