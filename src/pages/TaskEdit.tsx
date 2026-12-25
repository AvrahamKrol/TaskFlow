import { useParams } from 'react-router-dom'
import { useTasksContext } from '../hooks/useTasksContext'

export const TaskEdit = () => {
  const { taskId } = useParams()
  const context = useTasksContext()

  const { tasks } = context
  const task = tasks.find((task) => task.id === taskId)
  console.log(task)

  return (
    taskId && (
      <form>
        <label htmlFor="title">{task?.id}</label>
      </form>
    )
  )
}
