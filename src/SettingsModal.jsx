// ⚙️ SettingsModal Component
import React from 'react';

const SettingsModal = ({ isOpen, onClose, systemPrompt, setSystemPrompt }) => {
  if (!isOpen) return null;

  const handleSave = () => {
    localStorage.setItem('customSystemPrompt', systemPrompt);
    onClose();
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      backgroundColor: 'rgba(0,0,0,0.5)',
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
        <h2>Custom System Prompt</h2>
        <p>Define the AI's role for tailored mind maps.</p>
        <textarea
          value={systemPrompt}
          onChange={(e) => setSystemPrompt(e.target.value)}
          style={{
            width: '100%',
            height: '200px',
            padding: '10px',
            borderRadius: '8px',
            border: '1px solid #555',
            backgroundColor: '#444',
            color: '#fff',
            marginBottom: '1rem',
          }}
        />
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
          <button onClick={onClose} style={{ padding: '10px 20px', borderRadius: '8px', border: 'none', backgroundColor: '#555', color: '#fff' }}>Cancel</button>
          <button onClick={handleSave} style={{ padding: '10px 20px', borderRadius: '8px', border: 'none', backgroundColor: '#00bcd4', color: '#fff' }}>Save</button>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
