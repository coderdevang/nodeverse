import React from 'react';

const SettingsModal = ({ isOpen, onClose, systemPrompt, setSystemPrompt, onSave }) => {
  if (!isOpen) return null;

  const handleSave = () => {
    onSave(systemPrompt);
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
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
    }}>
      <div style={{
        backgroundColor: '#333',
        padding: '2rem',
        borderRadius: '12px',
        width: '500px',
        color: '#fff',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
      }}>
        <h2 style={{ margin: 0 }}>Custom AI Prompt</h2>
        <p style={{ margin: 0, color: '#ccc', fontSize: '0.9rem' }}>
          Define the AI's role and the structure of its response.
        </p>
        <textarea
          value={systemPrompt}
          onChange={(e) => setSystemPrompt(e.target.value)}
          style={{
            height: '200px',
            borderRadius: '8px',
            border: '1px solid #555',
            color: '#fff',
            backgroundColor: '#222',
            padding: '10px',
            fontSize: '1rem',
            fontFamily: 'monospace',
          }}
          placeholder="e.g., You are a master strategist. Create a SWOT analysis..."
        />
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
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
            Save & Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
