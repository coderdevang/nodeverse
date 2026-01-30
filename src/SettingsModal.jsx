// -–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-
// ⚙️ SettingsModal Component
// -–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-–-
import React, { useState } from 'react';

// 🎨 Styles for the modal
const modalStyles = {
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
    background: '#333',
    padding: '2rem',
    borderRadius: '12px',
    width: '500px',
    color: '#fff',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  textarea: {
    width: '100%',
    minHeight: '200px',
    padding: '10px',
    borderRadius: '8px',
    border: '1px solid #ccc',
    color: '#fff',
    backgroundColor: '#444',
  },
  buttonContainer: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: '0.5rem',
  },
  button: {
    padding: '10px 20px',
    borderRadius: '8px',
    border: 'none',
    fontWeight: 'bold',
    cursor: 'pointer',
  },
};

//  component
const SettingsModal = ({ isOpen, onClose, systemPrompt, setSystemPrompt }) => {
  const [prompt, setPrompt] = useState(systemPrompt);

  const handleSave = () => {
    setSystemPrompt(prompt);
    onClose();
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div style={modalStyles.overlay}>
      <div style={modalStyles.modal}>
        <h2 style={{ marginTop: 0 }}>⚙️ AI Settings</h2>
        <p>Customize the AI's instructions. This will change how it generates new nodes.</p>
        <textarea
          style={modalStyles.textarea}
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
        />
        <div style={modalStyles.buttonContainer}>
          <button style={{ ...modalStyles.button, backgroundColor: '#555' }} onClick={onClose}>
            Cancel
          </button>
          <button style={{ ...modalStyles.button, backgroundColor: '#00bcd4' }} onClick={handleSave}>
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
