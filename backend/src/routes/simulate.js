import express from 'express'
import bfs from '../algorithms/bfs.js'
import dfs from '../algorithms/dfs.js'
import dijkstra from '../algorithms/dijkstra.js'
import astar from '../algorithms/astar.js'

const router = express.Router()

router.post('/', (req, res) => {
  const { algorithm, grid, start, end } = req.body

  if (!algorithm || !grid || !start || !end) {
    return res.status(400).json({ error: 'Invalid request payload' })
  }

  let result

  switch (algorithm) {
    case 'bfs':
      result = bfs(grid, start, end)
      break
    case 'dfs':
      result = dfs(grid, start, end)
      break
    case 'dijkstra':
      result = dijkstra(grid, start, end)
      break
    case 'astar':
      result = astar(grid, start, end)
      break
    default:
      return res.status(400).json({ error: 'Unknown algorithm' })
  }

  res.json(result)
})

export default router
