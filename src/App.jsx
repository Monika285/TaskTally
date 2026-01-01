import { useState } from "react"
import TaskCard from "./components/TaskCard"
import AddTask from "./components/AddTask"
import Chart from './components/Chart.jsx';

function App() {
  const [tasks, setTasks] = useState([])

  // Add new task
  const addTask = (name) => {
    setTasks([...tasks, { id: Date.now(), name, count: 0 }])
  }

  // Increase counter
  const increment = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, count: task.count + 1 } : task
    ))
  }

  // Decrease counter
  const decrement = (id) => {
    setTasks(tasks.map(task =>
      task.id === id
        ? { ...task, count: Math.max(0, task.count - 1) }
        : task
    ))
  }

  // Reset individual task
  const resetTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, count: 0 } : task
    ))
  }

  // Reset all
  const resetAll = () => {
    setTasks(tasks.map(task => ({ ...task, count: 0 })))
  }

  // Delete task completely
const deleteTask = (id) => {
  setTasks(tasks.filter(task => task.id !== id))
}


  const total = tasks.reduce((sum, task) => sum + task.count, 0)

  return (
  <div className="app">
    <h1>📊 Task Counter</h1>

    <AddTask addTask={addTask} />

    {/* Task Cards */}
    {tasks.map(task => (
      <TaskCard
        key={task.id}
        task={task}
        increment={increment}
        decrement={decrement}
        resetTask={resetTask}
        deleteTask={deleteTask}
      />
    ))}

    {/* Chart */}
    {tasks.length > 0 && <Chart tasks={tasks} />}

    {/* Total Work Done */}
    <h2>Total Work Done: {total}</h2>

    {/* Reset All Button */}
    {tasks.length > 0 && (
      <button className="reset-all" onClick={resetAll}>
        Reset All
      </button>
    )}
  </div>
)
}

export default App

