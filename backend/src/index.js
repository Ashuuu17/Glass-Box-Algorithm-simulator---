import express from 'express'
import cors from 'cors'
import simulateRouter from './routes/simulate.js'

const app = express()
const PORT = 5000

app.use(cors())
app.use(express.json())

app.use('/api/simulate', simulateRouter)

app.get('/', (req, res) => {
  res.send('Glass Box Algorithm Simulator Backend Running')
})

app.listen(PORT, () => {
  console.log(`Running on http://localhost:${PORT}`)
})
