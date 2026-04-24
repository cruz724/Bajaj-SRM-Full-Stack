function buildGraph(validEdges) {
  const adjacencyList = new Map();
  const parentMap = new Map();

  for (const edge of validEdges) {
    const parts = edge.split('->');
    const parent = parts[0];
    const child = parts[1];

    // Diamond rule / multi-parent case: first parent wins.
    if (parentMap.has(child)) {
      // child already has a parent, ignore this edge completely
      continue;
    }

    if (!adjacencyList.has(parent)) {
      adjacencyList.set(parent, []);
    }
    if (!adjacencyList.has(child)) {
      adjacencyList.set(child, []);
    }

    // Assign parent
    parentMap.set(child, parent);
    adjacencyList.get(parent).push(child);
  }

  return { adjacencyList, parentMap };
}

// Helper to find all nodes that form connected components, useful to process independent trees
function getConnectedComponents(adjacencyList, parentMap) {
  const visited = new Set();
  const components = [];

  const allNodes = Array.from(adjacencyList.keys());

  // Convert to undirected for component finding
  const undirectedMap = new Map();
  for (const node of allNodes) {
    undirectedMap.set(node, new Set());
  }

  for (const [parent, children] of adjacencyList.entries()) {
    for (const child of children) {
      if (parentMap.get(child) === parent) {
          undirectedMap.get(parent).add(child);
          undirectedMap.get(child).add(parent);
      }
    }
  }

  function dfsUndirected(node, currentComponent) {
    visited.add(node);
    currentComponent.push(node);
    for (const neighbor of undirectedMap.get(node)) {
      if (!visited.has(neighbor)) {
        dfsUndirected(neighbor, currentComponent);
      }
    }
  }

  for (const node of allNodes) {
    if (!visited.has(node)) {
      const currentComponent = [];
      dfsUndirected(node, currentComponent);
      components.push(currentComponent);
    }
  }

  return components;
}

module.exports = { buildGraph, getConnectedComponents };
