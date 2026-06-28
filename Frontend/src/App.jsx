import { useEffect, useState } from "react";
import API from "./services/taskService";

import Navbar from "./components/Navbar/Navbar";
import TaskForm from "./components/TaskForm/TaskForm";
import TaskList from "./components/TaskList/TaskList";
import FilterBar from "./components/FilterBar/FilterBar";

import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [editTask, setEditTask] = useState(null);
  const [filter, setFilter] = useState("All");

  const fetchTasks = async () => {
    const res = await API.get("/");
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async (task) => {
    const res = await API.post("/", task);
    setTasks([res.data, ...tasks]);
  };

  const updateTask = async (task) => {
    const res = await API.put(`/${task._id}`, task);

    setTasks(
      tasks.map((t) =>
        t._id === task._id ? res.data : t
      )
    );

    setEditTask(null);
  };

  const deleteTask = async (id) => {
    await API.delete(`/${id}`);

    setTasks(tasks.filter((task) => task._id !== id));
  };

  const filteredTasks =
    filter === "All"
      ? tasks
      : tasks.filter(
          (task) => task.status === filter
        );

  return (
    <>
      <Navbar />

      <div className="container">
        <TaskForm
          addTask={addTask}
          editTask={editTask}
          updateTask={updateTask}
        />

        <FilterBar
          filter={filter}
          setFilter={setFilter}
        />

        <TaskList
          tasks={filteredTasks}
          deleteTask={deleteTask}
          setEditTask={setEditTask}
        />
      </div>
    </>
  );
}

export default App;