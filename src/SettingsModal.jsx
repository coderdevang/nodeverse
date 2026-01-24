// 📦 Imports
import React, { useState, useEffect } from 'react';

// 💅 Component Styles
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
    width: '90%',
    maxWidth: '600px',
    color: '#fff',
    boxShadow: '0 5px 15px rgba(0,0,0,0.3)',
  },
  header: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    marginBottom: '1rem',
  },
  textarea: {
    width: '100%',
    minHeight: '200px',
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
    backgroundColor: '#666',
    color: 'white',
  },
  resetButton: {
    backgroundColor: '#ff4d4d',
    color: 'white',
    marginRight: 'auto',
  },
};

// ⚙️ SettingsModal Component
const SettingsModal = ({
  isOpen,
  onClose,
  systemPrompt,
  setSystemPrompt,
  defaultSystemPrompt,
}) => {
  const [localPrompt, setLocalPrompt] = useState(systemPrompt);

  useEffect(() => {
    setLocalPrompt(systemPrompt);
  }, [systemPrompt]);

  if (!isOpen) {
    return null;
  }

  const handleSave = () => {
    setSystemPrompt(localPrompt);
    localStorage.setItem('customSystemPrompt', localPrompt);
    onClose();
  };

  const handleReset = () => {
    setLocalPrompt(defaultSystemPrompt);
  };

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div style={styles.header}>⚙️ AI Settings</div>
        <textarea
          style={styles.textarea}
          value={localPrompt}
          onChange={(e) => setLocalPrompt(e.target.value)}
        />
        <div style={styles.buttonContainer}>
          <button
            style={{ ...styles.button, ...styles.resetButton }}
            onClick={handleReset}
          >
            Reset to Default
          </button>
          <button
            style={{ ...styles.button, ...styles.cancelButton }}
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            style={{ ...styles.button, ...styles.saveButton }}
            onClick={handleSave}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;