import React, { useState, useEffect } from 'react';

const SettingsModal = ({ isOpen, onClose, onSave, systemPrompt }) => {
  const [prompt, setPrompt] = useState(systemPrompt);

  useEffect(() => {
    setPrompt(systemPrompt);
  }, [systemPrompt]);

  if (!isOpen) {
    return null;
  }

  const handleSave = () => {
    onSave(prompt);
    onClose();
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1000,
    }}>
      <div style={{
        backgroundColor: '#333',
        padding: '2rem',
        borderRadius: '8px',
        width: '500px',
        color: '#fff',
      }}>
        <h2>Settings</h2>
        <p>Customize the AI's system prompt to guide the mind map generation.</p>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          style={{
            width: '100%',
            height: '200px',
            borderRadius: '8px',
            border: '1px solid #555',
            color: '#fff',
            backgroundColor: '#222',
            padding: '10px',
            boxSizing: 'border-box',
          }}
        />
        <div style={{
          display: 'flex',
          justifyContent: 'flex-end',
          marginTop: '1rem',
        }}>
          <button
            onClick={onClose}
            style={{
              padding: '10px 20px',
              backgroundColor: '#555',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontWeight: 'bold',
              cursor: 'pointer',
              marginRight: '1rem',
            }}
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            style={{
              padding: '10px 20px',
              backgroundColor: '#00bcd4',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontWeight: 'bold',
              cursor: 'pointer',
            }}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
