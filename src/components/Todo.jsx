import { useContext } from "react";
import AddTaskForm from "../components/AddTaskForm";
import SearchTaskForm from "../components/SearchTaskForm";
import TodoInfo from "../components/TodoInfo";
import TodoList from "../components/TodoList";
import Button from "../components/Button";
import { TasksContext } from "../context/TasksContext";

const Todo = () => {
  const { firstInCompleteTaskRef } = useContext(TasksContext);

  return (
    <div className="todo">
      <h1 className="todo__title">To Do List</h1>
      <AddTaskForm />
      <SearchTaskForm />
      <TodoInfo />
      <Button
        onClick={() =>
          firstInCompleteTaskRef.current?.scrollIntoView({ behavior: "smooth" })
        }
      >
        Показать первую невыполненную задачу
      </Button>
      <TodoList />
    </div>
  );
};
export default Todo;
