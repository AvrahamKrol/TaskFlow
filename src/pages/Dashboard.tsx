import { useTasksContext } from '../hooks/useTasksContext'

export const Dashboard = () => {
  const context = useTasksContext()
  const { tasks, setTasks } = context
  return (
    <div>
      <h1>Dashboard</h1>
      <p>{tasks.length}</p>
    </div>
  )
}
