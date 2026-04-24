function getTreeDepth(treeNode) {
  const keys = Object.keys(treeNode);
  if (keys.length === 0) {
    return 0; // No children path length
  }

  let maxChildDepth = 0;
  for (const key of keys) {
    const depth = getTreeDepth(treeNode[key]);
    if (depth > maxChildDepth) {
      maxChildDepth = depth;
    }
  }

  return 1 + maxChildDepth;
}

module.exports = { getTreeDepth };
