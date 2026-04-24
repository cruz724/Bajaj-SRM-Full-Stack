const { parseData } = require('../utils/parser');
const { buildGraph, getConnectedComponents } = require('../utils/graph');
const { hasCycle } = require('../utils/cycle');
const { buildTree } = require('../utils/treeBuilder');
const { getTreeDepth } = require('../utils/depth');

exports.processData = (req, res) => {
  const { data } = req.body;

  if (!data || !Array.isArray(data)) {
    return res.status(400).json({ error: 'Invalid input, expected an array of strings under "data" key.' });
  }

  // Parse input
  const { validEdges, invalidEntries, duplicateEdges } = parseData(data);

  // Build Adjacency List and Track Parents
  const { adjacencyList, parentMap } = buildGraph(validEdges);

  // Find Connected Components (Groups of nodes)
  const components = getConnectedComponents(adjacencyList, parentMap);

  const hierarchies = [];
  let total_trees = 0;
  let total_cycles = 0;
  let largest_tree_root = null;
  let max_depth = -1;

  for (const component of components) {
    // Determine root of component
    let root = null;
    let potentialRoots = [];

    // To find the root, we look for nodes in this component that have no parent
    for (const node of component) {
      if (!parentMap.has(node) || parentMap.get(node) === null) {
        potentialRoots.push(node);
      }
    }

    if (potentialRoots.length > 0) {
      // Smallest lexicographical node if multiple, though a valid tree should only have one root per connected component.
      potentialRoots.sort();
      root = potentialRoots[0];
    } else {
      // Pure cycle: no valid root
      component.sort();
      root = component[0];
    }

    // Cycle detection
    // For disconnected components, we check cycle from the root
    if (hasCycle(adjacencyList, component)) {
      hierarchies.push({
        root: root,
        tree: {},
        has_cycle: true
      });
      total_cycles++;
    } else {
      // It's a valid tree
      const tree = {};
      tree[root] = buildTree(adjacencyList, root);
      const depth = getTreeDepth(tree[root]) + 1; // root itself is 1 node + depth of children

      hierarchies.push({
        root: root,
        tree: tree,
        depth: depth
      });
      
      total_trees++;

      if (depth > max_depth) {
        max_depth = depth;
        largest_tree_root = root;
      } else if (depth === max_depth) {
        if (largest_tree_root === null || root < largest_tree_root) {
          largest_tree_root = root;
        }
      }
    }
  }

  // Format final response
  const response = {
    user_id: "shubham_01012000", // Placeholder (using standard format)
    email_id: "shubham@college.edu",
    college_roll_number: "SH12345",
    hierarchies: hierarchies,
    invalid_entries: invalidEntries,
    duplicate_edges: duplicateEdges,
    summary: {
      total_trees: total_trees,
      total_cycles: total_cycles,
      largest_tree_root: largest_tree_root
    }
  };

  res.json(response);
};
