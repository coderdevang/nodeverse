// src/SettingsModal.jsx
import React, { useState } from 'react';

const SettingsModal = ({ isOpen, onClose, onSave, currentPrompt }) => {
  const [prompt, setPrompt] = useState(currentPrompt);

  const handleSave = () => {
    onSave(prompt);
    onClose();
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <h2 style={styles.title}>Settings</h2>
        <p style={styles.label}>Custom AI System Prompt:</p>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          style={styles.textarea}
        />
        <div style={styles.buttonContainer}>
          <button onClick={handleSave} style={styles.saveButton}>
            Save
          </button>
          <button onClick={onClose} style={styles.cancelButton}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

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
    color: '#fff',
  },
  title: {
    marginTop: 0,
  },
  label: {
    marginBottom: '0.5rem',
  },
  textarea: {
    width: '100%',
    height: '150px',
    padding: '10px',
    borderRadius: '8px',
    border: '1px solid #555',
    color: '#fff',
    backgroundColor: '#222',
  },
  buttonContainer: {
    marginTop: '1rem',
    display: 'flex',
    justifyContent: 'flex-end',
    gap: '0.5rem',
  },
  saveButton: {
    padding: '10px 20px',
    backgroundColor: '#00bcd4',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontWeight: 'bold',
    cursor: 'pointer',
  },
  cancelButton: {
    padding: '10px 20px',
    backgroundColor: '#555',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontWeight: 'bold',
    cursor: 'pointer',
  },
};

export default SettingsModal;
