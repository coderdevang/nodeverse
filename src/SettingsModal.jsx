// 📦 Imports
import React, { useState } from 'react';

// 🎨 Styles
const styles = {
  modalOverlay: {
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
  modalContent: {
    backgroundColor: '#333',
    padding: '2rem',
    borderRadius: '12px',
    width: '500px',
    boxShadow: '0 5px 15px rgba(0, 0, 0, 0.5)',
    color: '#fff',
  },
  textarea: {
    width: '100%',
    height: '200px',
    padding: '10px',
    borderRadius: '8px',
    border: '1px solid #555',
    color: '#fff',
    backgroundColor: '#444',
    marginBottom: '1rem',
    boxSizing: 'border-box',
  },
  buttonContainer: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: '0.75rem',
  },
  button: {
    padding: '10px 20px',
    border: 'none',
    borderRadius: '8px',
    fontWeight: 'bold',
    cursor: 'pointer',
  },
  saveButton: {
    backgroundColor: '#00bcd4',
    color: 'white',
  },
  cancelButton: {
    backgroundColor: '#555',
    color: 'white',
  }
};

// ⚙️ SettingsModal Component
const SettingsModal = ({ isOpen, onClose, onSave, defaultPrompt }) => {
  const [prompt, setPrompt] = useState(
    localStorage.getItem('aiSystemPrompt') || defaultPrompt || ''
  );

  const handleSave = () => {
    onSave(prompt);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div style={styles.modalOverlay}>
      <div style={styles.modalContent}>
        <h2 style={{ marginTop: 0 }}>Custom AI Prompt</h2>
        <p style={{ color: '#ccc', marginBottom: '1rem' }}>
          Define the AI's behavior. This will override the default cause-and-effect analysis prompt.
        </p>
        <textarea
          style={styles.textarea}
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g., You are a helpful assistant..."
        />
        <div style={styles.buttonContainer}>
          <button
            onClick={onClose}
            style={{ ...styles.button, ...styles.cancelButton }}
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            style={{ ...styles.button, ...styles.saveButton }}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
