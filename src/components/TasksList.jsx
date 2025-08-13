import { useGetTasksQuery, useDeleteTaskMutation, useUpdateTaskMutation } from "../api/apiSlice"

const TasksList = () => {

    const { data: tasks, isError, isLoading, error } = useGetTasksQuery()
    const [deleteTask] = useDeleteTaskMutation()
    const [updateTask] = useUpdateTaskMutation()

    if(isLoading) return <div>Loading...</div>
    if(isError) return <div>Error: {error.message}</div>

  return <ul>
    {tasks.map(task => (
        <li key={task.id}>
            <h3>{task.name}</h3>
            <p>{task.description}</p>
            <button onClick={() => deleteTask(task.id)}>Delete</button>
            <input type="checkbox" id={task.id} onChange={(e)=>{updateTask({
                ...task,
                completed: e.target.checked
            })}} checked={task.completed}/>
            <label htmlFor={task.id}>completed</label>
        </li>
    ))}
  </ul>
}

export default TasksList