import TaskCard from "../TaskCard/TaskCard";

const TaskList = ({
  tasks,
  deleteTask,
  setEditTask,
}) => {
  return (
    <>
      {tasks.map((task) => (
        <TaskCard
          key={task._id}
          task={task}
          deleteTask={deleteTask}
          setEditTask={setEditTask}
        />
      ))}
    </>
  );
};

export default TaskList;