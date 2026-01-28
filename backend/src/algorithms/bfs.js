import { getNeighbors } from '../utils/gridUtils.js'

export default function bfs(grid, start, end) {
  const steps = []
  const queue = [start]
  const visited = new Set()
  const parent = {}

  visited.add(`${start.row},${start.col}`)

  steps.push({
    action: 'start',
    current: start,
    reason: 'BFS starts from the start node'
  })

  while (queue.length > 0) {
    const current = queue.shift()

    steps.push({
      action: 'dequeue',
      current,
      reason: 'Node dequeued from queue'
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
        reason: 'Target reached. BFS stops immediately.'
      })

      return {
        algorithm: 'BFS',
        steps,
        path: path.reverse()
      }
    }

    for (const neighbor of getNeighbors(current, grid)) {
      const key = `${neighbor.row},${neighbor.col}`

      if (!visited.has(key)) {
        visited.add(key)
        parent[key] = current
        queue.push(neighbor)

        steps.push({
          action: 'enqueue',
          current: neighbor,
          reason: 'Unvisited neighbor added to queue'
        })
      }
    }
  }

  return { algorithm: 'BFS', steps, path: [] }
}
