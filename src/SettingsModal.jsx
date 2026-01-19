// ⚙️ SettingsModal.jsx
import React from 'react';

const SettingsModal = ({ isOpen, onClose, onSave, systemPrompt, setSystemPrompt }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>⚙️ AI Settings</h2>
        <p>Customize the AI's instructions to tailor its responses to your needs.</p>

        <textarea
          value={systemPrompt}
          onChange={(e) => setSystemPrompt(e.target.value)}
          rows="10"
          style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #555', backgroundColor: '#333', color: '#fff' }}
        />

        <div className="modal-actions">
          <button onClick={onClose} style={{ backgroundColor: '#777' }}>Cancel</button>
          <button onClick={onSave} style={{ backgroundColor: '#00bcd4' }}>Save</button>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
