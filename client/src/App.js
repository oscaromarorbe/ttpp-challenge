import React from 'react'

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001'

function App () {
  const [tasks, setTasks] = React.useState([])
  const [loading, setLoading] = React.useState(false)
  const [newTask, setNewTask] = React.useState('')
  const [submittingData, setSubmittingData] = React.useState(false)

  React.useEffect(() => {
    const fetchTasks = async () => {
      setLoading(true)
      try {
        const d = await fetch(API_URL + '/api/tasks')
        const res = await d.json()
        setTasks(res)
      } catch (err) {
        console.log(err)
      } finally {
        setLoading(false)
      }
    }
    fetchTasks()
  }, [])

  const handleSubmit = async e => {
    e.preventDefault()
    if (!newTask) return
    setSubmittingData(true)
    const dataToPost = {
      id: null,
      title: newTask,
      completed: false
    }
    try {
      const res = await fetch(API_URL + '/api/tasks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(dataToPost)
      })
      if (!res.ok) throw new Error('Failed')
      const createdTask = await res.json()

      setTasks(prev => [...prev, createdTask])
      setSubmittingData(false)
      setNewTask('')
    } catch (err) {
      console.log(err)
      setSubmittingData(false)
    } finally {
      setSubmittingData(false)
    }
  }

  const handleCheck = id => {
    const updatedTasks = tasks.map(task => {
      if (task.id === id) {
        return { ...task, completed: !task.completed }
      }
      return task
    })
    setTasks(updatedTasks)
  }

  if (!!loading)
    return (
      <div id='root'>
        <span>Loading...</span>
      </div>
    )

  return (
    <div className='App'>
      <form onSubmit={e => handleSubmit(e)}>
        <input
          id='new-task'
          type='text'
          value={newTask}
          onChange={e => setNewTask(e.target.value)}
          required
        />
        <button type='submit' disabled={submittingData}>
          Add task
        </button>
      </form>
      {tasks.length === 0 && <span>No tasks yet</span>}
      <ul>
        {tasks.map(({ id, title, completed }) => {
          return (
            <li key={id}>
              <span>{title}</span>
              <input
                type='checkbox'
                checked={completed}
                onChange={() => handleCheck(id)}
              />
            </li>
          )
        })}
        <label htmlFor='new-task'></label>
      </ul>
    </div>
  )
}

export default App
