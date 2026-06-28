import { useEffect, useState } from "react";
import "./TaskForm.css";

const TaskForm = ({ addTask, editTask, updateTask }) => {
  const [task, setTask] = useState({
    title: "",
    description: "",
    status: "Pending",
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editTask) {
      setTask(editTask);
    }
  }, [editTask]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};

    // Validation
    if (!task.title.trim()) {
      newErrors.title = "Title is required";
    } else if (task.title.trim().length < 3) {
      newErrors.title = "Title must be at least 3 characters";
    }

    if (!task.description.trim()) {
      newErrors.description = "Description is required";
    } else if (task.description.trim().length < 5) {
      newErrors.description =
        "Description must be at least 5 characters";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});

    if (editTask) {
      updateTask(task);
    } else {
      addTask(task);
    }

    setTask({
      title: "",
      description: "",
      status: "Pending"
    });
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter Task Title"
        value={task.title}
        onChange={(e) =>
          setTask({ ...task, title: e.target.value })
        }
      />

      {errors.title && (
        <p className="error">{errors.title}</p>
      )}

      <textarea
        placeholder="Enter Description"
        value={task.description}
        onChange={(e) =>
          setTask({
            ...task,
            description: e.target.value,
          })
        }
      />

      {errors.description && (
        <p className="error">{errors.description}</p>
      )}

      <select
        value={task.status}
        onChange={(e) =>
          setTask({
            ...task,
            status: e.target.value,
          })
        }
      >
        <option>Pending</option>
        <option>In Progress</option>
        <option>Completed</option>
      </select>


      <button type="submit">
        {editTask ? "Update Task" : "Add Task"}
      </button>
    </form>
  );
};

export default TaskForm;