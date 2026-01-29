import React, { useState, useEffect } from 'react';

const SettingsModal = ({ isOpen, onClose, onSave, onReset, systemPrompt }) => {
  const [prompt, setPrompt] = useState(systemPrompt);

  useEffect(() => {
    setPrompt(systemPrompt);
  }, [systemPrompt, isOpen]);

  const handleSave = () => {
    onSave(prompt);
    onClose();
  };

  const handleReset = () => {
    onReset();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div style={styles.overlay}>
      <div style={styles.modal} role="dialog" aria-labelledby="dialog-header">
        <h2 id="dialog-header" style={styles.header}>AI Settings</h2>
        <p style={styles.label}>System Prompt:</p>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          style={styles.textarea}
          placeholder="Enter custom AI system prompt..."
        />
        <div style={styles.buttonContainer}>
          <button onClick={handleSave} style={styles.saveButton}>Save</button>
          <button onClick={handleReset} style={styles.resetButton}>Reset to Default</button>
          <button onClick={onClose} style={styles.closeButton}>Close</button>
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
    boxShadow: '0 5px 15px rgba(0,0,0,0.3)',
  },
  header: {
    marginTop: 0,
    marginBottom: '1.5rem',
    borderBottom: '1px solid #555',
    paddingBottom: '1rem',
  },
  label: {
    marginBottom: '0.5rem',
    color: '#ccc',
  },
  textarea: {
    width: '100%',
    minHeight: '150px',
    padding: '10px',
    borderRadius: '8px',
    border: '1px solid #555',
    color: '#fff',
    backgroundColor: '#444',
    marginBottom: '1.5rem',
    boxSizing: 'border-box',
    fontSize: '1rem',
  },
  buttonContainer: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: '0.75rem',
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
  resetButton: {
    padding: '10px 20px',
    backgroundColor: '#ff4d4d',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
  },
  closeButton: {
    padding: '10px 20px',
    backgroundColor: '#666',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
  },
};

export default SettingsModal;
