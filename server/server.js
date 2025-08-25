import express from 'express'
import cors from 'cors'

const app = express()
app.use(express.json())
app.use(cors())
const PORT = process.env.PORT || 3001
const tasks = []
let nextId = 1

app.get('/api/tasks', (req, res) => {
  res.json(tasks)
})

app.post('/api/tasks', (req, res) => {
  const { title, completed } = req.body
  const task = {
    id: nextId + 1,
    title,
    completed
  }
  tasks.push(task)
  res.status(201).json(task)
})

app.listen(PORT, () => {
  console.log(`Server listening on ${PORT}`)
})
