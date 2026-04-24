/**
 * Parse the array of input strings to validate edge format and extract edges.
 */
function parseData(dataArray) {
  const edgeRegex = /^[A-Z]->[A-Z]$/;
  const validEdges = [];
  const invalidEntries = [];
  const duplicateEdges = [];
  const seenEdges = new Set();
  const validEdgesSet = new Set();

  for (const item of dataArray) {
    if (typeof item !== 'string') {
      invalidEntries.push(String(item));
      continue;
    }
    const trimmed = item.trim();
    if (!edgeRegex.test(trimmed)) {
      invalidEntries.push(trimmed);
      continue;
    }
    
    // Check for self loops
    const parts = trimmed.split('->');
    if (parts[0] === parts[1]) {
      invalidEntries.push(trimmed);
      continue;
    }

    if (seenEdges.has(trimmed)) {
      // Only push to duplicate_edges once per duplicate
      if (!validEdgesSet.has(trimmed)) {
          // Wait, the duplicate rules state: "Push all subsequent occurrences to duplicate_edges once each, regardless of how many times they repeat."
          // Example: ["A->B", "A->B", "A->B"] -> duplicate_edges: ["A->B"]
          // To implement this strictly: a duplicate is reported only ONCE in the array.
          if (!duplicateEdges.includes(trimmed)) {
            duplicateEdges.push(trimmed);
          }
      }
    } else {
      seenEdges.add(trimmed);
      validEdges.push(trimmed);
    }
  }

  return { validEdges, invalidEntries, duplicateEdges };
}

module.exports = { parseData };
