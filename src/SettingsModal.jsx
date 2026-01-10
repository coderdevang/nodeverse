// 📦 Imports
import React from 'react';

// 🎨 Styles
const modalOverlayStyle = {
  position: 'fixed',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
  backgroundColor: 'rgba(0, 0, 0, 0.7)',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  zIndex: 1000,
};

const modalContentStyle = {
  backgroundColor: '#2d2d2d',
  padding: '2rem',
  borderRadius: '12px',
  width: 'clamp(300px, 80vw, 600px)',
  boxShadow: '0 5px 15px rgba(0, 0, 0, 0.5)',
  color: '#fff',
  border: '1px solid #444',
};

const textareaStyle = {
  width: '100%',
  height: '200px',
  padding: '10px',
  borderRadius: '8px',
  border: '1px solid #555',
  color: '#fff',
  backgroundColor: '#333',
  fontSize: '1rem',
  resize: 'vertical',
  marginBottom: '1rem',
};

const buttonStyle = {
  padding: '10px 20px',
  border: 'none',
  borderRadius: '8px',
  fontWeight: 'bold',
  cursor: 'pointer',
};

const saveButtonStyle = {
  ...buttonStyle,
  backgroundColor: '#00bcd4',
  color: 'white',
  marginRight: '1rem',
};

const closeButtonStyle = {
  ...buttonStyle,
  backgroundColor: '#ff4d4d',
  color: 'white',
};

// ⚙️ Component
const SettingsModal = ({ isOpen, onClose, systemPrompt, setSystemPrompt, onSave }) => {
  if (!isOpen) return null;

  return (
    <div style={modalOverlayStyle} onClick={onClose}>
      <div style={modalContentStyle} onClick={(e) => e.stopPropagation()}>
        <h2 style={{ marginTop: 0, marginBottom: '1.5rem', borderBottom: '1px solid #444', paddingBottom: '1rem' }}>
          Custom AI Prompt
        </h2>
        <p style={{ marginBottom: '1rem', color: '#ccc' }}>
          Tweak the AI's instructions to generate different kinds of mind maps.
        </p>
        <textarea
          style={textareaStyle}
          value={systemPrompt}
          onChange={(e) => setSystemPrompt(e.target.value)}
        />
        <div>
          <button style={saveButtonStyle} onClick={onSave}>
            Save
          </button>
          <button style={closeButtonStyle} onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
