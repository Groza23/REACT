import { memo, useContext } from "react";
import TodoItem from "../components/TodoItem";
import { TasksContext } from "../context/TasksContext";

const TodoList = () => {
  const { tasks, filteredTasks } = useContext(TasksContext);

  const hasTasks = tasks.length > 0;
  const emptyFilteredTasks = filteredTasks?.length === 0;

  if (!hasTasks) {
    return <div className="todo__empty-message"> Задач пока нет!</div>;
  }

  if (hasTasks && emptyFilteredTasks) {
    return <div className="todo__empty-message"> Tasks not found!</div>;
  }
  return (
    <ul className="todo__list">
      {(filteredTasks ?? tasks).map((task) => (
        <TodoItem className="todo__item" key={task.id} {...task} />
      ))}
    </ul>
  );
};
export default memo(TodoList);
