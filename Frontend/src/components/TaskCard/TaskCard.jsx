import "./TaskCard.css";

const TaskCard = ({ task, deleteTask, setEditTask }) => {
  return (
    <div className="task-card">
      <h3>{task.title}</h3>

      <p>{task.description}</p>

      <p>Status: {task.status}</p>

      <div className="buttons">
        <button onClick={() => setEditTask(task)}>
          Edit
        </button>

        <button onClick={() => deleteTask(task._id)}>
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskCard;