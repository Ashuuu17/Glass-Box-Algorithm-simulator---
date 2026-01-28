export function getNeighbors(node, grid) {
  if (!grid || !Array.isArray(grid)) return []

  const directions = [
    [0, 1],
    [1, 0],
    [0, -1],
    [-1, 0]
  ]

  const neighbors = []
  const rows = grid.length
  const cols = grid[0]?.length || 0

  for (const [dr, dc] of directions) {
    const r = node.row + dr
    const c = node.col + dc

    if (
      r >= 0 &&
      r < rows &&
      c >= 0 &&
      c < cols &&
      grid[r] &&
      grid[r][c] &&
      grid[r][c].type !== 'wall'
    ) {
      neighbors.push(grid[r][c])
    }
  }

  return neighbors
}
