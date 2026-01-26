import React, { useState } from 'react';

const SettingsModal = ({ show, systemPrompt, onSave, onClose }) => {
  const [newPrompt, setNewPrompt] = useState(systemPrompt);

  const handleSave = () => {
    onSave(newPrompt);
    onClose();
  };

  if (!show) {
    return null;
  }

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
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
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
      }}>
        <h2 style={{ color: '#fff', margin: 0 }}>Settings</h2>
        <textarea
          value={newPrompt}
          onChange={(e) => setNewPrompt(e.target.value)}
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
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
          <button onClick={onClose} style={{ padding: '10px 20px', borderRadius: '8px', border: 'none', backgroundColor: '#555', color: '#fff' }}>Close</button>
          <button onClick={handleSave} style={{ padding: '10px 20px', borderRadius: '8px', border: 'none', backgroundColor: '#00bcd4', color: '#fff' }}>Save</button>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
