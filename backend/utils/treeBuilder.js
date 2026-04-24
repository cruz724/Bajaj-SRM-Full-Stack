function buildTree(adjacencyList, root) {
  const tree = {};

  const children = adjacencyList.get(root) || [];
  
  // Sort children alphabetically
  const sortedChildren = [...children].sort();

  for (const child of sortedChildren) {
    tree[child] = buildTree(adjacencyList, child);
  }

  return tree;
}

module.exports = { buildTree };
