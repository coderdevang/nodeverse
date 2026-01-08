import React from 'react';

const Modal = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null;

  const overlayStyle = {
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
  };

  const contentStyle = {
    backgroundColor: '#333',
    padding: '2rem',
    borderRadius: '8px',
    color: '#fff',
    width: '50%',
    maxWidth: '600px',
  };

  return (
    <div style={overlayStyle} onClick={onClose}>
      <div style={contentStyle} onClick={(e) => e.stopPropagation()}>
        {children}
        <button
          onClick={onClose}
          style={{
            marginTop: '1rem',
            padding: '10px 20px',
            backgroundColor: '#00bcd4',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontWeight: 'bold',
            cursor: 'pointer',
          }}
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default function SettingsModal({ isOpen, onClose, systemPrompt, setSystemPrompt }) {
  const handlePromptChange = (e) => {
    setSystemPrompt(e.target.value);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <h2 style={{ marginTop: 0 }}>Settings</h2>
      <p style={{ color: '#ccc' }}>
        Customize the AI's instructions to generate different kinds of mind maps.
      </p>
      <textarea
        value={systemPrompt}
        onChange={handlePromptChange}
        style={{
          width: '100%',
          height: '200px',
          padding: '10px',
          borderRadius: '8px',
          border: '1px solid #555',
          color: '#fff',
          backgroundColor: '#222',
          fontSize: '1rem',
          resize: 'vertical',
        }}
      />
    </Modal>
  );
}
