// ⚙️ SettingsModal Component
import React from 'react';

const SettingsModal = ({ isOpen, onClose, systemPrompt, setSystemPrompt, onSave }) => {
  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.7)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
    }}>
      <div style={{
        backgroundColor: '#333',
        padding: '2rem',
        borderRadius: '8px',
        width: '500px',
        color: '#fff',
      }}>
        <h2>Custom System Prompt</h2>
        <p style={{ fontSize: '0.9rem', color: '#ccc', marginBottom: '1rem' }}>
          Define the AI's persona and instructions here.
        </p>
        <textarea
          value={systemPrompt}
          onChange={(e) => setSystemPrompt(e.target.value)}
          style={{
            width: '100%',
            height: '200px',
            borderRadius: '4px',
            border: '1px solid #555',
            backgroundColor: '#222',
            color: '#fff',
            padding: '10px',
            fontSize: '1rem',
          }}
        />
        <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
          <button
            onClick={onClose}
            style={{
              padding: '10px 20px',
              backgroundColor: '#555',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
            }}
          >
            Cancel
          </button>
          <button
            onClick={onSave}
            style={{
              padding: '10px 20px',
              backgroundColor: '#00bcd4',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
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
