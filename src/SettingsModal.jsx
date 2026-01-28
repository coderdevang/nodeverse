// ⚙️ SettingsModal Component
import React, { useState } from 'react';

const SettingsModal = ({ isOpen, onClose, onSave, initialPrompt }) => {
  const [prompt, setPrompt] = useState(initialPrompt);

  if (!isOpen) return null;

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
      backgroundColor: 'rgba(0, 0, 0, 0.7)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1000,
    }}>
      <div style={{
        backgroundColor: '#333',
        padding: '2rem',
        borderRadius: '12px',
        width: '500px',
        color: '#fff',
      }}>
        <h2>Custom AI Settings</h2>
        <p>Define the AI's personality and instructions below:</p>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          style={{
            width: '100%',
            height: '200px',
            padding: '10px',
            borderRadius: '8px',
            border: '1px solid #555',
            color: '#fff',
            backgroundColor: '#444',
            marginBottom: '1rem',
          }}
        />
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
          <button onClick={onClose} style={{ padding: '10px 20px', borderRadius: '8px', border: 'none', backgroundColor: '#555' }}>
            Cancel
          </button>
          <button onClick={handleSave} style={{ padding: '10px 20px', borderRadius: '8px', border: 'none', backgroundColor: '#00bcd4' }}>
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
