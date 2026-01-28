import { getNeighbors } from '../utils/gridUtils.js'

export default function dfs(grid, start, end) {
  const steps = []
  const stack = [start]
  const visited = new Set()
  const parent = {}

  steps.push({
    action: 'start',
    current: start,
    reason: 'DFS starts from the start node'
  })

  while (stack.length > 0) {
    const current = stack.pop()
    const key = `${current.row},${current.col}`

    if (visited.has(key)) continue
    visited.add(key)

    steps.push({
      action: 'pop',
      current,
      reason: 'Node popped from stack'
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
        reason: 'Target reached. DFS stops immediately.'
      })

      return {
        algorithm: 'DFS',
        steps,
        path: path.reverse()
      }
    }

    const neighbors = getNeighbors(current, grid).reverse()

    for (const neighbor of neighbors) {
      const nKey = `${neighbor.row},${neighbor.col}`
      if (!visited.has(nKey)) {
        parent[nKey] = current
        stack.push(neighbor)

        steps.push({
          action: 'push',
          current: neighbor,
          reason: 'Neighbor pushed onto stack'
        })
      }
    }
  }

  return { algorithm: 'DFS', steps, path: [] }
}
