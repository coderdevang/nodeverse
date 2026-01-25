// 📦 Imports
import React, { useState } from 'react';

// ⚙️ SettingsModal Component
export default function SettingsModal({
  isOpen,
  onClose,
  systemPrompt,
  onSave,
}) {
  const [prompt, setPrompt] = useState(systemPrompt);

  const handleSave = () => {
    onSave(prompt);
    onClose();
  };

  if (!isOpen) {
    return null;
  }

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
      }}>
        <h2>Custom AI Instructions</h2>
        <p style={{ color: '#ccc', fontSize: '0.9rem', marginBottom: '1rem' }}>
          Tweak the AI's "system prompt" to change its behavior. For example, you could ask it to be a specific character, or to generate different kinds of ideas.
        </p>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          style={{
            width: '100%',
            height: '200px',
            backgroundColor: '#222',
            color: '#fff',
            border: '1px solid #555',
            borderRadius: '8px',
            padding: '10px',
            fontSize: '1rem',
            marginBottom: '1rem',
          }}
        />
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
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
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
