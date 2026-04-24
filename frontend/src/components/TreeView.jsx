import React from 'react';
import { Network, SearchX, CheckCircle } from 'lucide-react';

const TreeView = ({ treeData }) => {
  if (!treeData || Object.keys(treeData).length === 0) {
    return null;
  }

  const renderTree = (nodeMap) => {
    return Object.entries(nodeMap).map(([nodeName, children]) => (
      <div key={nodeName} className="tree-node">
        <div className="tree-node-line"></div>
        <div className="tree-label">
          {nodeName}
        </div>
        {Object.keys(children).length > 0 && (
          <div className="tree-children">
            {renderTree(children)}
          </div>
        )}
      </div>
    ));
  };

  return (
    <div className="tree-container">
      {renderTree(treeData)}
    </div>
  );
};

const HierarchiesViewer = ({ hierarchies }) => {
  if (!hierarchies || hierarchies.length === 0) {
    return (
      <div className="glass-card">
        <h3 className="flex items-center gap-2"><Network className="text-indigo-400" /> Hierarchies</h3>
        <p className="text-gray-400 mt-4">No valid trees found.</p>
      </div>
    );
  }

  return (
    <div className="glass-card">
        <h3><Network /> Hierarchies</h3>
        
        <div className="mt-4">
          {hierarchies.map((h, i) => (
             <div key={i} className="tree-root-card">
                <div className="tree-root-header">
                  <strong>Root: {h.root}</strong>
                  <div className="flex gap-2">
                    {h.has_cycle && <span className="tree-badge danger" style={{background: 'rgba(239,68,68,0.2)', color: '#fca5a5'}}>Contains Cycle</span>}
                    {h.depth !== undefined && <span className="tree-badge" style={{background: 'rgba(99,102,241,0.2)', color: '#c7d2fe'}}>Depth: {h.depth}</span>}
                  </div>
                </div>
                {h.has_cycle ? (
                  <p style={{color: '#fca5a5', fontStyle: 'italic', fontSize: '0.875rem'}}>Cycle detected. Tree cannot be rendered.</p>
                ) : (
                  <TreeView treeData={h.tree} />
                )}
             </div>
          ))}
        </div>
    </div>
  );
};

export default HierarchiesViewer;
