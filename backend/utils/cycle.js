function hasCycle(adjacencyList, componentNodeList) {
  // Use classic DFS for directed graph expected loop detection
  // states: 0 = unvisited, 1 = visiting, 2 = visited
  const state = new Map();
  for (const node of componentNodeList) {
    state.set(node, 0);
  }

  function dfs(node) {
    state.set(node, 1);
    const neighbors = adjacencyList.get(node) || [];
    for (const neighbor of neighbors) {
      if (componentNodeList.includes(neighbor)) {
        if (state.get(neighbor) === 1) {
          return true; // back edge found
        }
        if (state.get(neighbor) === 0) {
          if (dfs(neighbor)) {
             return true;
          }
        }
      }
    }
    state.set(node, 2);
    return false;
  }

  for (const node of componentNodeList) {
    if (state.get(node) === 0) {
      if (dfs(node)) return true;
    }
  }

  return false;
}

module.exports = { hasCycle };
