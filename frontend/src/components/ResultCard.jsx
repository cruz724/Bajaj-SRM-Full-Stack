import React from 'react';
import { User, AlertCircle, Copy, BarChart3 } from 'lucide-react';
import TreeView from './TreeView';

const ResultCard = ({ response }) => {
  if (!response) return null;

  return (
    <div className="results-container">
      {/* User Info & Summary Grid */}
      <div className="results-grid">
        
        <div className="glass-card data-card">
          <h3><User size={20} /> User Details</h3>
          <div style={{ marginTop: '1rem', color: '#cbd5e1' }}>
            <p><strong>ID:</strong> {response.user_id}</p>
            <p><strong>Email:</strong> {response.email_id}</p>
            <p><strong>Roll No:</strong> {response.college_roll_number}</p>
          </div>
        </div>

        <div className="glass-card data-card">
          <h3><BarChart3 size={20} /> Summary</h3>
          <div style={{ marginTop: '1rem', color: '#cbd5e1' }}>
            <p><strong>Total Trees:</strong> {response.summary.total_trees}</p>
            <p><strong>Total Cycles:</strong> {response.summary.total_cycles}</p>
            <p><strong>Largest Tree Root:</strong> {response.summary.largest_tree_root || "N/A"}</p>
          </div>
        </div>
      </div>

      <div className="results-grid">
        <div className="glass-card data-card">
           <h3><AlertCircle size={20} /> Invalid Entries</h3>
           {response.invalid_entries && response.invalid_entries.length > 0 ? (
              <div className="pill-list mt-4">
                {response.invalid_entries.map((entry, idx) => (
                   <span key={idx} className="pill danger">{entry}</span>
                ))}
              </div>
           ) : (
              <p style={{ marginTop: '1rem', color: '#9ca3af' }}>No invalid entries found.</p>
           )}
        </div>

        <div className="glass-card data-card">
           <h3><Copy size={20} /> Duplicate Edges</h3>
           {response.duplicate_edges && response.duplicate_edges.length > 0 ? (
              <div className="pill-list mt-4">
                {response.duplicate_edges.map((entry, idx) => (
                   <span key={idx} className="pill warning">{entry}</span>
                ))}
              </div>
           ) : (
              <p style={{ marginTop: '1rem', color: '#9ca3af' }}>No duplicate edges found.</p>
           )}
        </div>
      </div>

      <TreeView hierarchies={response.hierarchies} />
    </div>
  );
};

export default ResultCard;
