// ⚙️ SettingsModal Component
import React from 'react';

export default function SettingsModal({ isOpen, onClose, onSave, systemPrompt, setSystemPrompt }) {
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
        <h2>Custom AI System Prompt</h2>
        <p style={{ color: '#aaa', fontSize: '0.9rem' }}>
          This prompt guides the AI's cause-and-effect analysis.
        </p>
        <textarea
          value={systemPrompt}
          onChange={(e) => setSystemPrompt(e.target.value)}
          style={{
            width: '100%',
            height: '200px',
            padding: '10px',
            borderRadius: '8px',
            border: '1px solid #555',
            color: '#fff',
            backgroundColor: '#222',
            fontSize: '1rem',
            marginBottom: '1rem',
          }}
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
            onClick={onSave}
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
}
