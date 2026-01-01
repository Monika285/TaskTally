function TaskCard({ task, increment, decrement, resetTask, deleteTask }) {
  return (
    <div className="task-card">
      <h3>{task.name}</h3>

      <div className="counter">
        <button onClick={() => decrement(task.id)}>-</button>
        <span>{task.count}</span>
        <button onClick={() => increment(task.id)}>+</button>
      </div>

      <div className="actions">
        <button className="reset" onClick={() => resetTask(task.id)}>
          Reset
        </button>

        <button
          className="delete"
          onClick={() => deleteTask(task.id)}
        >
          Delete
        </button>
      </div>
    </div>
  )
}

export default TaskCard
