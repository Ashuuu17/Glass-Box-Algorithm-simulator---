import { getNeighbors } from '../utils/gridUtils.js'

function heuristic(a, b) {
  return Math.abs(a.row - b.row) + Math.abs(a.col - b.col)
}

export default function astar(grid, start, end) {
  const steps = []
  const g = {}
  const f = {}
  const parent = {}
  const open = []
  const visited = new Set()

  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[0].length; c++) {
      g[`${r},${c}`] = Infinity
      f[`${r},${c}`] = Infinity
    }
  }

  g[`${start.row},${start.col}`] = 0
  f[`${start.row},${start.col}`] = heuristic(start, end)
  open.push(start)

  steps.push({
    action: 'start',
    current: start,
    reason: 'A* initialized with heuristic'
  })

  while (open.length > 0) {
    open.sort(
      (a, b) =>
        f[`${a.row},${a.col}`] -
        f[`${b.row},${b.col}`]
    )

    const current = open.shift()
    const key = `${current.row},${current.col}`

    if (visited.has(key)) continue
    visited.add(key)

    steps.push({
      action: 'select',
      current,
      reason: 'Node with lowest f = g + h selected'
    })

    if (current.row === end.row && current.col === end.col) {
      const path = []
      let cur = current

      while (cur) {
        path.push(cur)
        cur = parent[`${cur.row},${cur.col}`]
      }

      steps.push({
        action: 'end',
        current,
        reason: 'Target reached. A* stops immediately.'
      })

      return {
        algorithm: 'A*',
        steps,
        path: path.reverse()
      }
    }

    for (const neighbor of getNeighbors(current, grid)) {
      const nKey = `${neighbor.row},${neighbor.col}`
      const tentativeG = g[key] + 1

      if (tentativeG < g[nKey]) {
        g[nKey] = tentativeG
        f[nKey] = tentativeG + heuristic(neighbor, end)
        parent[nKey] = current
        open.push(neighbor)

        steps.push({
          action: 'update',
          current: neighbor,
          reason: 'Scores updated using heuristic'
        })
      }
    }
  }

  return { algorithm: 'A*', steps, path: [] }
}
