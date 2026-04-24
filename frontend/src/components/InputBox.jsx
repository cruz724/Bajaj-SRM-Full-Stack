import React, { useState } from 'react';
import { Send, Loader2 } from 'lucide-react';

const InputBox = ({ onSubmit, isLoading, error }) => {
  const [inputVal, setInputVal] = useState('A->B\nA->C\nB->D');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputVal.trim()) return;

    // Split by comma or newline and remove empty lines
    const parsedArray = inputVal
      .split(/[\n,]+/)
      .map(item => item.trim())
      .filter(item => item !== "");

    onSubmit(parsedArray);
  };

  return (
    <div className="glass-card">
      <h2 style={{ marginBottom: '1rem', fontSize: '1.5rem', color: 'var(--text-heading)' }}>Input Edges</h2>
      <p style={{ marginBottom: '1.5rem', color: '#9ca3af', fontSize: '0.9rem' }}>
        Enter edges line by line or comma-separated (e.g., A-&gt;B).
      </p>
      
      <form className="input-section" onSubmit={handleSubmit}>
        <textarea
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder={'A->B\nA->C\nB->D\nhello'}
          disabled={isLoading}
        ></textarea>
        
        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <button type="submit" className="btn-submit" disabled={isLoading}>
          {isLoading ? (
            <><Loader2 className="pulse" size={20} /> Processing...</>
          ) : (
            <><Send size={20} /> Submit Request</>
          )}
        </button>
      </form>
    </div>
  );
};

export default InputBox;
