import { memo } from "react"
import TodoItem from "../components/TodoItem"

const TodoList = (props) => {
  const {
    tasks = [],
    filteredTasks,
    firstInCompleteTaskRef,
    firstInCompleteTaskId,
    onDeleteTaskButtonClick,
    onTaskCompleteChange,
  } = props

    const hasTasks = tasks.length > 0
    const emptyFilteredTasks = filteredTasks?.length === 0

    if (!hasTasks) {
        return <div className="todo__empty-message"> Задач пока нет!</div>
    }

    if (hasTasks && emptyFilteredTasks) {
      return <div className="todo__empty-message"> Tasks not found!</div>
    }
    return (
        <ul className="todo__list">

          {(filteredTasks ?? tasks).map((task) => (
            <TodoItem 
              className="todo__item"
              key = {task.id}
              ref = {task.id === firstInCompleteTaskId ? firstInCompleteTaskRef : null}
              onDeleteTaskButtonClick = {onDeleteTaskButtonClick}
              onTaskCompleteChange = {onTaskCompleteChange}
              {...task}
            />
          ))}

      </ul>
    )
}
export default memo(TodoList);