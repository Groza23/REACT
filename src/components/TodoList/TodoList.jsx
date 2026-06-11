import { memo, useContext } from "react";
import TodoItem from "../TodoItem/TodoItem";
import { TasksContext } from "../../context/TasksContext";

const TodoList = (props) => {
  const { styles } = props

  const { tasks, filteredTasks } = useContext(TasksContext);

  const hasTasks = tasks.length > 0;
  const emptyFilteredTasks = filteredTasks?.length === 0;

  if (!hasTasks) {
    return <div className={styles.emptyMessage}> Задач пока нет!</div>;
  }

  if (hasTasks && emptyFilteredTasks) {
    return <div className={styles.emptyMessage}> Tasks not found!</div>;
  }
  return (
    <ul className={styles.list}>
      {(filteredTasks ?? tasks).map((task) => (
        <TodoItem className={styles.item} key={task.id} {...task} />
      ))}
    </ul>
  );
};
export default memo(TodoList);
