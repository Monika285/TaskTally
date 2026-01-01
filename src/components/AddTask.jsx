import { useState } from "react"

function AddTask({ addTask }) {
  const [taskName, setTaskName] = useState("")

  const handleAdd = () => {
    if (taskName.trim() === "") return
    addTask(taskName)
    setTaskName("")
  }

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleAdd()
    }
  }

  return (
    <div className="add-task">
      <input
        type="text"
        placeholder="What are you working on?"
        value={taskName}
        onChange={(e) => setTaskName(e.target.value)}
        onKeyDown={handleKeyDown}
      />

      <button className="add-btn" onClick={handleAdd}>
        ➕ Add Task
      </button>
    </div>
  )
}

export default AddTask
