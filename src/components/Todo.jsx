import { use, useEffect, useState, useRef, useCallback, useMemo } from "react"
import AddTaskForm from "../components/AddTaskForm"
import SearchTaskForm from "../components/SearchTaskForm"
import TodoInfo from "../components/TodoInfo"
import TodoList from "../components/TodoList"
import Button from "../components/Button"

const Todo = () => {
    const [tasks, setTasks] = useState(() => {
        const savedTasks = localStorage.getItem('tasks')
    
        if (savedTasks) {
            return JSON.parse(savedTasks)
        }

        return [
        {id:'task-1', title :'Купить молоко', isDone: false},
        {id:'task-2', title :'Погладить кота', isDone: true}
        ]
    
    })

    const [newTaskTitle, setNewTaskTitle] = useState('')
    const [searchQuery, setSearchQuery] = useState('')

    const newTaskInputRef = useRef(null)
    const firstInCompleteTaskRef = useRef(null)
    const firstInCompleteTaskId = tasks.find(({isDone}) => !isDone)?.id

    const deleteAllTasks = useCallback(() => {
        const isConfirmed = confirm('Are you SURE ABOUT SEXY ANUS ANAL ?^^')

        if (isConfirmed) {
            setTasks([])
        }
    }, [])

    const deleteTask = useCallback((taskId) => {
        setTasks(
            tasks.filter((task) => task.id !== taskId)
        )
    }, [tasks])

    const toggleTaskComplete = useCallback((taskId, isDone) => {
        setTasks(
            tasks.map((task) => {
                if(task.id === taskId) {
                    return {... task, isDone}
                }

                return task
            })
        )
    }, [tasks])

    const addTask = useCallback(() => {
        if (newTaskTitle.trim().length > 0) {
            const newTask = {
                id: crypto?.randomUUID() ?? Date.now().toString(),
                title: newTaskTitle,
                isDone: false,
            }

            setTasks((prevTasks) => [...prevTasks, newTask])
            setNewTaskTitle('')
            setSearchQuery('')
            newTaskInputRef.current.focus()
        }
    }, [newTaskTitle])

    useEffect (() => {
        localStorage.setItem('tasks', JSON.stringify(tasks))
    }, [tasks])

    useEffect(() => {
        newTaskInputRef.current.focus()
    }, [])

   
    const filteredTasks = useMemo(() => {
        const clearSearchQuery = searchQuery.trim().toLowerCase()

        return clearSearchQuery.length > 0
            ? tasks.filter(({title}) => title.toLowerCase().includes(clearSearchQuery))
            : null
    }, [searchQuery, tasks])

    const doneTasks = useMemo(() => {
        tasks.filter(({isDone}) => isDone).length
    }, [tasks]) 

    return (
    <div className="todo">
    <h1 className="todo__title">To Do List</h1>
    <AddTaskForm
     addTask={addTask}
     newTaskTitle={newTaskTitle}
     setNewTaskTitle={setNewTaskTitle}
     newTaskInputRef={newTaskInputRef}
     />
    <SearchTaskForm
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
    />
    <TodoInfo
        total = {tasks.length}
        done = {doneTasks}
        onDeleteAllButtonClick = {deleteAllTasks}
    />
    <Button
        onClick={() => firstInCompleteTaskRef.current?.scrollIntoView({behavior: 'smooth'})}>
        Показать первую невыполненную задачу
    </Button>
    <TodoList
        tasks = {tasks}
        filteredTasks = {filteredTasks}
        firstInCompleteTaskRef={firstInCompleteTaskRef}
        firstInCompleteTaskId={firstInCompleteTaskId}
        onDeleteTaskButtonClick = {deleteTask}
        onTaskCompleteChange = {toggleTaskComplete}
     />
    </div>
    )
}
export default Todo;