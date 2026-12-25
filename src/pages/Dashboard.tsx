import { useTasksContext } from '../hooks/useTasksContext'

export const Dashboard = () => {
  const context = useTasksContext()
  const { tasks } = context
  return (
    <section>
      <h1>Dashboard</h1>
      <p>{tasks.length}</p>
    </section>
  )
}
