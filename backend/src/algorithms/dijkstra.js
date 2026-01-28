import { getNeighbors } from '../utils/gridUtils.js'

export default function dijkstra(grid, start, end) {
  const steps = []
  const distances = {}
  const visited = new Set()
  const parent = {}
  const open = []

  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[0].length; c++) {
      distances[`${r},${c}`] = Infinity
    }
  }

  distances[`${start.row},${start.col}`] = 0
  open.push(start)

  steps.push({
    action: 'start',
    current: start,
    reason: 'Dijkstra initialized'
  })

  while (open.length > 0) {
    open.sort(
      (a, b) =>
        distances[`${a.row},${a.col}`] -
        distances[`${b.row},${b.col}`]
    )

    const current = open.shift()
    const key = `${current.row},${current.col}`

    if (visited.has(key)) continue
    visited.add(key)

    steps.push({
      action: 'select',
      current,
      reason: 'Node with minimum distance selected'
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
        reason: 'Target reached. Dijkstra stops immediately.'
      })

      return {
        algorithm: 'Dijkstra',
        steps,
        path: path.reverse()
      }
    }

    for (const neighbor of getNeighbors(current, grid)) {
      const nKey = `${neighbor.row},${neighbor.col}`
      const newDist = distances[key] + 1

      if (newDist < distances[nKey]) {
        distances[nKey] = newDist
        parent[nKey] = current
        open.push(neighbor)

        steps.push({
          action: 'relax',
          current: neighbor,
          reason: 'Distance relaxed'
        })
      }
    }
  }

  return { algorithm: 'Dijkstra', steps, path: [] }
}
